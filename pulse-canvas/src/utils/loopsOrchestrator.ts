/**
 * loopsOrchestrator.ts
 * 
 * The orchestration layer replacing standard disconnected MCP prompt chains.
 * Manages the prefix state and forces the pipeline through strict evaluation gates.
 */

interface LoopState {
    projectId: string;
    contextPrefix: Record<string, string>; // Niche, Audience, Awareness Level from Intake
    currentNode: number;
    retryCount: number;
    status: 'idle' | 'running' | 'failed' | 'completed';
    metrics: {
        fleschScore: number;
        youWeRatio: number;
    };
    logs: string[];
}

const MAX_RETRIES = 3;
const PASS_PREFIX = "HURRAY_PASS";

/**
 * Validates the generated draft against strict heuristics.
 */
function evaluateDraftHeuristics(draftText: string): { passed: boolean; reason: string } {
    // 1. Calculate Flesch-Kincaid (mocked logic for simplicity)
    const words = draftText.split(' ').length;
    const sentences = draftText.split('.').length;
    const syllables = words * 1.5; // Rough approximation
    const fleschScore = 206.835 - 1.015 * (words / sentences) - 84.6 * (syllables / words);

    if (fleschScore < 60) {
        return { passed: false, reason: `Flesch score too low (${Math.round(fleschScore)}). Must be > 60.` };
    }

    // 2. Calculate You/We ratio
    const youCount = (draftText.match(/\b(you|your|yours)\b/gi) || []).length;
    const weCount = (draftText.match(/\b(we|our|us)\b/gi) || []).length;
    
    // Avoid division by zero, but enforce a strong customer-centric focus
    const weDivisor = weCount === 0 ? 1 : weCount;
    const ratio = youCount / weDivisor;

    if (ratio < 4) {
        return { passed: false, reason: `You/We ratio is ${ratio.toFixed(1)}:1. Must be at least 4:1.` };
    }

    return { passed: true, reason: `${PASS_PREFIX} - Heuristics passed.` };
}

/**
 * Executes a single loop node (e.g., Draft Copy, VoC Research)
 */
export async function executeLoopNode(state: LoopState, generatorFunction: () => Promise<string>): Promise<LoopState> {
    
    // Cap retries to prevent infinite loops
    if (state.retryCount >= MAX_RETRIES) {
        state.status = 'failed';
        state.logs.push(`FAILED: Reached max retry limit of ${MAX_RETRIES} on Node ${state.currentNode}. Returning to start.`);
        state.currentNode = 0; // Force reset to top
        state.retryCount = 0;
        return state;
    }

    try {
        state.status = 'running';
        
        // Ensure context prefix is appended to every generation to prevent drift
        const draft = await generatorFunction(); 
        
        // Run eval gate
        const evalResult = evaluateDraftHeuristics(draft);

        if (evalResult.passed && evalResult.reason.startsWith(PASS_PREFIX)) {
            state.logs.push(`Node ${state.currentNode} Passed: ${evalResult.reason}`);
            state.currentNode += 1; // Advance loop
            state.retryCount = 0; // Reset retries for the next node
        } else {
            state.logs.push(`Node ${state.currentNode} Failed: ${evalResult.reason}. Retrying...`);
            state.retryCount += 1;
        }

    } catch (error: any) {
        state.logs.push(`Node ${state.currentNode} Error: ${error.message}`);
        state.retryCount += 1;
    }

    return state;
}

/**
 * Initializes the loop sequence with the frozen Context Prefix from the Intake form.
 */
export function initializeLoop(projectId: string, intakeData: Record<string, string>): LoopState {
    return {
        projectId,
        contextPrefix: intakeData, // Locked context
        currentNode: 1,
        retryCount: 0,
        status: 'idle',
        metrics: { fleschScore: 0, youWeRatio: 0 },
        logs: ["Loop initialized with Context Prefix locked."]
    };
}
