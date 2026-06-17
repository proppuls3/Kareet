/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename pulse-canvas/src/utils/schemaGenerator.ts
 * @purpose Core logic and UI components.
 * ---------------------------------------------------------------------------
 */

/* eslint-disable @typescript-eslint/no-explicit-any */
export function generateAeoSchema(tiptapJson: any) {
  // Parses the raw JSON output from Tiptap and automatically generates
  // precise JSON-LD AEO schema (like FAQPage) to inject into the document head.
  
  const faqs: { questionName: string; acceptedAnswerText: string }[] = [];

  // This is a simplified extraction logic
  // Real implementation would deeply traverse the Tiptap node tree
  if (tiptapJson && tiptapJson.content) {
    tiptapJson.content.forEach((node: any) => {
      if (node.type === 'faqBlock' && node.content) {
        // Assume first line is question, rest is answer
        const text = node.content.map((c: any) => c.text).join('');
        const [q, ...a] = text.split('?');
        if (q && a.length > 0) {
          faqs.push({
            questionName: q.trim() + '?',
            acceptedAnswerText: a.join('?').trim(),
          });
        }
      }
    });
  }

  if (faqs.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.questionName,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.acceptedAnswerText,
      },
    })),
  };
}
