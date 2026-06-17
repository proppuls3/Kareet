/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename pulse-canvas/src/components/editor/extensions/FaqBlock.ts
 * @purpose Core logic and UI components.
 * ---------------------------------------------------------------------------
 */

import { Node, mergeAttributes } from '@tiptap/core';

export interface FaqOptions {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  HTMLAttributes: Record<string, any>;
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    faqBlock: {
      setFaqBlock: () => ReturnType;
    };
  }
}

export const FaqBlock = Node.create<FaqOptions>({
  name: 'faqBlock',
  group: 'block',
  content: 'text*',
  defining: true,

  addOptions() {
    return {
      HTMLAttributes: {
        class: 'faq-block border-l-4 border-blue-500 pl-4 my-4',
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-type="faq-block"]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, { 'data-type': 'faq-block' }), 0];
  },

  addCommands() {
    return {
      setFaqBlock:
        () =>
        ({ commands }) => {
          return commands.setNode(this.name);
        },
    };
  },
});
