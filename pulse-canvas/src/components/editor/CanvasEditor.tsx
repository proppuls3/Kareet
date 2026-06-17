/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename pulse-canvas/src/components/editor/CanvasEditor.tsx
 * @purpose Core logic and UI components.
 * ---------------------------------------------------------------------------
 */

'use client';

import React, { useState } from 'react';
import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { AutoFocusPlugin } from '@lexical/react/LexicalAutoFocusPlugin';
import { CollaborationPlugin } from '@lexical/react/LexicalCollaborationPlugin';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import * as Y from 'yjs';
import { SupabaseProvider } from '@supabase-labs/y-supabase';
import { createClient } from '@/utils/supabase/client';
import LexicalErrorBoundary from '@lexical/react/LexicalErrorBoundary';
import { HeadingNode, QuoteNode } from '@lexical/rich-text';
import { ListItemNode, ListNode } from '@lexical/list';
import { CodeHighlightNode, CodeNode } from '@lexical/code';
import { TableCellNode, TableNode, TableRowNode } from '@lexical/table';
import { AutoLinkNode, LinkNode } from '@lexical/link';

// Basic Lexical Theme
const theme = {
  ltr: 'ltr',
  rtl: 'rtl',
  placeholder: 'text-gray-400 absolute top-0 left-0 pointer-events-none',
  paragraph: 'mb-4 text-gray-700 leading-relaxed',
  quote: 'border-l-4 border-gray-300 pl-4 italic text-gray-600 my-4',
  heading: {
    h1: 'text-4xl font-bold mb-4 text-gray-900',
    h2: 'text-3xl font-semibold mb-3 text-gray-900',
    h3: 'text-2xl font-medium mb-2 text-gray-900',
  },
};

// Catch any errors that occur during Lexical updates and log them
// or throw them as needed. If you don't throw them, Lexical will
// try to recover gracefully without losing user data.
function onError(error: Error) {
  console.error(error);
}

// Temporary "AI Block" mockup until we build Phase 2 components
function AIMockupBlock() {
  const [status, setStatus] = useState<'pending' | 'approved' | 'rejected'>('pending');

  if (status === 'rejected') return null;

  return (
    <div className="my-6 border border-indigo-100 bg-indigo-50/30 rounded-xl p-4 relative group">
      <div className="absolute -left-3 -top-3 bg-indigo-600 text-white text-xs px-2 py-1 rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
        AI Generated
      </div>
      <div className="prose prose-sm max-w-none text-indigo-900">
        <h3 className="text-indigo-900 m-0">Pain-Point Amplifier</h3>
        <p className="mt-2">Tired of your AI writing tools sounding like a robot? Discover the framework that locks your brand voice permanently.</p>
      </div>
      {status === 'pending' && (
        <div className="mt-4 flex gap-2 justify-end">
          <button 
            onClick={() => setStatus('rejected')}
            className="px-3 py-1.5 text-sm text-gray-500 hover:bg-gray-100 rounded-md transition-colors"
          >
            Reject
          </button>
          <button 
            onClick={() => setStatus('approved')}
            className="px-3 py-1.5 text-sm bg-indigo-600 text-white hover:bg-indigo-700 rounded-md shadow-sm transition-colors"
          >
            Approve
          </button>
        </div>
      )}
    </div>
  );
}

export default function CanvasEditor() {
  const [userEmail, setUserEmail] = React.useState<string>('Anonymous User');
  const [userTier, setUserTier] = React.useState<string>('free');

  React.useEffect(() => {
    const fetchUser = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user?.email) {
        setUserEmail(user.email.split('@')[0]);
        // Fetch user tier to gate multiplayer features
        const { data: profile } = await supabase.from('profiles').select('tier').eq('id', user.id).single();
        if (profile) setUserTier(profile.tier);
      }
    };
    fetchUser();
  }, []);

  const providerFactory = React.useCallback((id: string, yjsDocMap: Map<string, Y.Doc>) => {
    const doc = new Y.Doc();
    yjsDocMap.set(id, doc);
    const supabase = createClient();
    
    // Yjs binding to Supabase Realtime channel
    const provider = new SupabaseProvider(`kareet-canvas-${id}`, doc, supabase, {
      awareness: true
    });
    
    return provider as any;
  }, []);

  const initialConfig = {
    namespace: 'CanvasEditor',
    theme,
    onError,
    nodes: [
      HeadingNode,
      ListNode,
      ListItemNode,
      QuoteNode,
      CodeNode,
      CodeHighlightNode,
      TableNode,
      TableCellNode,
      TableRowNode,
      AutoLinkNode,
      LinkNode
    ]
  };

  return (
    <div className="max-w-4xl mx-auto mt-10">
      {/* Editor Header (Notion Style) */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2 focus:outline-none" contentEditable suppressContentEditableWarning>
          Untitled Document
        </h1>
        <p className="text-gray-400">Start writing or type &apos;/&apos; for AI commands...</p>
      </div>

      <div className="relative">
        <LexicalComposer initialConfig={initialConfig}>
          <div className="bg-white min-h-[500px] relative">
            <RichTextPlugin
              contentEditable={
                <ContentEditable className="focus:outline-none min-h-[500px]" />
              }
              placeholder={<div className={theme.placeholder}>Press &apos;/&apos; for commands...</div>}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              ErrorBoundary={LexicalErrorBoundary as any}
            />
            {userTier === 'agency' ? (
              <CollaborationPlugin
                id="global-document-1"
                providerFactory={providerFactory}
                shouldBootstrap={true}
                username={userEmail}
              />
            ) : (
              <HistoryPlugin />
            )}
            <AutoFocusPlugin />
          </div>
        </LexicalComposer>

        {/* Temporary mock injection of an AI block to satisfy Phase 1.3 requirement */}
        <AIMockupBlock />
      </div>
    </div>
  );
}
