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
  return out;
}

export const signature = (elements) =>
  elements.map((e) => `${e.id}:${e.version ?? 1}:${e.versionNonce ?? 0}`).join(',');
