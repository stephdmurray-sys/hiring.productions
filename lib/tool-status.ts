/** Where a tool stands on the dashboard's "Tools to review" list. Changing it changes nothing on the site. */
export const TOOL_STATUSES = [
  { id: 'new', label: 'New', open: true },
  { id: 'checked', label: 'Checked, you decide', open: true },
  { id: 'watch', label: 'On the watch list', open: false },
  { id: 'live', label: 'On the site', open: false },
  { id: 'no', label: 'Not a fit', open: false },
] as const

export type ToolStatus = (typeof TOOL_STATUSES)[number]['id']

export function isStatus(v: unknown): v is ToolStatus {
  return TOOL_STATUSES.some((s) => s.id === v)
}

/** Still waiting on Stephanie. */
export function isOpen(status: ToolStatus): boolean {
  return TOOL_STATUSES.find((s) => s.id === status)?.open ?? true
}
