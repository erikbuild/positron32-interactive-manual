// ABOUTME: Describes what the chapters draw without naming any solid by its position in the CAD's instance
// ABOUTME: list, so a test can ask whether the manual stays the same when the CAD lists its solids in another order.

const catalog = require('../../tools/catalog.cjs');

// The assembly with its instances in another order: order[to] = from.
const reordered = (assembly, order) => ({...assembly, instances: order.map(from => assembly.instances[from])});

// One line per part, per mover, per bench, focus, hidden or shifted part of a step, and per
// instance left out. A solid is named by its place (its bounding box), a part by the places
// of its solids. Part ids are left out: identical screws may swap their numbers.
function drawn(assembly, options) {
  const {parts, steps, leftOut} = catalog(assembly, options);
  const place = i => JSON.stringify(assembly.instances[i].bbox);
  const where = new Map(parts.map(p => [p.id, p.inst.map(place).sort().join(';')]));
  const lines = parts.map(p => `part|${p.name}|${p.kind}|${p.note || ''}|${where.get(p.id)}|on ${p.parent ? where.get(p.parent) : ''}`);
  for (const s of steps) {
    for (const m of s.movers) lines.push(`${s.id}|moves|${where.get(m.id)}|${JSON.stringify(m.vec)}|${m.phase}|${m.again ? 'again' : ''}`);
    for (const key of ['bench', 'focus', 'hide']) for (const id of s[key] || []) lines.push(`${s.id}|${key}|${where.get(id)}`);
    for (const id of s.shift?.ids || []) lines.push(`${s.id}|shift|${where.get(id)}|${JSON.stringify(s.shift.vec)}`);
  }
  for (const {inst, reason} of leftOut) lines.push(`left out|${reason}|${place(inst)}`);
  return lines.sort();
}

module.exports = {drawn, reordered};
