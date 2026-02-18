export type SelectionMode = "replace" | "add" | "toggle";
export type Selection = Set<string>;

export function selectItems(
  initialSelected: Selection,
  ids: string[],
  mode: SelectionMode,
): Selection {
  if (mode === "replace") {
    return new Set(ids);
  }

  if (mode === "add") {
    return new Set([...initialSelected, ...ids]);
  }

  if (mode === "toggle") {
    const currentIds = new Set(initialSelected);
    const newIds = new Set(ids);

    const base = Array.from(initialSelected).filter((id) => !newIds.has(id));
    const added = ids.filter((id) => !currentIds.has(id));

    return new Set([...base, ...added]);
  }

  return initialSelected;
}
