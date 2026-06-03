export type ToolHandler = (input: unknown) => Promise<unknown> | unknown;

export class ToolRegistry {
  private tools = new Map<string, ToolHandler>();

  register(name: string, handler: ToolHandler) {
    this.tools.set(name, handler);
  }

  async call(name: string, input: unknown): Promise<unknown> {
    const tool = this.tools.get(name);
    if (!tool) throw new Error(`Unknown tool: ${name}`);
    return tool(input);
  }

  list(): string[] {
    return [...this.tools.keys()];
  }
}
