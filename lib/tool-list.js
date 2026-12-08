/** Read the tools visible in the caller's scope on either host API. */
export function listVisibleTools(tools, scope) {
    return typeof tools.getAll === 'function' ? tools.getAll(scope) : tools.schemas(scope);
}
//# sourceMappingURL=tool-list.js.map