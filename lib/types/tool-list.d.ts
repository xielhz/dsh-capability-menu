import type { Context } from '@deepseek-ai/cordis';
type LegacyToolList = Context['tools']['schemas'];
type ToolScope = Parameters<LegacyToolList>[0];
type ToolSummary = Pick<ReturnType<LegacyToolList>[number], 'name' | 'description' | 'parameters'>;
type ListTools = (scope?: ToolScope) => readonly ToolSummary[];
type ToolRegistry = {
    getAll: ListTools;
    schemas?: ListTools;
} | {
    getAll?: undefined;
    schemas: ListTools;
};
/** Read the tools visible in the caller's scope on either host API. */
export declare function listVisibleTools(tools: ToolRegistry, scope?: ToolScope): readonly ToolSummary[];
export {};
//# sourceMappingURL=tool-list.d.ts.map