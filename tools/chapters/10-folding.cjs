// ABOUTME: Chapter 10, Folding (LDO guide 10): the eleven steps that fold the finished printer for transport.
// ABOUTME: It installs nothing and moves nothing: each step points at the parts it handles, where the CAD has them.

module.exports = {
  chapter: 'Folding',
  steps: ({part, parts, assemblies}) => {
    // A step marks only the parts it names. `whole` names parts together with everything they carry.
    const carriedBy = (root, p) => p.id === root || (p.parent !== undefined && carriedBy(root, part(p.parent)));
    const whole = (...roots) => { roots.forEach(part); return parts.filter(p => roots.some(root => carriedBy(root, p))).map(p => p.id); };
    const without = (ids, ...gone) => ids.filter(id => !gone.includes(id));

    const touchPanel = whole(...assemblies.touchPanel);
    const extruder = whole(...assemblies.extruder);
    const glassBed = 'final-glass-bed';
    const bedThumbscrew = 'final-bed-thumbscrew', columnThumbScrew = 'final-z-thumb-screw';
    // The bed V holder is handled without the thumbscrew that holds it on the bed carriage block.
    const vHolder = without(whole(...assemblies.vHolder), bedThumbscrew);
    // The CAD files the tension arm, its pivot and its stop together as the idler latch.
    const idlerLatch = whole('zcol-arm', 'zcol-pivot', 'zcol-stop');
    const toolhead = whole(...assemblies.toolhead, 'final-fan-enclosure', 'final-bowden-guide');
    const xRail = 'final-x-rail';
    // The Z belt retainer block is screwed to the bed carriage block and travels with it.
    const carriageBlock = whole('zcol-carriage', 'zcol-retainer');
    const zRail = whole('zcol-rail');
    // Everything on the Z column folds with it. Its thumb screw is out by then.
    const zColumn = without(whole(...assemblies.zColumn), columnThumbScrew);
    const cornerstones = ['base-cornerstone-left', 'base-cornerstone-right'];

    // LDO's pictures look at the bed from the front right and at the left side of the Z column from the back left.
    // The column shows the way it folds when it is seen from the right.
    const FROM_FRONT_RIGHT = {az: -60, el: 25};
    const FROM_BACK_LEFT = {az: 150, el: 15};
    const FROM_RIGHT = {az: -25, el: 20};
    // Guide 10 has one section, "Instructions". Each step carries the title LDO gives it.
    const step = (n, section) => ({section, guideSection: 1, guideSteps: [n]});

    return [
      {
        id: 'fold-unload', ...step(1, 'Unload the Filament'), title: 'Filament out',
        view: FROM_FRONT_RIGHT, focus: [...touchPanel, ...extruder],
        movers: [],
        text: ['Unload the filament before you fold the printer.', 'On the touch panel, tap Extrude, then Unload.'],
        notes: [
          {kind: 'tip', title: 'Fold not animated', text: 'The page does not animate the fold. Every step of this chapter shows the parts it handles where they sit on the finished printer. The guide link under the step leads to LDO\'s pictures of the fold.'},
          {kind: 'tip', title: 'Filament not drawn', text: 'The CAD has no filament. The page points at the touch panel and at the extruder, where the filament comes out.'}
        ]
      },
      {
        id: 'fold-glass-bed', ...step(2, 'Remove the Glass Bed'), title: 'Glass bed off',
        view: FROM_FRONT_RIGHT, focus: [glassBed],
        movers: [],
        text: ['Pull the glass bed outward and take it off the printer.']
      },
      {
        id: 'fold-v-holder-off', ...step(3, 'Remove the Bed V Holder'), title: 'Bed V holder off',
        view: FROM_FRONT_RIGHT, focus: [bedThumbscrew, ...vHolder],
        movers: [],
        text: ['Unscrew the M6x17 thumbscrew at the corner of the bed V holder.', 'Take the bed V holder off.']
      },
      {
        id: 'fold-idler-latch', ...step(4, 'Position the Z Idler Latch'), title: 'Idler latch down',
        view: FROM_BACK_LEFT, focus: idlerLatch,
        movers: [],
        text: ['Swing the Z idler latch down, until it is in line with the linear rail.'],
        notes: [{
          kind: 'tip', title: 'Latch in the CAD',
          text: 'The Z idler latch is the Z tension arm on the left side of the Z column, with its pivot and its stop. The CAD draws the arm pointing up, its tip under the Z sliding idler block. LDO\'s pictures show it pointing to the back, at a right angle to the column, and then hanging down along the column. No Z tension stop can be made out in them: in the CAD the stop sits right under the pivot, where the arm hangs in LDO\'s second picture.'
        }]
      },
      {
        id: 'fold-thumb-screw', ...step(5, 'Remove the Thumb Screw'), title: 'Thumb screw out',
        view: FROM_BACK_LEFT, focus: [columnThumbScrew],
        movers: [],
        text: ['Take out the M6x23 thumb screw at the foot of the Z column.']
      },
      {
        id: 'fold-toolhead-carriage', ...step(6, 'Move the Toolhead and Bed Carriage Block'), title: 'Toolhead and bed carriage block',
        view: {az: -90, el: 12}, focus: [...toolhead, xRail, ...carriageBlock, ...zRail],
        movers: [],
        text: [
          'Push the toolhead along its linear rail, all the way to the right.',
          'Slide the bed carriage block along the Z column until it is near the third screw, where LDO\'s picture has it.'
        ],
        notes: [{
          kind: 'tip', title: 'The third screw',
          text: 'In LDO\'s picture three screws show in the linear rail of the Z column above the bed carriage block, and the top of the block is just below the third. The CAD draws the block one screw lower, and the toolhead near the middle of its rail.'
        }]
      },
      {
        id: 'fold-v-holder-column', ...step(7, 'Position Bed V Holder'), title: 'Bed V holder on the column',
        view: {az: -90, el: 35}, focus: vHolder,
        movers: [],
        text: ['Put the bed V holder where LDO\'s picture has it.'],
        notes: [{
          kind: 'tip', title: 'In LDO\'s picture',
          text: 'The bed V holder stands flat against the front of the Z column, the corner of the V to the left. One arm crosses the linear rail above the bed carriage block, the other at the foot of the column. The ends of both arms are right of the column, and the standoffs point to the back.'
        }]
      },
      {
        id: 'fold-column', ...step(8, 'Fold the Z Column'), title: 'Z column down',
        view: FROM_RIGHT, focus: [...zColumn, ...vHolder],
        movers: [],
        text: ['Keep one hand on the bed V holder while the other hand folds the Z column down.'],
        notes: [{
          kind: 'tip', title: 'In LDO\'s picture',
          text: 'The folded column lies on the base, from the back corner of the printer to the front corner. The bed V holder lies under it, the corner of the V at the left corner of the printer.'
        }]
      },
      {
        id: 'fold-toolhead-back', ...step(9, 'Move Toolhead to the Z Column'), title: 'Toolhead to the column',
        view: {az: -90, el: 55}, focus: [...toolhead, xRail],
        movers: [],
        text: ['Slide the toolhead back until it is near the Z column.'],
        notes: [{kind: 'tip', title: 'In LDO\'s picture', text: 'The toolhead stands beside the folded column, on its right.'}]
      },
      {
        id: 'fold-screws', ...step(10, 'Position the Screws'), title: 'Thumb screws in the corners',
        view: {az: 15, el: 50}, focus: [bedThumbscrew, columnThumbScrew, ...cornerstones],
        movers: [],
        text: [
          'Set the two thumb screws into the places LDO\'s picture marks, at the left and the right corner of the printer. They do not need to be screwed in.',
          'The toolhead cable may lie across the hole for the thumbscrew: it can be unplugged.'
        ],
        notes: [
          {
            kind: 'tip', title: 'In LDO\'s picture',
            text: 'The thumbscrew of the bed V holder, the one with the flat tab, stands in the corner of the V holder, which lies over the left corner of the printer. The thumb screw of the Z column, the one with the round knob, stands in the hole at the right corner. The page points at the two panel cornerstones, which have a hole each in the CAD.'
          },
          {kind: 'tip', title: 'Cable not drawn', text: 'The CAD has no toolhead cable. In LDO\'s pictures of this step neither the cable nor the teflon tube leads to the toolhead.'}
        ]
      },
      {
        id: 'fold-unfold-tip', ...step(11, 'A Tip'), title: 'Before unfolding',
        view: FROM_RIGHT, focus: zColumn,
        movers: [],
        text: ['Before unfolding the Z column, give a small push the way the arrow in LDO\'s picture points.'],
        notes: [{kind: 'tip', title: 'In LDO\'s picture', text: 'The arrow stands at the top end of the folded Z column and points along the column, toward its foot.'}]
      }
    ];
  }
};
