// ABOUTME: Fixture chapter of the Frame guide whose one step cites step 3 of a section that has two steps.
// ABOUTME: The catalog must refuse the step by file name and step id.

module.exports = {
  chapter: 'Frame',
  steps: ({pick, add, move}) => {
    add('plate', 'Plate', pick(/plate/, 1), 'primary');
    add('bracket', 'Bracket', pick(/bracket/, 1), 'accent', {parent: 'plate'});
    return [
      {id: 'frame-bracket', section: 'Frame', title: 'Fit the bracket', guideSection: 1, guideSteps: [1, 3], bench: ['plate'], movers: move('bracket', [0, 0, 50]), text: ['Fit the bracket.']}
    ];
  }
};
