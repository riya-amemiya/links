import { agentTools, runAgentTool } from "@/lib/agentTools";

interface ModelContextTool {
  annotations: { readOnlyHint: boolean };
  description: string;
  execute: (input: Record<string, unknown>) => Promise<string>;
  inputSchema: object;
  name: string;
  title: string;
}

interface ModelContext {
  registerTool: (
    tool: ModelContextTool,
    options: { signal: AbortSignal },
  ) => Promise<void>;
}

const getModelContext = (): ModelContext | undefined =>
  (document as Document & { modelContext?: ModelContext }).modelContext ??
  (navigator as Navigator & { modelContext?: ModelContext }).modelContext;

export const registerWebMcpTools = (): (() => void) => {
  const controller = new AbortController();
  const modelContext = getModelContext();
  if (!modelContext) {
    return () => controller.abort();
  }
  for (const tool of agentTools) {
    modelContext
      .registerTool(
        {
          ...tool,
          annotations: { readOnlyHint: true },
          execute: async (input) => {
            const output = runAgentTool(tool.name, input);
            if (!output || output.isError) {
              throw new Error(output?.text ?? `Unknown tool: ${tool.name}`);
            }
            return output.text;
          },
        },
        { signal: controller.signal },
      )
      .catch(() => {});
  }
  return () => controller.abort();
};
