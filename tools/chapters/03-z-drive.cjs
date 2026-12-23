// ABOUTME: Chapter 03, Z Drive (LDO guide 3): the planetary gearbox, the Z motor and the belt pulley in the outer
// ABOUTME: housing, the idler in the main body, the two halves joined and the motor bracket. Built on the bench.

module.exports = {
  chapter: 'Z Drive',
  steps: ({pick, add, each, leaveOut, center, inside, meshVolume, hostOf, auto, move, assemblies}) => {
    const solids = (name, n) => pick(new RegExp('Motion Assembly:1/Z Drive Assembly:1/' + name), n);
    const exactly = (list, n, what) => { if (list.length !== n) throw Error(`${what}: expected ${n}, found ${list.length}`); return list; };
    // The box of solid `host` holds the centre of solid `i`: a screw through an insert, a gear around its bearing.
    const holds = (host, i) => inside(center(i), host);
    const largestFirst = (a, b) => meshVolume(b) - meshVolume(a);
    const frontToBack = (a, b) => center(a)[1] - center(b)[1];
    const topDown = (a, b) => center(b)[2] - center(a)[2];
    const rightToLeft = (a, b) => center(b)[0] - center(a)[0];

    // The CAD draws the main body as three solids: the body, and the supports printed into its pulley
    // pocket and its idler pocket. The body is the largest by far.
    const [bodySolid, ...supports] = solids('Z Drive Main Body \\[3DP\\]', 3).sort(largestFirst);
    leaveOut(supports, 'a support printed into a pocket of the Z drive main body: LDO\'s parts list has the printed support removed before assembly');
    const body = add('zdrv-body', 'Z drive main body', bodySolid, 'primary');
    // The outer housing is two solids: the housing, and a tab that stands under it, 0.2 mm clear of it.
    // The tab runs through the place of a lug of the gearbox cover and of the motor and reaches below
    // the printer's feet, as a support printed with the part does. It is not drawn.
    const [shellSolid, tabSolid] = solids('Z Drive Outer Housing \\[3DP\\]', 2).sort(largestFirst);
    const housing = add('zdrv-housing', 'Z drive outer housing', shellSolid, 'primary');
    leaveOut(tabSolid, 'a tab under the Z drive outer housing, 0.2 mm clear of it: it runs through the place of the motor\'s lug and reaches below the feet, as a printed-in support does');
    const bracket = add('zdrv-bracket', 'Z motor bracket', solids('Z Motor Bracket \\[3DP\\]', 1), 'accent');
    const roots = [housing, body, bracket];
    assemblies.zDrive = roots;

    // Five M3 inserts: three in the bottom face of the main body, two in the face of the outer housing that meets it.
    const hosts = [[body, bodySolid], [housing, shellSolid]];
    const m3Inserts = solids('M3x4x5 Heatset Insert, Brass', 5);
    const bodyInsertSolids = exactly(m3Inserts.filter(i => hostOf(i, hosts) === body), 3, 'M3 inserts in the main body').sort(frontToBack);
    const housingInsertSolids = exactly(m3Inserts.filter(i => hostOf(i, hosts) === housing), 2, 'M3 inserts in the outer housing').sort(frontToBack);
    const bodyInserts = each('zdrv-body-insert', 'M3x4x5 heat set insert', bodyInsertSolids, 'insert', {parent: body});
    const smallInsert = add('zdrv-body-insert-m25', 'M2.5x4x3 heat set insert', solids('M2\\.5x4x3 Heatset Insert, Brass', 1), 'insert', {parent: body});
    const housingInserts = each('zdrv-housing-insert', 'M3x4x5 heat set insert', housingInsertSolids, 'insert', {parent: housing});

    // The gearbox, on the motor's side of the outer housing.
    const flangedBearing = add('zdrv-flanged-bearing', 'MF148ZZ bearing', solids('MF148ZZ Bearing:1/', 18), 'bearing', {parent: housing});
    const carrier = add('zdrv-carrier', 'Planetary carrier shaft', solids('Spider Shaft \\[CNC\\]', 1), 'motion', {parent: housing});
    const gearSolids = solids('Molded spur gear 27 teeth', 3).sort(topDown);
    // Four MR85ZZ bearings: one inside each planetary gear, and one on the end of the shaft beside the pulley.
    const smallBearings = solids('MR85ZZ Bearing', 4);
    const planetBearingSolids = exactly(smallBearings.filter(b => gearSolids.some(g => holds(g, b))), 3, 'MR85ZZ bearings inside the planetary gears').sort(topDown);
    const [shaftBearingSolid] = exactly(smallBearings.filter(b => !planetBearingSolids.includes(b)), 1, 'MR85ZZ bearing on the shaft end');
    const planetBearings = each('zdrv-planet-bearing', 'MR85ZZ bearing', planetBearingSolids, 'bearing', {parent: carrier});
    const gears = each('zdrv-planet-gear', 'Planetary gear', gearSolids, 'motion', {parent: carrier});
    const cover = add('zdrv-cover', 'Planetary gearbox cover', solids('Molded Gear Housing \\(65 teeth\\)', 1), 'motion', {parent: housing});
    const motor = add('zdrv-motor', 'Z motor', solids('LDO-36STH17-1004AHG\\.step:1/', 21), 'motor', {parent: housing});
    const pulley = add('zdrv-pulley', '5x6mm pulley', solids('GT2 Pulley Low profile 20T', 1), 'motion', {parent: carrier});
    const shaftBearing = add('zdrv-shaft-bearing', 'MR85ZZ bearing', shaftBearingSolid, 'bearing', {parent: carrier});

    // The idler in the main body: an M3x20 BHCS through the wheel, a washer on either side.
    const [wheel] = solids('Z Idler Pulley Assembly:1/Z Idler', 1);
    const idler = add('zdrv-idler', '6mm idler', solids('Z Idler Pulley Assembly:1/', 3), 'motion',
      {parent: body, note: 'The wheel and the two 693ZZ bearings in it: one item in LDO\'s guide.'});
    const washers = each('zdrv-washer', '3x5x0.5 washer', solids('Washer 5\\*3\\*0\\.5', 2).sort(rightToLeft), 'washer', {parent: body});
    // Two M3x20 BHCS: the one through the idler, and the one in the bottom middle hole of the main body.
    const longScrews = solids('M3x20 BHCS', 2);
    const [idlerScrewSolid] = exactly(longScrews.filter(s => holds(s, wheel)), 1, 'M3x20 BHCS through the idler');
    const idlerScrew = add('zdrv-idler-screw', 'M3x20 BHCS', idlerScrewSolid, 'bolt', {parent: body});

    // Two M3x8 BHCS: one ends in an insert of the outer housing. The other stands upright under the motor
    // bracket: it is one of the four screws that hold the drive on the base plate, and the base plate chapter installs it.
    const [shortScrewSolid] = exactly(solids('M3x8 BHCS', 2).filter(s => housingInsertSolids.some(n => holds(s, n))), 1, 'M3x8 BHCS into the outer housing');
    const closingScrews = [
      add('zdrv-m3x25', 'M3x25 BHCS', solids('M3x25 BHCS', 1), 'bolt', {parent: body}),
      add('zdrv-m3x20', 'M3x20 BHCS', longScrews.filter(s => s !== idlerScrewSolid), 'bolt', {parent: body}),
      add('zdrv-m3x8', 'M3x8 BHCS', shortScrewSolid, 'bolt', {parent: body})
    ];

    const GEARBOX_SIDE = {az: -155, el: 25};
    const PULLEY_SIDE = {az: 30, el: 25};
    const PREPARATION = {section: 'Preparation for the Printed Parts', guideSection: 1, guideSteps: [2]};
    const GEARS = {section: 'Install the Planetary Shaft and Gears', guideSection: 2, guideSteps: [2]};
    const MOTOR = {section: 'Add the Z Motor', guideSection: 2, guideSteps: [4]};
    const BELT = {section: 'Route the Belt & Connect the Main Body', guideSection: 2, guideSteps: [6]};
    const BRACKET = {section: 'Install Motor Bracket', guideSection: 2, guideSteps: [7]};

    return [
      {
        id: 'zdrv-prep-body', ...PREPARATION, title: 'M3 inserts in the main body',
        bench: [body], view: {az: 30, el: -40},
        movers: move(bodyInserts, [0, 0, -14], 0, 0.15),
        text: ['Press three M3x4x5 heat set inserts into the three holes in the bottom face of the Z drive main body.'],
        notes: [{kind: 'tip', title: 'Supports not drawn', text: 'The main body is printed with supports in its pulley pocket and its idler pocket. LDO\'s parts list has the printed support removed before assembly. The CAD holds the supports as solids of their own, and the page leaves them out.'}]
      },
      {
        id: 'zdrv-prep-body-small', ...PREPARATION, title: 'M2.5 insert in the main body',
        bench: [body], view: {az: 30, el: 40},
        movers: move([smallInsert], [0, 0, 14]),
        text: ['Press one M2.5x4x3 heat set insert into the small hole on top of the block in the middle of the main body.'],
        notes: [{kind: 'tip', title: 'M2.5x3x4 in the guide', text: 'LDO\'s guide writes this insert as M2.5x3x4. The CAD names it M2.5x4x3, and draws it 4 mm across and 3 mm long.'}]
      },
      {
        id: 'zdrv-prep-housing', ...PREPARATION, title: 'Inserts in the outer housing',
        bench: [housing], view: PULLEY_SIDE,
        movers: move(housingInserts, [14, 0, 0], 0, 0.15),
        text: ['Press two M3x4x5 heat set inserts into the flat face of the Z drive outer housing: the face that will meet the main body.'],
        notes: [{kind: 'tip', title: 'The tab under the housing', text: 'The CAD and LDO\'s pictures show a tab under the outer housing. In the CAD it is a solid of its own, 0.2 mm away from the housing, and it runs through the place of one lug of the gearbox cover and of the motor. It looks like a support printed with the part, and it is not drawn here. LDO\'s guide does not say to remove it.'}]
      },
      {
        id: 'zdrv-prep-bracket', ...PREPARATION, title: 'Insert in the motor bracket',
        bench: [bracket], view: {az: -60, el: -35}, focus: [bracket],
        movers: [],
        text: ['Press one M3x4x5 heat set insert into the hole in the bottom of the Z motor bracket.'],
        notes: [{kind: 'tip', title: 'Insert not drawn', text: 'The CAD has no insert in the motor bracket. LDO\'s guide presses one M3x4x5 heat set insert into it.'}],
        extras: [{name: 'M3x4x5 heat set insert', qty: 1, kind: 'insert'}]
      },
      {
        id: 'zdrv-flanged-bearing', ...GEARS, guideSteps: [1, 2], title: 'MF148ZZ bearing',
        bench: [housing], view: GEARBOX_SIDE,
        movers: move([flangedBearing], [-30, 0, 0]),
        text: ['Press the MF148ZZ bearing into the hole in the middle of the outer housing, from the side with the round recess. The flange of the bearing stays on that side.'],
        notes: [{kind: 'tip', title: 'Outer housing, not main body', text: 'LDO\'s text for this step names the main body. Its pictures and the CAD put the bearing, the shaft and the gears in the outer housing.'}]
      },
      {
        id: 'zdrv-carrier', ...GEARS, title: 'Planetary carrier shaft',
        bench: [housing], view: GEARBOX_SIDE,
        movers: move([carrier], [-45, 0, 0]),
        text: ['Push the shaft of the planetary carrier through the bearing, from the same side.']
      },
      {
        id: 'zdrv-planet-bearings', ...GEARS, title: 'Bearings on the carrier',
        bench: [housing], view: GEARBOX_SIDE,
        movers: move(planetBearings, [-30, 0, 0], 0, 0.15),
        text: ['Put an MR85ZZ bearing on each of the three pins of the planetary carrier.']
      },
      {
        id: 'zdrv-planet-gears', ...GEARS, title: 'Planetary gears',
        bench: [housing], view: GEARBOX_SIDE,
        movers: move(gears, [-30, 0, 0], 0, 0.15),
        text: ['Slide a planetary gear over each of the three bearings.']
      },
      {
        id: 'zdrv-cover', section: 'Cover the Planeraty Gearbox Cover', title: 'Gearbox cover', guideSection: 2, guideSteps: [3],
        bench: [housing], view: GEARBOX_SIDE,
        movers: move([cover], [0, 0, 0]),
        text: ['Fit the planetary gearbox cover over the three gears. One of its lugs goes into the notch in the floor of the outer housing.'],
        notes: [
          {kind: 'tip', title: 'Appears in place', text: 'Seen from the motor\'s side, a corner of the outer housing stands in front of the notch for the lug. No straight path leads there, so the page lets the cover appear in place.'},
          {kind: 'tip', title: 'Twist it on', text: 'The teeth inside the cover have to find the teeth of the gears. Turn the cover a little back and forth while you push it on.'},
          {kind: 'check', title: 'Turns freely', text: 'Turn the shaft two full turns. It moves smoothly when the cover sits right.'}
        ]
      },
      {
        id: 'zdrv-motor', ...MOTOR, title: 'Z motor',
        bench: [housing], view: GEARBOX_SIDE,
        movers: move([motor], [0, 0, 0]),
        text: ['Set the Z motor on the planetary gearbox cover. Its pinion goes in between the three gears.', 'Lead the motor cable through the slot in the outer housing.'],
        notes: [{kind: 'tip', title: 'Appears in place', text: 'One lug of the motor sits in the same notch as the lug of the cover, behind the same corner of the outer housing. The page lets the motor appear in place.'}]
      },
      {
        id: 'zdrv-pulley', ...MOTOR, title: 'Pulley',
        bench: [housing], view: PULLEY_SIDE,
        movers: move([pulley], [35, 0, 0]),
        text: [
          'Push the 5x6mm pulley on the shaft. Stop just short of the outer housing: the pulley must turn without touching the printed part.',
          'Fasten the pulley with two M3x3 set screws: one on the flat of the shaft, one in the other hole of the pulley.'
        ],
        notes: [
          {kind: 'tip', title: 'Set screws not drawn', text: 'The CAD has no set screws in the pulley. LDO\'s guide fastens it with two M3x3 set screws, which should carry threadlocker.'},
          {kind: 'check', title: 'Turns freely', text: 'Turn the pulley two full turns once the set screws are tight. It should move smoothly.'}
        ],
        extras: [{name: 'M3x3 set screw', qty: 2, kind: 'bolt'}]
      },
      {
        id: 'zdrv-shaft-bearing', ...MOTOR, title: 'Bearing on the shaft end',
        bench: [housing], view: PULLEY_SIDE,
        movers: move([shaftBearing], [30, 0, 0]),
        text: ['Push an MR85ZZ bearing on the end of the shaft, in front of the pulley.']
      },
      {
        id: 'zdrv-idler', section: 'Prepare the Main Body', title: 'Idler', guideSection: 2, guideSteps: [5],
        bench: [body], view: {az: 118, el: 32},
        // The washer at the wall of the pocket goes on first, the idler next, the second washer last.
        movers: [...auto([idlerScrew]), ...move([washers[0]], [-30, 0, 0], 1), ...move([idler], [-42, 0, 0], 1, 0, 0.2), ...move([washers[1]], [-54, 0, 0], 1, 0, 0.4)],
        text: ['Push an M3x20 BHCS through the hole at the idler pocket of the main body, from the outside.', 'Thread a washer, the idler and a second washer on the screw, in this order.']
      },
      {
        id: 'zdrv-belt', ...BELT, title: 'Belt',
        bench: [housing], view: PULLEY_SIDE, focus: [pulley],
        movers: [],
        text: ['Loop the 6mm belt around the pulley.', 'Lead both ends away toward the end of the outer housing with the two inserts, as LDO\'s pictures show.'],
        notes: [{kind: 'tip', title: 'Belt not drawn', text: 'The CAD has no belt. The belt is fastened to the Z column later.'}],
        extras: [{name: '6mm belt', qty: 1, kind: 'motion'}]
      },
      {
        id: 'zdrv-join', ...BELT, title: 'Outer housing on the main body',
        bench: [body], view: {az: -70, el: 40},
        movers: move([housing], [-60, 0, 0]).map(m => ({...m, again: true})),
        text: [
          'Set the outer housing on the main body. The pulley goes into the round pocket of the main body, and the bearing on the shaft end into its seat.',
          'Tighten the M3x20 BHCS of the idler into the insert of the outer housing.'
        ],
        notes: [{kind: 'check', title: 'Belt past the idler', text: 'Both runs of the belt leave the drive at the idler\'s end. The run next to the idler passes under it.'}]
      },
      {
        id: 'zdrv-bracket', ...BRACKET, title: 'Motor bracket',
        bench: [housing, body], view: {az: -140, el: 25},
        movers: move([bracket], [0, -40, 0]).map(m => ({...m, again: true})),
        text: ['Lead the motor cable the way LDO\'s photo shows, before any screw goes in.', 'Set the motor bracket against the motor.'],
        notes: [{kind: 'tip', title: 'An earlier printed part in the photo', text: 'LDO\'s photo of the cable shows an earlier version of the printed parts. It is there for the path of the cable only.'}]
      },
      {
        id: 'zdrv-close', ...BRACKET, title: 'Three screws',
        bench: roots, view: {az: 20, el: 15},
        movers: auto(closingScrews, 0, 0.2),
        text: [
          'Fasten the drive with three screws from the main body\'s side.',
          'M3x25 BHCS: the top hole at the motor bracket\'s end. It screws straight into its hole, without an insert.',
          'M3x20 BHCS: the bottom hole in the middle. It screws straight into its hole as well.',
          'M3x8 BHCS: the bottom hole at the idler\'s end, into the insert of the outer housing.'
        ]
      },
      {
        id: 'zdrv-complete', section: 'Assembly Complete', title: 'Z drive', guideSection: 2, guideSteps: [8],
        bench: roots, view: {az: -140, el: 30}, focus: roots,
        movers: [],
        text: ['The Z drive is assembled.']
      }
    ];
  }
};
