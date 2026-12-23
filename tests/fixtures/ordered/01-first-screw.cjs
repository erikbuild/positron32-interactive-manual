// ABOUTME: Fixture chapter that takes the first of two screws the CAD names alike, by its position in
// ABOUTME: the instance list. What it draws changes when the CAD lists the screws the other way round.

module.exports = {
  chapter: 'Frame',
  steps: ({pick, add, leaveOut, auto}) => {
    add('plate', 'Plate', pick(/plate/, 1), 'primary');
    leaveOut(pick(/bracket/, 1), 'not part of this fixture');
    leaveOut(pick(/wedge/, 1), 'not part of this fixture');
    const [first, second] = pick(/M3x10 SHCS/, 2);
    add('first-screw', 'M3x10 SHCS', first, 'bolt', {parent: 'plate'});
    leaveOut(second, 'a spare screw');
    return [
      {id: 'frame-screw', section: 'Frame', title: 'Fit the screw', guideSection: 1, guideSteps: [1], bench: ['plate'], movers: auto(['first-screw']), text: ['Fit the screw.']}
    ];
  }
};
