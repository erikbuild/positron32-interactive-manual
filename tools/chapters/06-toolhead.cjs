// ABOUTME: Chapter 06, Toolhead (LDO guide 6): the belt retainer block with its heat set inserts, the toolhead
// ABOUTME: base plate on it, and the hotend with its fan on the plate. Built on the bench, nozzle up as on the printer.

module.exports = {
  chapter: 'Toolhead',
  steps: ({pick, add, each, center, inside, auto, move, assemblies}) => {
    const T = re => new RegExp('Toolhead Assembly:1/' + re);
    const H = re => T('Hotend Assembly[^/]*/' + re);
    // Left to right, then front to back: the order of the numbered ids of like hardware.
    const byXY = (a, b) => Math.round(center(a)[0] - center(b)[0]) || center(a)[1] - center(b)[1];
    const exactly = (n, what, list) => { if (list.length !== n) throw Error(`Toolhead: expected ${n} ${what}, found ${list.length}`); return list; };

    // The belt retainer block hangs under the base plate. Four of the toolhead's seven M2.5 inserts
    // sit in its top face, and its one M3 insert in the pocket at its left end.
    const blockInst = pick(T('Toolhead Belt Retainer Block'), 1)[0];
    const block = add('th-block', 'Toolhead belt retainer block', blockInst, 'primary');
    const blockInsertInst = exactly(4, 'M2.5 inserts in the belt retainer block', pick(T('Heatset Insert, Brass, M2\\.5x4x3'), 7).filter(i => inside(center(i), blockInst))).sort(byXY);
    const blockInserts = each('th-insert', 'M2.5x4x3 heat set insert', blockInsertInst, 'insert', {parent: block});
    const beltInsert = add('th-belt-insert', 'M3x4x5 heat set insert', pick(T('Heatset Insert, Brass, M3x4x5'), 1), 'insert', {parent: block});

    // The base plate (the CAD's bottom plate) lies on the block. Of the nine M2.5x6 FHCS, the four
    // that end in the inserts of the block hold it there.
    const plate = add('th-plate', 'Toolhead base plate', pick(T('Toolhead Bottom Plate'), 1), 'plate', {parent: block});
    const plateScrewInst = exactly(4, 'M2.5x6 FHCS in the inserts of the block', pick(T('M2\\.5x6 FHCS'), 9).filter(i => blockInsertInst.some(j => inside(center(j), i)))).sort(byXY);
    const plateScrews = each('th-plate-screw', 'M2.5x6 FHCS', plateScrewInst, 'bolt', {parent: plate});

    // The hotend comes assembled: everything in its CAD assembly but the fan and the fan's screws.
    const heatsinkInst = pick(H('Hotend Heatsink'), 1)[0];
    const hotend = add('th-hotend', 'Hotend', pick(H('(?!2510 Axial Fan|M2\\.5x14 Wafer Head)'), 11), 'toolhead');
    const fan = add('th-fan', 'Hotend fan', pick(H('2510 Axial Fan'), 2), 'fan', {parent: hotend});
    const fanScrews = each('th-fan-screw', 'M2.5x14 wafer head screw', pick(H('M2\\.5x14 Wafer Head'), 4).sort(byXY), 'bolt', {parent: fan});
    // Of the six M2.5x6 BHCS, the four that reach up into the heatsink hold the base plate to it.
    const baseScrewInst = exactly(4, 'M2.5x6 BHCS in the heatsink', pick(T('M2\\.5x6 +BHCS'), 6).filter(i => inside(center(i), heatsinkInst, 1))).sort(byXY);
    const baseScrews = each('th-base-screw', 'M2.5x6 BHCS', baseScrewInst, 'bolt', {parent: plate});

    assemblies.toolhead = [block, hotend];
    const PREPARATION = 'Preparation for the Printed Parts';
    // The fan sits under the heatsink, so the steps on the fan's side are seen from below.
    const FROM_ABOVE = {az: -60, el: 45}, FROM_BELOW = {az: -60, el: -50};

    return [
      {
        id: 'th-belt-insert', section: PREPARATION, title: 'M3 heat set insert', guideSection: 1, guideSteps: [2],
        bench: [block], view: {az: -155, el: 25},
        movers: move([beltInsert], [-14, 0, 0]),
        text: ['Seat an M3x4x5 heat set insert in the round hole in the recessed end of the toolhead belt retainer block.']
      },
      {
        id: 'th-inserts', section: PREPARATION, title: 'M2.5 heat set inserts', guideSection: 1, guideSteps: [2],
        bench: [block], view: FROM_ABOVE,
        movers: move(blockInserts, [0, 0, 14], 0, 0.15),
        text: ['Seat four M2.5x4x3 heat set inserts in the face of the block that the base plate will lie on, two in each arm.', 'The two chamfered holes near the corners take no insert.'],
        notes: [{kind: 'tip', title: 'Insert size', text: 'LDO\'s guide calls these inserts M2.5x3x4. The CAD names them M2.5x4x3 and draws them 4 mm across and 3 mm long.'}]
      },
      {
        id: 'th-plate', section: 'Prepare the Toolhead Base Plate', title: 'Base plate onto the block', guideSection: 2, guideSteps: [1],
        bench: [block], view: FROM_ABOVE,
        movers: move([plate], [0, 0, 50]),
        text: ['Lay the toolhead base plate on the belt retainer block, on the face with the four M2.5 inserts.', 'The countersinks of the plate face away from the block.']
      },
      {
        id: 'th-plate-screws', section: 'Prepare the Toolhead Base Plate', title: 'M2.5x6 FHCS', guideSection: 2, guideSteps: [1],
        bench: [block, plate], view: FROM_ABOVE,
        movers: auto(plateScrews, 0, 0.15),
        text: ['Fasten the base plate to the block with four M2.5x6 FHCS.'],
        notes: [{kind: 'tip', title: 'M2.5 screws', text: 'Drive every M2.5 screw with the screwdriver from the kit.'}]
      },
      {
        id: 'th-fan', section: 'Install the Fan', title: 'Fan onto the heatsink', guideSection: 2, guideSteps: [2],
        bench: [hotend], view: FROM_BELOW,
        movers: move([fan], [0, 0, -40]),
        text: ['Set the fan on the heatsink of the hotend and line up its four holes with those of the heatsink.'],
        notes: [
          {kind: 'check', title: 'Nozzle', text: 'The hotend comes assembled. Make sure its nozzle is screwed in all the way, or filament can leak while printing.'},
          {kind: 'tip', title: 'Drawn nozzle up', text: 'The page draws the toolhead as it sits on the printer, nozzle up, so the fan comes from below. LDO\'s guide shows the hotend turned over, with the fan set on top.'}
        ]
      },
      {
        id: 'th-fan-screws', section: 'Install the Fan', title: 'M2.5x14 wafer head screws', guideSection: 2, guideSteps: [2],
        bench: [hotend], view: FROM_BELOW,
        movers: auto(fanScrews, 0, 0.15),
        text: ['Fasten the fan to the heatsink with four M2.5x14 wafer head screws.'],
        notes: [{kind: 'check', title: 'Fan wire', text: 'The fan wire is not drawn. Lead it the way the picture in LDO\'s guide shows.'}]
      },
      {
        // The plate slides on in its own plane, from the open end of its cut-out: the fan passes
        // between the two arms of the plate and the heatsink over them.
        id: 'th-base', section: 'Install the Toolhead Base Plate', title: 'Base plate onto the hotend', guideSection: 2, guideSteps: [3],
        bench: [hotend], view: FROM_BELOW,
        movers: move([block], [0, -60, 0]).map(m => ({...m, again: true})),
        text: ['Bring the base plate and the hotend together: the fan sits in the cut-out of the plate and the heatsink lies against the plate.', 'Line up the four holes of the plate with the holes of the heatsink.']
      },
      {
        id: 'th-base-screws', section: 'Install the Toolhead Base Plate', title: 'M2.5x6 BHCS', guideSection: 2, guideSteps: [3],
        bench: [block, plate, hotend], view: FROM_BELOW,
        movers: auto(baseScrews, 0, 0.15),
        text: ['Fasten the base plate to the heatsink with four M2.5x6 BHCS, from the side of the fan.'],
        notes: [{kind: 'check', title: 'Fan wire', text: 'Look at the fan wire once more: it has to run the way the picture in LDO\'s guide shows.'}]
      },
      {
        id: 'th-complete', section: 'Assembly Complete', title: 'Base plate, block and hotend', guideSection: 2, guideSteps: [4],
        bench: [block, plate, hotend], view: {az: -120, el: 35}, focus: [block, plate, hotend, fan],
        movers: [],
        text: ['The toolhead is assembled as far as this guide goes.', 'Its remaining parts follow in the final assembly.']
      }
    ];
  }
};
