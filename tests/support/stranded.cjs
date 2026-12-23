// ABOUTME: Finds the parts of a built manual that are built on the bench and never carried onto the printer:
// ABOUTME: such a part would show on the printer from the next printer step on.

// A part without a parent that joins in a bench step (as a mover or as a bench part) shows in
// every later step without `bench`, unless a later step without `bench` moves it with `again`.
// Returns the ids of the parts no such step carries.
function stranded({parts, steps}) {
  const joinedOnBench = new Map();
  steps.forEach((s, i) => {
    for (const m of s.movers) if (!m.again && !joinedOnBench.has(m.id)) joinedOnBench.set(m.id, s.bench ? i : -1);
    for (const id of s.bench || []) if (!joinedOnBench.has(id)) joinedOnBench.set(id, i);
  });
  const carried = id => steps.some((s, i) => !s.bench && i > joinedOnBench.get(id) && s.movers.some(m => m.again && m.id === id));
  return parts.filter(p => !p.parent && joinedOnBench.get(p.id) >= 0 && !carried(p.id)).map(p => p.id);
}

module.exports = stranded;
