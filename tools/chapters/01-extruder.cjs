// ABOUTME: Chapter 01, Extruder: how Extruder V2, the extruder in the CAD, is put together on the bench from four printed parts.
// ABOUTME: No guide has these steps. They are worked out from the CAD, and each cites the step of LDO guide 1 at the same stage.

module.exports = {
  chapter: 'Extruder',
  steps: ({pickIn, leftToRight, bottomUp, smallestFirst, add, each, auto, move, along, carried, guideStepIn, assemblies}) => {
    const cad = pickIn('Extruder BETA v1\\.1:1/Extruder:1/');
    const WIKI = 'https://wiki.positron3d.com/en/Printers/Positron/Hardware/';
    const V2 = WIKI + 'Extruder-V2', FIRST_EXTRUDER = WIKI + 'Extruder';
    const V2_FILES = 'https://github.com/Positron3D/Positron/tree/75ac17a/Printed%20Parts%20%26%20CAD%20Models/Current%20Release%20Printed%20Parts/Extruder';

    // Three pieces are worked on alone before they come together: the main body, the motor plate
    // with the shaft, and the guidler with the idler gear. Each is a root of the sub-assembly.
    const body = add('ext-main-body', 'Extruder main body', cad('Extruder Printed:1/Extruder Main Body \\[3DP\\]', 1), 'primary');
    const motorPlate = add('ext-motor-plate', 'Extruder motor plate', cad('Extruder Printed:1/Z_ENDSTOP_Extruder Motor Plate \\[3DP\\]', 1), 'accent');
    const guidler = add('ext-guidler', 'Extruder guidler', cad('Extruder Printed:1/Extruder Guidler \\[3DP\\]', 1), 'accent');
    const bottomPlate = add('ext-bottom-plate', 'Extruder bottom plate', cad('Extruder Printed:1/Extruder Bottom Plate \\[3DP\\]', 1), 'accent', {parent: body});
    const extruder = assemblies.extruder = [body, motorPlate, guidler];
    const housing = [body, motorPlate];

    // The CAD names the four inserts alike. From the bottom up: two in the underside of the main
    // body, one in the back of the guidler, one in the underside of the motor plate.
    const inserts = cad('Extruder Hardware:1/Screws:1/Heatset \\(2\\):1/M3 Threaded Insert', 4).sort(bottomUp);
    const INSERT = 'M3x4x5 heat set insert';
    const bodyInserts = each('ext-insert-body', INSERT, inserts.slice(0, 2).sort(leftToRight), 'insert', {parent: body});
    const guidlerInsert = add('ext-insert-guidler', INSERT, inserts[2], 'insert', {parent: guidler});
    const motorPlateInsert = add('ext-insert-motor-plate', INSERT, inserts[3], 'insert', {parent: motorPlate});

    // The shaft runs in two bearings the CAD both names MF148ZZ. The one in the motor plate has
    // the flange. The one on the end of the shaft has none: it is an MR148ZZ.
    const flangedBearing = add('ext-bearing-mf148', 'MF148ZZ bearing', cad('Extruder Gear:1/Bearings:1/MF148ZZ:1', 4), 'bearing', {parent: motorPlate});
    const shaft = add('ext-shaft', 'Extruder shaft', cad('Extruder Gear:1/Spider Shaft', 1), 'motion', {parent: flangedBearing});
    const primaryGear = add('ext-primary-gear', 'Primary gear', cad('Extruder Gear:1/MotorGear', 1), 'motion', {parent: shaft});
    const shaftBearing = add('ext-bearing-mr148', 'MR148ZZ bearing', cad('Extruder Gear:1/Bearings:1/MF148ZZ \\(1\\):1', 4), 'bearing', {parent: shaft});

    // The heads of the motor screws sit inside the main body, behind the bottom plate.
    const motorScrews = each('ext-motor-screw', 'M3x25 BHCS', cad('Extruder Hardware:1/Screws:1/M3x25 BHCS', 2).sort(leftToRight), 'bolt', {parent: body});
    const bottomScrews = each('ext-bottom-screw', 'M3x8 BHCS', cad('Extruder Hardware:1/Screws:1/M3x8 BHCS', 2).sort(leftToRight), 'bolt', {parent: bottomPlate});

    const idlerGear = add('ext-idler-gear', 'Idler gear', cad('Extruder Gear:1/FlyGear', 1), 'motion', {parent: guidler});
    const bushing = add('ext-bushing', 'Bushing', cad('Extruder Gear:1/POM', 1), 'bearing', {parent: idlerGear});
    const idlerShaft = add('ext-idler-shaft', '4x16 shaft', cad('Extruder Gear:1/Shaft 4x16', 1), 'motion', {parent: guidler});
    // The CAD names the pivot screw M3x24 BHCS. The parts list of Extruder V2 has M3x25 BHCS.
    const pivotScrew = add('ext-pivot-screw', 'M3x25 BHCS', cad('Extruder Hardware:1/Screws:1/M3x24 BHCS', 1), 'bolt', {parent: guidler});

    const coupler = add('ext-coupler', 'Bowden coupler', cad('Extruder Hardware:1/ECAS:1/', 2), 'misc', {parent: body});
    const washer = add('ext-washer', 'Washer', cad('Extruder Hardware:1/Spring Assembly:1/Nylon Washer', 1), 'washer', {parent: body});
    const spring = add('ext-spring', '1x5.9x11.3 spring', cad('Extruder Hardware:1/Spring Assembly:1/BMG Spring', 1), 'spring', {parent: body});
    // The thumbscrew is two solids, a threaded rod and a knob. A fastener's axis is read from its
    // first solid: the rod, the smaller of the two.
    const thumbscrew = add('ext-thumbscrew', 'M3 thumbscrew', cad('Extruder Hardware:1/Spring Assembly:1/M3 Thumb Screw', 2).sort(smallestFirst), 'bolt', {parent: body});

    const endstop = add('ext-endstop', 'Endstop', cad('Extruder Hardware:1/Endstop:1/', 4), 'electronics', {parent: motorPlate});
    const endstopScrews = each('ext-endstop-screw', 'M2x10 self-tapping screw', cad('Extruder Hardware:1/Screws:1/M2x10 Self-tapping Screw', 2).sort(bottomUp), 'bolt', {parent: endstop});

    // The motor and the planetary gears with their cover belong to LDO guide 9. The two M4x10 BHCS
    // and M4 nuts that hold the extruder on the Z column belong to guide 2. Those chapters draw them.

    const FROM_BELOW = {az: -65, el: -35};
    const PLATE_FROM_ABOVE = {az: -60, el: 35};
    const PLATE_FROM_BELOW = {az: -60, el: -15};
    const FROM_BEHIND = {az: 65, el: 30};
    const ENDSTOP_SIDE = {az: -115, el: 30};

    // Each step cites the step of LDO's guide 1 that covers the same stage of the first extruder.
    const PREPARATION = guideStepIn(1)('Preparation for the Printed Part', 2);
    const step = guideStepIn(2);
    const SHAFT = step('Install the Shaft and Primary Gear', 1);
    const BOTTOM_PLATE = step('Install the Bottom Plate', 2);
    const GUIDLER = step('Prepare the Extruder Guidler', 3);
    const FILAMENT_PATH = step('Check the Filament Path', 4);
    const GUIDLER_ON = step('Install the Extruder Guidler', 5);
    const COUPLER = step('Install the Bowden Coupler', 6);
    const TENSION = step('Install the Thumbscrew', 7);
    const ENDSTOP = step('Install the Endstop', 8);
    const COMPLETE = step('Assembly Complete', 9);

    return [
      {
        id: 'ext-prep-guidler', ...PREPARATION, title: 'Insert in the guidler',
        bench: [guidler], view: FROM_BEHIND,
        movers: auto([guidlerInsert]),
        text: ['Press an M3x4x5 heat set insert into the guidler, from the face with the wide window.', 'It goes into the round hole beside the window.'],
        notes: [
          {kind: 'tip', title: 'This chapter builds Extruder V2', text: 'LDO\'s guide 1 shows how to build the first extruder of the kit. This chapter builds Extruder V2, the extruder in the CAD of the V3.2.2. Its steps are worked out from the CAD and are not in LDO\'s guide: the guide step named under each step covers the same stage of the first extruder. If your printed parts are for the first extruder, follow LDO\'s guide 1. The files of the V2 parts have extruder_v2 in their names.', link: V2},
          {kind: 'tip', title: 'Insert size', text: 'All four inserts of Extruder V2 are alike, 5 mm across and 4 mm long. LDO\'s guide has an M3x6x5 insert in the guidler and M2.5 inserts in the main body.'}
        ]
      },
      {
        id: 'ext-prep-body', ...PREPARATION, title: 'Inserts in the main body',
        bench: [body], view: FROM_BELOW,
        movers: auto(bodyInserts),
        text: ['Press two M3x4x5 heat set inserts into the underside of the main body, the face the bottom plate will cover.', 'They go into the two narrower holes. The two wider ones, 6 mm across, stay open for the motor screws.'],
        notes: [
          {kind: 'tip', title: 'Two main bodies', text: 'The Positron repository has two files for the main body: extruder_v2_main_body_m3thumbscrew for the M3 thumbscrew of LDO\'s kit, and extruder_v2_main_body_m3x35 for an M3x35 SHCS or BHCS in its place. The CAD draws the thumbscrew in a body shaped like the second.', link: V2_FILES},
          {kind: 'tip', title: 'A hole that stays empty', text: 'The top of the main body has one more hole of the width of an insert, beside the tall block that goes against the Z column. The CAD has nothing in it, and the motor plate covers it.'}
        ]
      },
      {
        id: 'ext-prep-plate', ...PREPARATION, title: 'Insert in the motor plate',
        bench: [motorPlate], view: {az: 115, el: -40},
        movers: auto([motorPlateInsert]),
        text: ['Press an M3x4x5 heat set insert into the underside of the motor plate, into the widest of its three screw holes.'],
        notes: [{kind: 'tip', title: 'Not in LDO\'s guide', text: 'The motor plate of the first extruder takes no insert. Here the insert holds the screw the guidler pivots on.'}]
      },
      {
        id: 'ext-plate-bearing', ...SHAFT, title: 'Flanged bearing',
        bench: [motorPlate], view: PLATE_FROM_ABOVE,
        movers: move(flangedBearing, [0, 0, 30]),
        text: ['Drop the MF148ZZ bearing into the bore of the motor plate, from the side with the raised rim, until its flange rests on the plate.']
      },
      {
        id: 'ext-plate-shaft', ...SHAFT, title: 'Shaft',
        bench: [motorPlate], view: PLATE_FROM_ABOVE,
        movers: move(shaft, [0, 0, 50]),
        text: ['Push the shaft through the bearing from the same side, until the carrier with the three pins rests on the bearing.']
      },
      {
        id: 'ext-gear', ...SHAFT, title: 'Primary gear',
        bench: [motorPlate], view: PLATE_FROM_BELOW,
        movers: move(primaryGear, [0, 0, -40]),
        text: [
          'Slide the primary gear onto the shaft from the other side of the plate, its wide teeth first, until it touches the bearing.',
          'Turn its threaded hole to the flat of the shaft and fasten it there with an M3x3 set screw.'
        ],
        notes: [{kind: 'tip', title: 'Set screw not drawn', text: 'The CAD has no set screw. LDO\'s guide names an M3x3 set screw for this gear, which should come with thread locker already on it.'}],
        extras: [{name: 'M3x3 set screw', qty: 1, kind: 'bolt'}]
      },
      {
        id: 'ext-join', ...BOTTOM_PLATE, title: 'Motor plate onto the main body',
        bench: [body], view: {az: 60, el: 15},
        movers: carried(move(motorPlate, [0, 0, 45])),
        text: ['Set the motor plate onto the main body, the gear in the round opening of the body.', 'Line up the screw holes in the two corners of the plate with those of the body.'],
        notes: [{kind: 'tip', title: 'Held by later screws', text: 'No screw joins these two parts alone. The pivot screw of the guidler holds them together, and in the final assembly the two motor screws do.'}]
      },
      {
        id: 'ext-motor-screws', ...BOTTOM_PLATE, title: 'Motor screws',
        bench: housing, view: FROM_BELOW,
        movers: auto(motorScrews, 0, 0.15),
        text: [
          'Hold the two parts together and turn them over.',
          'Put an M3x25 BHCS into each of the two 6 mm holes in the underside of the main body, so that its thread comes out through the motor plate.',
          'Leave both screws loose. They will hold the motor in the final assembly, and the bottom plate keeps them in until then.'
        ],
        notes: [{kind: 'warn', title: 'Before the bottom plate', text: 'The heads of these screws are 5.7 mm wide and sit inside the main body. The holes the bottom plate has under them are 3.6 mm wide: once the plate is on, the screws cannot go in. LDO\'s guide 1 has no such step. The first extruder gets its motor screws in the final assembly.'}]
      },
      {
        id: 'ext-shaft-bearing', ...BOTTOM_PLATE, guideSteps: [1, 2], title: 'Bearing on the shaft',
        bench: housing, view: FROM_BELOW,
        movers: move(shaftBearing, [0, 0, -30]),
        text: ['Slide the MR148ZZ bearing onto the end of the shaft until it meets the gear.'],
        notes: [
          {kind: 'tip', title: 'Later than in LDO\'s guide', text: 'LDO\'s guide puts this bearing on before the motor plate goes onto the main body. That works here too: the bearing fits through the opening of the body. The exploded views of Extruder V2 on the Positron wiki draw it between the body and the bottom plate.', link: V2},
          {kind: 'tip', title: 'Named MF148ZZ in the CAD', text: 'The CAD gives this bearing the name of the flanged one. It is drawn without a flange, as an MR148ZZ.'}
        ]
      },
      {
        id: 'ext-bottom', ...BOTTOM_PLATE, title: 'Bottom plate',
        bench: housing, view: FROM_BELOW,
        movers: move(bottomPlate, [0, 0, -40]),
        text: ['Put the bottom plate on the underside of the main body, the side with the raised ring first.', 'The ring goes into the round opening of the body, and the bearing into the ring.'],
        notes: [{kind: 'check', title: 'Flat on the body', text: 'If the plate does not lie flat, take it off and press the bearing into its ring first. The Positron wiki gives this advice for the first extruder.', link: FIRST_EXTRUDER}]
      },
      {
        id: 'ext-bottom-screws', ...BOTTOM_PLATE, title: 'Bottom plate screws',
        bench: housing, view: FROM_BELOW,
        movers: auto(bottomScrews),
        text: ['Fasten the bottom plate with two M3x8 BHCS, into the inserts of the main body.'],
        notes: [
          {kind: 'tip', title: 'Holes that stay open', text: 'Of the other three screw holes, two lead to the heads of the motor screws and stay open for the hex key. The third is for the pivot screw of the guidler.'},
          {kind: 'tip', title: 'Differs from LDO\'s guide', text: 'LDO\'s guide fastens the bottom plate of the first extruder with three M2.5x18 BHCS.'}
        ]
      },
      {
        id: 'ext-idler', ...GUIDLER, title: 'Idler gear and bushing',
        bench: [guidler], view: {az: 35, el: 25},
        movers: [...move(bushing, [0, 0, 25], 0), ...move(idlerGear, [0, 30, 0], 1)],
        text: ['Fit the bushing inside the idler gear.', 'Set the idler gear into the window of the guidler, from the face with the insert, its wide teeth toward the side with the raised boss.']
      },
      {
        id: 'ext-idler-pin', ...GUIDLER, title: '4x16 shaft',
        bench: [guidler], view: {az: 65, el: -30},
        movers: move(idlerShaft, [0, 0, -30]),
        text: ['Push the 4x16 shaft into the guidler and through the bushing, from the side without the boss, until its end is level with the guidler.'],
        notes: [
          {kind: 'tip', title: 'Smooth end first', text: 'The Positron wiki says of this shaft that one end is knurled and holds by a press fit, and that the smooth end goes in first. The CAD draws it smooth.', link: FIRST_EXTRUDER},
          {kind: 'check', title: 'Level', text: 'The guidler has to slide in between the two plates. In the CAD it has 0.2 mm of room on this side.'}
        ]
      },
      {
        id: 'ext-filament-path', ...FILAMENT_PATH, title: 'Filament path',
        bench: housing, view: {az: 90, el: 5}, focus: [primaryGear],
        movers: [],
        text: [
          'Push a piece of filament into the main body, through the seat of the bowden coupler.',
          'Look in from the open back: the filament has to meet the groove of the primary gear in its middle.',
          'If it does not, loosen the set screw, slide the gear along the shaft and tighten the screw again.'
        ],
        notes: [{kind: 'tip', title: 'One hole in the body', text: 'The main body of Extruder V2 has a filament hole on the side of the coupler only. On the other side the filament runs through the guidler. In the CAD the hole and the groove are level when the gear touches the bearing of the motor plate.'}],
        extras: [{name: 'Piece of filament', qty: 1, kind: 'misc'}]
      },
      {
        id: 'ext-guidler-in', ...GUIDLER_ON, title: 'Guidler',
        bench: housing, view: FROM_BEHIND,
        movers: carried(move(guidler, [0, 40, 0])),
        text: [
          'Hold the guidler at the open back of the main body, its boss toward the motor plate and its round end toward the block that goes against the Z column.',
          'Turn it open by about 30 degrees: the end with the insert swings away from the body.',
          'Slide it in between the two plates.',
          'Swing it shut until the two gears mesh.'
        ],
        notes: [{kind: 'tip', title: 'Why at an angle', text: 'The boss runs in a curved groove under the motor plate, which is open at the back edge. In the CAD the guidler slides in freely when it is turned open by 25 to 45 degrees. Held straight, its boss catches the wall of the groove. The page cannot turn parts, so it shows the guidler straight.'}]
      },
      {
        id: 'ext-pivot', ...GUIDLER_ON, title: 'Pivot screw',
        bench: extruder, view: {az: 35, el: -35},
        movers: auto([pivotScrew]),
        text: ['Push an M3x25 BHCS through the bottom plate and the round end of the guidler.', 'Screw it into the insert of the motor plate.'],
        notes: [
          {kind: 'check', title: 'The guidler swings', text: 'The guidler has to turn on this screw. In the CAD the screw clamps the two plates onto the main body, and the guidler has 0.3 mm of play between them.'},
          {kind: 'tip', title: 'Differs from LDO\'s guide', text: 'In the first extruder this screw comes from the motor plate and goes straight into the printed part, and an M2.5x18 BHCS goes in beside it. Extruder V2 has one screw here. The CAD names it M3x24 BHCS. The parts list in the Positron repository has an M3x25 BHCS.', link: V2_FILES}
        ]
      },
      {
        id: 'ext-bowden', ...COUPLER, title: 'Bowden coupler',
        bench: extruder, view: {az: -30, el: 25},
        movers: move(coupler, along([0.99, -0.14, 0], 40)),
        text: ['Strip the bowden coupler of any rubber part.', 'Press it into the hole in the side of the main body until its flange meets the body.']
      },
      {
        id: 'ext-tension', ...TENSION, title: 'Thumbscrew, spring and washer',
        bench: extruder, view: {az: -50, el: 20},
        movers: [...move(washer, [0, -30, 0]), ...move(spring, [0, -45, 0]), ...move(thumbscrew, [0, -75, 0])],
        text: ['Slide the 1x5.9x11.3 spring and then the washer onto the thumbscrew.', 'Put the thumbscrew through the front of the main body and screw it into the insert of the guidler.'],
        notes: [
          {kind: 'tip', title: 'M3x35 in its place', text: 'With the main body made for it, an M3x35 SHCS or BHCS takes the place of the thumbscrew. The spring and the washer go on it in the same order.', link: V2_FILES},
          {kind: 'tip', title: 'How far', text: 'In the CAD the end of the thumbscrew is level with the back of the guidler. Neither the parts list nor the wiki page of Extruder V2 says how tight the spring has to be.'}
        ]
      },
      {
        id: 'ext-switch', ...ENDSTOP, title: 'Endstop',
        bench: extruder, view: ENDSTOP_SIDE,
        movers: move(endstop, [-30, 0, 0]),
        text: ['Hold the endstop against the front of the block on the motor plate, its pins toward the place of the motor.', 'The free end of its lever points toward the bottom plate.']
      },
      {
        id: 'ext-switch-screws', ...ENDSTOP, title: 'Endstop screws',
        bench: extruder, view: ENDSTOP_SIDE,
        movers: auto(endstopScrews),
        text: ['Fasten the endstop with two M2x10 self-tapping screws, from the front into the block.']
      },
      {
        id: 'ext-switch-wires', ...ENDSTOP, title: 'Endstop wires',
        bench: extruder, view: {az: -90, el: 70}, focus: [endstop],
        movers: [],
        text: ['Bend the wires of the endstop to the back, with care: they are soldered on straight.', 'Lead them along the block, through the gap beside the place where the motor will sit.'],
        notes: [{kind: 'tip', title: 'Wires not drawn', text: 'The CAD has no wires. It leaves a gap of 3.5 mm between the block and the planetary gearbox cover.'}]
      },
      {
        id: 'ext-complete', ...COMPLETE, title: 'Extruder',
        bench: extruder, view: {az: -50, el: 25}, focus: extruder,
        movers: [],
        text: ['Extruder V2 is assembled, with the two motor screws loose inside.', 'The planetary gears, their cover and the motor go on in the final assembly.'],
        notes: [{kind: 'tip', title: 'Why the motor waits', text: 'The upper of the two M4 screws that hold the extruder on the Z column goes in across the place of the motor. With the gearbox cover on, 7 mm are left in front of its head. One of the loose motor screws also stands in line with that head, 39 mm away: a hex key has room there, a long screwdriver does not.'}]
      }
    ];
  }
};
