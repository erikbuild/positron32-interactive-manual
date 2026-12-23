// ABOUTME: Chapter 05, Touch Panel (LDO guide 5): the touch control in its printed enclosure, closed by the
// ABOUTME: back plate and carried by the cover stand. Built on the bench, beside the printer.

module.exports = {
  chapter: 'Touch Panel',
  steps: ({pick, add, each, center, auto, move, assemblies, I}) => {
    const solid = name => pick(new RegExp('Touchscreen Assembly:1/' + name + ':1$'), 1)[0];
    const display = solid('Display');

    const enclosure = add('touch-enclosure', 'Touch enclosure', solid('Touch Enclosure Flat Top \\[3DP\\]'), 'accent');
    // LDO's "touch control" is the board with the screen on it. The CAD draws the board down to the component.
    const board = add('touch-board', 'Touch control board', pick(/Touchscreen Assembly:1\/Touch Panel PCB Flat Top:1\//, 3338), 'electronics');
    const screen = add('touch-screen', 'Touch control screen', display, 'electronics', {parent: board});
    const backPlate = add('touch-back-plate', 'Back plate', solid('Back Plate Flat Top \\[3DP\\]'), 'primary');
    const stand = add('touch-stand', 'Cover stand', solid('Cover Stand Flat Top \\[3DP\\]'), 'primary', {parent: enclosure});

    // The CAD names the six screws alike, and the four inserts. Their places tell them apart: the two
    // screws of the cover stand sit beside the screen, and the hardware of the back plate lies in two
    // rows of two, along the top edge of the panel and along the bottom edge: above and below the middle
    // of the display. `rows` makes one part of each solid, numbered from the left within its row.
    const fromLeft = (a, b) => center(a)[0] - center(b)[0];
    const besideScreen = i => center(i)[0] < I[display].bbox[0][0] || center(i)[0] > I[display].bbox[1][0];
    const rows = (prefix, name, solids, kind, parent) => {
      const top = solids.filter(i => center(i)[2] > center(display)[2]), bottom = solids.filter(i => !top.includes(i));
      if (top.length !== 2 || bottom.length !== 2) throw Error(`${prefix}: expected a top row and a bottom row of two, found ${top.length} and ${bottom.length}`);
      return {top: each(`${prefix}-top`, name, top, kind, {parent}), bottom: each(`${prefix}-bottom`, name, bottom, kind, {parent})};
    };
    const inserts = rows('touch-insert', 'M2.5x4x3 heat set insert', pick(/Touchscreen Assembly:1\/M2\.5x4x3 Heatset Insert Brass[^/]*$/, 4).sort(fromLeft), 'insert', backPlate);
    // The CAD names the screws M2.5x6 BHCS and draws them with a countersunk head. They carry the name
    // of LDO's guide, which their shape agrees with.
    const SCREW = 'M2.5x6 FHCS';
    const screws = pick(/Touchscreen Assembly:1\/M2\.5x6 BHCS[^/]*$/, 6).sort(fromLeft);
    const coverScrews = rows('touch-cover-screw', SCREW, screws.filter(i => !besideScreen(i)), 'bolt', enclosure);
    const standScrews = each('touch-stand-screw', SCREW, screws.filter(besideScreen), 'bolt', {parent: stand});
    if (standScrews.length !== 2) throw Error(`touch-stand-screw: expected two screws beside the screen, found ${standScrews.length}`);

    // The panel stands on its cover stand in the CAD: the screen faces the front, tilted 40° up from the table.
    // UP runs up the screen, BACK points out of the back of the enclosure.
    const TILT = 40 * Math.PI / 180;
    const UP = [0, Math.cos(TILT), Math.sin(TILT)], BACK = [0, Math.sin(TILT), -Math.cos(TILT)];
    const along = (dir, mm) => dir.map(v => +(v * mm).toFixed(2));
    // The inserts and screws of the back plate lie along the screen, where `auto` does not find their
    // axis. They come from above in the top row and from below in the bottom row.
    const intoEdges = (hardware, mm) => [...move(hardware.top, along(UP, mm), 0, 0.125), ...move(hardware.bottom, along(UP, -mm), 0, 0.125, 0.25)];

    const panel = [enclosure, board, backPlate];
    assemblies.touchPanel = panel;
    const FROM_BEHIND = {az: 54, el: -22}, FROM_FRONT = {az: -60, el: 25};
    const SCREW_TYPE = {kind: 'tip', title: 'Screw type', text: `The CAD names these screws M2.5x6 BHCS, but draws them with a countersunk head. They are the ${SCREW} of LDO's guide.`};
    const SCREWDRIVER = {kind: 'tip', title: 'Screwdriver', text: 'LDO\'s guide asks for the screwdriver from the kit on every M2.5 screw.'};

    return [
      {
        id: 'touch-inserts', section: 'Preparation for the Printed Part', title: 'Heat set inserts', guideSection: 1, guideSteps: [2],
        bench: [backPlate], view: {az: 41, el: -11},
        movers: intoEdges(inserts, 14),
        text: ['Press an M2.5x4x3 heat set insert into each of the four holes in the back plate.', 'The holes are in its two long edges, two in each.'],
        notes: [{kind: 'tip', title: 'Insert size', text: 'LDO\'s guide writes the size as M2.5x3x4. The CAD names the insert M2.5x4x3: an M2.5 thread, 4 mm across and 3 mm long.'}]
      },
      {
        id: 'touch-film', section: 'Install the Wifi Antenna', title: 'Screen film', guideSection: 2, guideSteps: [1],
        bench: [board, screen], view: FROM_FRONT, focus: [screen],
        movers: [],
        text: ['Peel the protective film off the screen of the touch control.'],
        notes: [{kind: 'tip', title: 'Touch control', text: 'LDO\'s guide calls the screen and the circuit board behind it the touch control, and handles them as one piece. The CAD draws the board without the heat sink that LDO\'s pictures show on its back.'}],
        extras: [{name: 'Protective film', qty: 1, kind: 'misc'}]
      },
      {
        id: 'touch-antenna', section: 'Install the Wifi Antenna', title: 'Wi-Fi antenna', guideSection: 2, guideSteps: [1],
        bench: [backPlate], view: {az: -75, el: 45}, focus: [backPlate],
        movers: [],
        text: ['Peel the backing off the adhesive side of the Wi-Fi antenna.', 'Press the antenna onto the back plate.'],
        notes: [{kind: 'tip', title: 'Where it goes', text: 'The CAD has no antenna. LDO\'s picture shows it on the face of the back plate that has the pockets, on the bar that joins the two arms, at the end nearer the wide arm.'}],
        extras: [{name: 'Wi-Fi antenna', qty: 1, kind: 'electronics'}]
      },
      {
        id: 'touch-control', section: 'Install the Touch Control', title: 'Touch control', guideSection: 2, guideSteps: [2],
        bench: [enclosure], view: FROM_BEHIND,
        movers: move([board], along(BACK, 45)),
        text: ['Lay the touch control into the touch enclosure from the back, the screen toward the window.'],
        notes: [{kind: 'tip', title: 'Which way round', text: 'In the CAD the USB-C socket of the board sits at the opening in a long wall of the enclosure, and the card slot at the opening in a short wall.'}]
      },
      {
        id: 'touch-back-plate', section: 'Install the Touch Control', title: 'Back plate', guideSection: 2, guideSteps: [2],
        bench: [enclosure, board], view: FROM_BEHIND,
        movers: move([backPlate], along(BACK, 90)),
        text: ['Close the back of the enclosure with the back plate, its pocketed face toward the board.']
      },
      {
        id: 'touch-cover-screws', section: 'Install the Touch Control', title: 'Back plate screws', guideSection: 2, guideSteps: [2],
        bench: panel, view: {az: 38, el: -18},
        movers: intoEdges(coverScrews, 22),
        text: [`Fasten the back plate with four ${SCREW}: through the two holes in each long wall of the enclosure, into the heat set inserts.`],
        notes: [SCREW_TYPE, SCREWDRIVER]
      },
      {
        id: 'touch-stand', section: 'Assemble the Cover Stand', title: 'Cover stand', guideSection: 2, guideSteps: [3],
        bench: panel, view: {az: -20, el: 15},
        movers: move([stand], [0, 70, 0]),
        text: ['Fit the cover stand to the enclosure: an ear outside each short wall, the hole in the ear over the hole in the wall.'],
        notes: [
          {kind: 'tip', title: 'Stand swung out', text: 'The CAD draws the cover stand swung out behind the enclosure, as a stand. LDO\'s pictures fit it folded over the screen, as a cover.'},
          {kind: 'tip', title: 'Bosses', text: 'In the CAD each of these holes in the enclosure sits in a small boss that reaches into the ear. The drawing moves the ears straight across the bosses: in reality the ears have to spring over them.'}
        ]
      },
      {
        id: 'touch-stand-screws', section: 'Assemble the Cover Stand', title: 'Cover stand screws', guideSection: 2, guideSteps: [3],
        bench: panel, view: {az: -35, el: 15},
        movers: auto(standScrews, 0, 0.15),
        text: [`Fasten each ear of the cover stand with an ${SCREW}.`],
        notes: [SCREW_TYPE, SCREWDRIVER]
      },
      {
        id: 'touch-sd-card', section: 'Install SD Card', title: 'SD card', guideSection: 2, guideSteps: [4],
        bench: panel, view: {az: -25, el: 20}, focus: [enclosure, board],
        movers: [],
        text: ['Push the SD card into the card slot of the touch control, through the opening in the side of the enclosure.'],
        notes: [{kind: 'tip', title: 'Ready flashed', text: 'The SD card comes ready flashed.'}],
        extras: [{name: 'SD card', qty: 1, kind: 'electronics'}]
      },
      {
        id: 'touch-complete', section: 'Assembly Complete', title: 'Touch panel', guideSection: 2, guideSteps: [5],
        bench: panel, view: FROM_FRONT, focus: [...panel, stand],
        movers: [],
        text: ['The touch panel is assembled.']
      }
    ];
  }
};
