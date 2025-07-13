# Code Analysis: Narrative Graph MCP Server

This document outlines observations, suggestions, and potential improvements for the `narrative-graph-mcp` server, based on an analysis of `src/index.ts`.

## 1. Issues & Observations

*   **Verbose Schema Definitions**: The `inputSchema` for each tool is defined directly within the `ListToolsRequestSchema` handler. This makes `src/index.ts` very long and less modular, especially as more tools or complex schemas are added.
*   **Loose Type Safety for Tool Arguments**: The `arguments: args` in the `CallToolRequestSchema` handler is cast to `any` (`args as any`) when passed to the tool handler. While runtime validation is provided by the schema, compile-time type safety is lost.
*   **Duplication in Tool Definitions**: Information about tools (name, description, schema) is present in the `ListToolsRequestSchema` response, and the actual tool handler functions are in the `tools` object. This creates two sources of truth for tool metadata.
*   **Basic Logging**: All logging uses `console.error`. While this correctly outputs to stderr, a more structured logging approach could offer better control over log levels, formatting, and destinations for debugging and monitoring.
*   **Hardcoded Server Version**: The server version (`0.1.0`) is hardcoded in `src/index.ts`.

## 2. Suggestions & Improvements

### 2.1 Modularity and Readability

*   **Extract Tool Schemas**: Define tool input schemas in separate files (e.g., `src/tools/schemas/toolNameSchema.ts`) or directly within their respective tool modules. This would significantly reduce the size and complexity of `src/index.ts`.
*   **Centralize Tool Definitions**: Create a single, canonical definition for each tool that encapsulates its metadata (name, description, input schema) and its handler function. A utility function could then dynamically generate the `tools` registry and the `ListToolsRequestSchema` response from this centralized source.

### 2.2 Type Safety

*   **Improve Tool Argument Typing**: Investigate ways to leverage TypeScript's capabilities to provide stronger type checking for tool arguments in the `CallToolRequestSchema` handler. This might involve using discriminated unions or a type mapping based on the `name` property to infer the correct argument type for each tool.

### 2.3 Observability

*   **Implemented Structured Logging**: Switched from `console.error` to Winston for structured logging, with logs now directed to `logs/server.log` to avoid `stdio` interference with MCP clients.

### 2.4 Maintainability

*   **Dynamic Version Loading**: Read the server version from `package.json` at startup. This ensures that the server's reported version is always in sync with the project's package version.
*   **Dependency Injection for Tools**: If tool handlers require shared resources (e.g., a database connection, a configuration object), consider implementing a simple dependency injection pattern. This would make tools more testable and their dependencies explicit.

### 2.5 Error Handling

*   **Enhanced Error Messages**: For `McpError` with `ErrorCode.InternalError`, consider including more detailed information from the original error (e.g., a stack trace) when appropriate (e.g., in a development/debug environment) to aid in troubleshooting.

## 3. TODOs

*   [x] **TODO**: Refactor tool input schemas into dedicated files or within their respective tool modules.
*   [x] **TODO**: Improve type safety for tool arguments in `CallToolRequestSchema` handler to avoid `any` casts.
*   [x] **TODO**: Centralize tool definitions to avoid duplication and ensure consistency between the `tools` registry and the `ListToolsRequestSchema` response.
*   [x] **TODO**: Implement a structured logging solution (e.g., using Winston or Pino) for better observability.
*   [x] **TODO**: Dynamically load the server version from `package.json`.
*   [ ] **TODO**: Evaluate and implement a dependency injection strategy for tool handlers if shared resources are needed.
*   [x] **TODO**: Enhance error messages with more context for debugging, especially for internal errors.
