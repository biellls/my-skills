// Shared by the server and the browser: merge two copies of a scene shape by shape.
// Same rule as Excalidraw's collaboration: the higher `version` wins; ties go to the
// lower `versionNonce`, so every side converges on the same result.

const winner = (a, b) => {
  const va = a.version ?? 1, vb = b.version ?? 1;
  if (va !== vb) return va > vb ? a : b;
  return (a.versionNonce ?? 0) <= (b.versionNonce ?? 0) ? a : b;
};

export function mergeElements(base = [], incoming = []) {
  const byId = new Map(incoming.map((e) => [e.id, e]));
  const out = base.map((e) => (byId.has(e.id) ? winner(e, byId.get(e.id)) : e));
  const seen = new Set(base.map((e) => e.id));
  for (const e of incoming) if (!seen.has(e.id)) out.push(e);
  return byIndex(out);
}

// Keep the array in z-order (Excalidraw's fractional `index`), so every copy has the
// same order. Otherwise the editor re-numbers indices to its own order on each sync,
// bumping versions in an endless loop. Elements without an index go on top.
function byIndex(elements) {
  const indexed = elements.filter((e) => e.index != null);
  const rest = elements.filter((e) => e.index == null);
  indexed.sort((a, b) => (a.index < b.index ? -1 : a.index > b.index ? 1 : 0));
  return [...indexed, ...rest];
}

export const signature = (elements) =>
  elements.map((e) => `${e.id}:${e.version ?? 1}:${e.versionNonce ?? 0}`).join(',');

// What a render shows: the visible elements, in any order.
export const visibleSignature = (elements) =>
  elements.filter((e) => !e.isDeleted).map((e) => `${e.id}:${e.version ?? 1}`).sort().join(',');

// Notes are the user's comments for the agent (a sticky note tagged customData.note,
// its label, and its arrows). They're kept apart from the diagram and never saved in it.
export function splitNotes(elements = []) {
  const noteIds = new Set(elements.filter((e) => e.customData?.note).map((e) => e.id));
  const isNote = (e) => noteIds.has(e.id) || noteIds.has(e.containerId);
  const diagram = elements.filter((e) => !isNote(e)).map((e) =>
    e.boundElements?.some((b) => noteIds.has(b.id))
      ? { ...e, boundElements: e.boundElements.filter((b) => !noteIds.has(b.id)) }
      : e);
  return [diagram, elements.filter(isNote)];
}
