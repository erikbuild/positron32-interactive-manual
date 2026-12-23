// ABOUTME: Fixture chapter of the Frame guide whose one step cites a step number that is not a number.
// ABOUTME: The catalog must refuse the step by file name and step id.

module.exports = {
  chapter: 'Frame',
  steps: ({pick, add, move}) => {
    add('plate', 'Plate', pick(/plate/, 1), 'primary');
    add('bracket', 'Bracket', pick(/bracket/, 1), 'accent', {parent: 'plate'});
    return [
      {id: 'frame-bracket', section: 'Frame', title: 'Fit the bracket', guideSection: 1, guideSteps: [undefined], bench: ['plate'], movers: move('bracket', [0, 0, 50]), text: ['Fit the bracket.']}
    ];
  }
};
