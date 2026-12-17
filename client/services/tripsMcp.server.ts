import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";
import { getAllTrips } from "@/services/trips.server";

export async function handleTripsMcpRequest(request: Request): Promise<Response> {
    const origin = request.headers.get("origin");
    if (origin !== null && origin !== new URL(request.url).origin) {
        return new Response("Invalid origin", { status: 403 });
    }

    // Stateless transports handle one request each, including concurrent calls.
    const server = new McpServer({ name: "checklist-trips", version: "1.0.0" });
    server.registerTool(
        "get_all_trips",
        {
            description: "Return all Checklist trips, including their groups and tasks, as a JSON array.",
            inputSchema: z.strictObject({}),
            annotations: { readOnlyHint: true, openWorldHint: false },
        },
        async () => {
            try {
                const trips = await getAllTrips();
                return { content: [{ type: "text", text: JSON.stringify(trips) }] };
            } catch (error) {
                console.error("Failed to fetch trips for MCP", error);
                return {
                    isError: true,
                    content: [{ type: "text", text: "Could not retrieve trips." }],
                };
            }
        },
    );

    const transport = new WebStandardStreamableHTTPServerTransport({
        sessionIdGenerator: undefined,
        enableJsonResponse: true,
    });
    await server.connect(transport);
    try {
        return await transport.handleRequest(request);
    } finally {
        await server.close();
    }
}
