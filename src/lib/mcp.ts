import { defaultDescription, defaultTitle } from "@/config/defaultMetadata";
import { defaultUrl } from "@/config/defaultUrl";
import { agentTools, runAgentTool } from "@/lib/agentTools";

export const mcpProtocolVersions = ["2025-11-25", "2025-06-18", "2025-03-26"];

export const mcpEndpoint = `${defaultUrl}/mcp`;

export const mcpServerInfo = {
  name: "riya-amemiya-links",
  title: defaultTitle,
  version: "1.0.0",
};

export const mcpCapabilities = { tools: {} };

interface JsonRpcRequest {
  id?: number | string | null;
  method?: string;
  params?: Record<string, unknown>;
}

const errorResponse = (
  id: JsonRpcRequest["id"],
  code: number,
  message: string,
) =>
  Response.json({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });

const resultResponse = (id: JsonRpcRequest["id"], result: unknown) =>
  Response.json({ jsonrpc: "2.0", id, result });

const negotiateVersion = (requested: unknown): string =>
  typeof requested === "string" && mcpProtocolVersions.includes(requested)
    ? requested
    : (mcpProtocolVersions[0] ?? "");

export const handleMcpPost = async (request: Request): Promise<Response> => {
  const origin = request.headers.get("Origin");
  if (origin !== null && origin !== new URL(defaultUrl).origin) {
    return new Response("Forbidden", { status: 403 });
  }
  const protocolVersion = request.headers.get("MCP-Protocol-Version");
  if (
    protocolVersion !== null &&
    !mcpProtocolVersions.includes(protocolVersion)
  ) {
    return new Response("Unsupported MCP-Protocol-Version", { status: 400 });
  }
  const message: unknown = await request.json().catch(() => {});
  if (typeof message !== "object" || message === null) {
    return errorResponse(null, -32_700, "Parse error");
  }
  if (Array.isArray(message)) {
    return errorResponse(null, -32_600, "Invalid Request");
  }
  const { id, method, params }: JsonRpcRequest = message;
  if (id === undefined) {
    return new Response(null, { status: 202 });
  }
  if (method === "initialize") {
    return resultResponse(id, {
      protocolVersion: negotiateVersion(params?.protocolVersion),
      capabilities: mcpCapabilities,
      serverInfo: mcpServerInfo,
      instructions: defaultDescription,
    });
  }
  if (method === "ping") {
    return resultResponse(id, {});
  }
  if (method === "tools/list") {
    return resultResponse(id, { tools: agentTools });
  }
  if (method !== "tools/call") {
    return errorResponse(id, -32_601, "Method not found");
  }
  const output = runAgentTool(params?.name, params?.arguments);
  return output
    ? resultResponse(id, {
        content: [{ type: "text", text: output.text }],
        isError: output.isError,
      })
    : errorResponse(id, -32_602, `Unknown tool: ${String(params?.name)}`);
};
