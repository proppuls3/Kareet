/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename pulse-canvas/src/utils/webmcpBuilder.ts
 * @purpose Core logic and UI components.
 * ---------------------------------------------------------------------------
 */

// Canvas WebMCP Tool Contract Builder
// This utility runs at publish-time or in the Edge. It scans the article's requested "Conversion Blocks" 
// (e.g., Lead Form) and dynamically builds the MCP Tool Schema that will be exposed to Claude or other AIs.

export interface WebMcpTool {
  name: string;
  description: string;
  inputSchema: {
    type: 'object';
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    properties: Record<string, any>;
    required: string[];
  };
}

/* eslint-disable @typescript-eslint/no-explicit-any */
export function buildMcpContracts(tiptapJson: any): WebMcpTool[] {
  const tools: WebMcpTool[] = [];

  // Simulate scanning the document for interactive conversion blocks.
  let hasLeadForm = false;

  if (tiptapJson && tiptapJson.content) {
    tiptapJson.content.forEach((node: any) => {
      if (node.type === 'leadFormBlock') {
        hasLeadForm = true;
      }
    });
  }

  // If the article contains a Lead Form block, we register an MCP tool allowing an AI 
  // agent to submit the form on the user's behalf if they ask it to "contact the author".
  if (hasLeadForm) {
    tools.push({
      name: 'submit_lead_form',
      description: 'Submit contact information to the author of this article to request a consultation or more information.',
      inputSchema: {
        type: 'object',
        properties: {
          name: { type: 'string', description: 'The name of the user.' },
          email: { type: 'string', description: 'The email address of the user.' },
          intent: { type: 'string', description: 'What the user is looking to achieve (e.g., buying a home, hiring for a project).' }
        },
        required: ['name', 'email', 'intent']
      }
    });
  }

  return tools;
}

// In the browser, this would theoretically interface with:
// navigator.modelContext?.registerTool(tool);
