/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename src/utils/lexicalSerializer.ts
 * @purpose Serializes Lexical State to HTML + Schema.org JSON-LD for AEO.
 * @dependencies @lexical/html, lexical
 * @state Utility Function
 * @security Sanitization required before Database insertion.
 * ---------------------------------------------------------------------------
 */
import { $generateHtmlFromNodes } from '@lexical/html';
import { LexicalEditor } from 'lexical';

export function serializeEditorStateToHTML(editor: LexicalEditor, title: string): string {
  let htmlString = '';
  
  // Lexical requires reading state synchronously
  editor.getEditorState().read(() => {
    // Generates semantic HTML representation of the current nodes
    htmlString = $generateHtmlFromNodes(editor, null);
  });

  // Generate Schema.org JSON-LD for Google SGE / Perplexity
  const schemaOrg = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "author": {
      "@type": "Organization",
      "name": "Canvas Business" // This gets hydrated by the Fact Sheet
    },
    "publisher": {
      "@type": "Organization",
      "name": "Canvas Business"
    }
  };

  const jsonLdScript = `<script type="application/ld+json">${JSON.stringify(schemaOrg)}</script>`;

  // Combine HTML and Schema
  return jsonLdScript + '\n' + htmlString;
}

/**
 * Mocks saving the static HTML to the database.
 */
export async function saveToDatabase(articleId: string) {
  console.log(`[Database] Saving clean static HTML for AEO Indexing: ${articleId}`);
  // supabase.from('articles').update({ html_content: htmlContent }).eq('id', articleId);
  return { success: true };
}
