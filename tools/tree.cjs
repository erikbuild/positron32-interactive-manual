// ABOUTME: Prints the product tree of build/assembly.json with the number of solids in every branch,
// ABOUTME: for finding a chapter's parts. Usage: node tools/tree.cjs > build/tree.txt
const fs = require('fs');
const path = require('path');

// The name of a component without what the CAD adds to tell copies apart: a version (" v6"),
// copy numbers (" (2)"), a file ending (".step") and the instance number (":1").
const plain = name => name.replace(/( v\d+)?( \(\d+\))*(-\d+)?(\.step)?(_\d+)?(:\d+)?$/, '');

// The tree as lines. `depth` levels of branches are opened, counted from the root. A branch
// below that, or one whose name matches `collapse`, is one line with its number of solids.
function tree(assembly, {depth = 4, collapse = null} = {}) {
  const root = {name: null, solids: 0, branches: new Map(), leaves: new Map()};
  for (const {path: names} of assembly.instances) {
    let node = root;
    names.forEach((name, level) => {
      if (level === names.length - 1) {
        node.solids++;
        node.leaves.set(plain(name), (node.leaves.get(plain(name)) || 0) + 1);
        return;
      }
      if (level > 0) node.solids++;
      if (!node.branches.has(name)) node.branches.set(name, {name, solids: 0, branches: new Map(), leaves: new Map()});
      node = node.branches.get(name);
    });
  }
  const lines = [];
  const print = (node, level) => {
    const indent = '  '.repeat(level);
    if (level >= depth || collapse?.test(node.name)) { lines.push(`${indent}${node.name}  [${node.solids} solids]`); return; }
    lines.push(`${indent}${node.name}  [${node.solids}]`);
    for (const [name, count] of node.leaves) lines.push(`${indent}  ${name}  x${count}`);
    for (const branch of node.branches.values()) print(branch, level + 1);
  };
  for (const top of root.branches.values()) print(top, 0);
  return lines;
}

module.exports = tree;

if (require.main === module) {
  const file = path.join(__dirname, '../build/assembly.json');
  if (!fs.existsSync(file)) throw Error('build/assembly.json is missing: run `npm run step` first');
  console.log(tree(JSON.parse(fs.readFileSync(file, 'utf8')), {depth: 4, collapse: /PCB|Mainboard/}).join('\n'));
}
