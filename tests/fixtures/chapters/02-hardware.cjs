// ABOUTME: Fixture chapter for catalog tests: one part per screw, each parented to the part that holds it,
// ABOUTME: and the wedge left out. Depends on the parts of the first fixture chapter.

module.exports = {
  chapter: 'Hardware',
  steps: ({pick, each, leaveOut, hostOf, part, auto, assemblies}) => {
    const hosts = ['plate', 'bracket'].map(id => [id, part(id).inst[0]]);
    leaveOut(pick(/wedge/, 1), 'a tool, not part of the printer');
    const screws = each('screw', 'M3x10 SHCS', pick(/M3x10 SHCS/, 2), 'bolt', i => ({parent: hostOf(i, hosts)}));
    return [
      {id: 'hardware-screws', section: 'Hardware', title: 'Fit the screws', guideSection: 2, guideSteps: [2, 3], focus: assemblies.frame, movers: auto(screws), text: ['Fit both screws.']}
    ];
  }
};
