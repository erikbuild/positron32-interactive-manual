// ABOUTME: Chapter 01, Extruder (LDO guide 1): the bowden extruder, built on the bench from four printed parts.
// ABOUTME: The CAD draws Extruder V2, so its screws and inserts differ from the first extruder the guide builds.

module.exports = {
  chapter: 'Extruder',
  steps: ({pick, add, each, center, meshVolume, auto, move, assemblies}) => {
    const cad = (path, n) => pick(new RegExp('Extruder BETA v1\\.1:1/Extruder:1/' + path), n);
    const bottomUp = (a, b) => center(a)[2] - center(b)[2];
    const leftToRight = (a, b) => center(a)[0] - center(b)[0];
    const V2 = 'https://wiki.positron3d.com/en/Printers/Positron/Hardware/Extruder-V2';

    // Three pieces are worked on alone before they come together: the main body, the motor plate
    // with the shaft, and the guidler with the idler gear. Each is a root of the sub-assembly.
    const body = add('ext-main-body', 'Extruder main body', cad('Extruder Printed:1/Extruder Main Body \\[3DP\\]', 1), 'primary');
    const motorPlate = add('ext-motor-plate', 'Extruder motor plate', cad('Extruder Printed:1/Z_ENDSTOP_Extruder Motor Plate \\[3DP\\]', 1), 'accent');
    const guidler = add('ext-guidler', 'Extruder guidler', cad('Extruder Printed:1/Extruder Guidler \\[3DP\\]', 1), 'accent');
    const bottomPlate = add('ext-bottom-plate', 'Extruder bottom plate', cad('Extruder Printed:1/Extruder Bottom Plate \\[3DP\\]', 1), 'accent', {parent: body});
    const extruder = assemblies.extruder = [body, motorPlate, guidler];
    const housing = [body, motorPlate];

    // The CAD names the four inserts alike. From the bottom up: two in the underside of the main
    // body, one in the side of the guidler, one in the underside of the motor plate.
    const inserts = cad('Extruder Hardware:1/Screws:1/Heatset \\(2\\):1/M3 Threaded Insert', 4).sort(bottomUp);
    const INSERT = 'M3x4x5 heat set insert';
    const bodyInserts = each('ext-insert-body', INSERT, inserts.slice(0, 2).sort(leftToRight), 'insert', {parent: body});
    const guidlerInsert = add('ext-insert-guidler', INSERT, inserts[2], 'insert', {parent: guidler});
    const motorPlateInsert = add('ext-insert-motor-plate', INSERT, inserts[3], 'insert', {parent: motorPlate});

    // The shaft runs in two bearings the CAD both names MF148ZZ. The one in the motor plate has
    // the flange. The one on the end of the shaft has none: it is the guide's MR148ZZ.
    const flangedBearing = add('ext-bearing-mf148', 'MF148ZZ bearing', cad('Extruder Gear:1/Bearings:1/MF148ZZ:1', 4), 'bearing', {parent: motorPlate});
    const shaft = add('ext-shaft', 'Extruder shaft', cad('Extruder Gear:1/Spider Shaft', 1), 'motion', {parent: flangedBearing});
    const primaryGear = add('ext-primary-gear', 'Primary gear', cad('Extruder Gear:1/MotorGear', 1), 'motion', {parent: shaft});
    const shaftBearing = add('ext-bearing-mr148', 'MR148ZZ bearing', cad('Extruder Gear:1/Bearings:1/MF148ZZ \\(1\\):1', 4), 'bearing', {parent: shaft});

    const bottomScrews = each('ext-bottom-screw', 'M3x8 BHCS', cad('Extruder Hardware:1/Screws:1/M3x8 BHCS', 2).sort(leftToRight), 'bolt', {parent: bottomPlate});

    const idlerGear = add('ext-idler-gear', 'Idler gear', cad('Extruder Gear:1/FlyGear', 1), 'motion', {parent: guidler});
    const bushing = add('ext-bushing', 'Bushing', cad('Extruder Gear:1/POM', 1), 'bearing', {parent: idlerGear});
    const idlerShaft = add('ext-idler-shaft', '4x16 shaft', cad('Extruder Gear:1/Shaft 4x16', 1), 'motion', {parent: guidler});
    const pivotScrew = add('ext-pivot-screw', 'M3x24 BHCS', cad('Extruder Hardware:1/Screws:1/M3x24 BHCS', 1), 'bolt', {parent: guidler});

    const coupler = add('ext-coupler', 'Bowden coupler', cad('Extruder Hardware:1/ECAS:1/', 2), 'misc', {parent: body});
    const washer = add('ext-washer', 'Washer', cad('Extruder Hardware:1/Spring Assembly:1/Nylon Washer', 1), 'washer', {parent: body});
    const spring = add('ext-spring', '1x5.9x11.3 spring', cad('Extruder Hardware:1/Spring Assembly:1/BMG Spring', 1), 'spring', {parent: body});
    // The thumbscrew is two solids, a threaded rod and a knob. A fastener's axis is read from its
    // first solid: the rod, the smaller of the two.
    const thumbscrew = add('ext-thumbscrew', 'M3 thumbscrew', cad('Extruder Hardware:1/Spring Assembly:1/M3 Thumb Screw', 2).sort((a, b) => meshVolume(a) - meshVolume(b)), 'bolt', {parent: body});

    const endstop = add('ext-endstop', 'Endstop', cad('Extruder Hardware:1/Endstop:1/', 4), 'electronics', {parent: motorPlate});
    const endstopScrews = each('ext-endstop-screw', 'M2x10 self-tapping screw', cad('Extruder Hardware:1/Screws:1/M2x10 Self-tapping Screw', 2).sort(bottomUp), 'bolt', {parent: endstop});

    // The motor, the planetary gears with their cover and the two M3x25 BHCS under the motor belong
    // to LDO guide 9. The two M4x10 BHCS and M4 nuts that hold the extruder on the Z column belong
    // to guide 2. Those chapters draw them.

    const FROM_BELOW = {az: -65, el: -35};
    const PLATE_FROM_ABOVE = {az: -60, el: 35};
    const PLATE_FROM_BELOW = {az: -60, el: -15};
    const GUIDLER_FROM_BEHIND = {az: 65, el: 30};
    const ENDSTOP_SIDE = {az: -115, el: 30};

    return [
      {
        id: 'ext-prep-guidler', section: 'Preparation for the Printed Part', title: 'Insert in the guidler', guideSection: 1, guideSteps: [2],
        bench: [guidler], view: GUIDLER_FROM_BEHIND,
        movers: auto([guidlerInsert]),
        text: ['Press an M3x4x5 heat set insert into the hole in the side of the extruder guidler.'],
        notes: [
          {kind: 'tip', title: 'The CAD draws Extruder V2', text: 'LDO\'s guide builds the first extruder of the kit. The CAD shown here has the later Extruder V2: the same gears, shafts and bearings in other printed parts, with M3 screws and M3 inserts where the guide has M2.5 ones. Each step says where the two differ.', link: V2},
          {kind: 'tip', title: 'Insert size', text: 'LDO\'s guide names an M3x6x5 heat set insert for the guidler. The CAD draws the four inserts of the extruder alike, 5 mm across and 4 mm long.'}
        ]
      },
      {
        id: 'ext-prep-body', section: 'Preparation for the Printed Part', title: 'Inserts in the main body', guideSection: 1, guideSteps: [2],
        bench: [body], view: FROM_BELOW,
        movers: auto(bodyInserts),
        text: ['Press two M3x4x5 heat set inserts into the underside of the extruder main body.'],
        notes: [{kind: 'tip', title: 'Differs from the guide', text: 'LDO\'s guide presses three M2.5x3x4 heat set inserts into the main body. The CAD has two M3 inserts, in the face the bottom plate covers.'}]
      },
      {
        id: 'ext-prep-plate', section: 'Preparation for the Printed Part', title: 'Insert in the motor plate', guideSection: 1, guideSteps: [2],
        bench: [motorPlate], view: {az: 115, el: -40},
        movers: auto([motorPlateInsert]),
        text: ['Press an M3x4x5 heat set insert into the underside of the extruder motor plate.'],
        notes: [{kind: 'tip', title: 'Not in LDO\'s guide', text: 'The motor plate of the guide takes no insert. In the CAD this insert holds the screw the guidler pivots on.'}]
      },
      {
        id: 'ext-plate-bearing', section: 'Install the Shaft and Primary Gear', title: 'Flanged bearing', guideSection: 2, guideSteps: [1],
        bench: [motorPlate], view: PLATE_FROM_ABOVE,
        movers: move(flangedBearing, [0, 0, 30]),
        text: ['Drop the MF148ZZ bearing into the bore of the motor plate from the motor side, until its flange rests on the plate.']
      },
      {
        id: 'ext-plate-shaft', section: 'Install the Shaft and Primary Gear', title: 'Shaft', guideSection: 2, guideSteps: [1],
        bench: [motorPlate], view: PLATE_FROM_ABOVE,
        movers: move(shaft, [0, 0, 50]),
        text: ['Push the shaft through the bearing from the same side.']
      },
      {
        id: 'ext-gear', section: 'Install the Shaft and Primary Gear', title: 'Primary gear', guideSection: 2, guideSteps: [1],
        bench: [motorPlate], view: PLATE_FROM_BELOW,
        movers: move(primaryGear, [0, 0, -40]),
        text: ['Slide the primary gear onto the shaft from the other side of the plate, its wide teeth toward the plate.', 'Fasten it with an M3x3 set screw on the flat of the shaft.'],
        notes: [{kind: 'tip', title: 'Set screw not drawn', text: 'The CAD has no set screw. LDO\'s guide fastens the gear with an M3x3 set screw, which should come with thread locker already on it.'}],
        extras: [{name: 'M3x3 set screw', qty: 1, kind: 'bolt'}]
      },
      {
        id: 'ext-shaft-bearing', section: 'Install the Shaft and Primary Gear', title: 'Bearing on the shaft', guideSection: 2, guideSteps: [1],
        bench: [motorPlate], view: PLATE_FROM_BELOW,
        movers: move(shaftBearing, [0, 0, -30]),
        text: ['Slide the MR148ZZ bearing onto the end of the shaft until it meets the gear.'],
        notes: [
          {kind: 'check', title: 'Flush', text: 'Once seated, the bearing is level with the end of the shaft.'},
          {kind: 'tip', title: 'Named MF148ZZ in the CAD', text: 'The CAD gives this bearing the name of the flanged one. It is drawn without a flange, as the MR148ZZ of the guide.'}
        ]
      },
      {
        id: 'ext-join', section: 'Install the Bottom Plate', title: 'Motor plate onto the main body', guideSection: 2, guideSteps: [2],
        bench: [body], view: {az: 60, el: 15},
        movers: move(motorPlate, [0, 0, 45]).map(m => ({...m, again: true})),
        text: ['Set the motor plate onto the main body. The gear and the bearing on the shaft go into the opening of the main body.'],
        notes: [{kind: 'tip', title: 'Held by later screws', text: 'In the CAD no screw joins these two parts alone. The pivot screw of the guidler holds the motor plate, and in the final assembly the two motor screws do.'}]
      },
      {
        id: 'ext-bottom', section: 'Install the Bottom Plate', title: 'Bottom plate', guideSection: 2, guideSteps: [2],
        bench: housing, view: FROM_BELOW,
        movers: move(bottomPlate, [0, 0, -40]),
        text: ['Cover the underside of the main body with the bottom plate. The bearing on the shaft sits in its pocket.'],
        notes: [{kind: 'tip', title: 'Motor screws in the CAD', text: 'In the CAD the heads of the two M3x25 BHCS that later hold the motor sit inside the main body, behind this plate. The holes of the plate in line with them are 3.6 mm wide, too narrow for a screw head to pass. LDO\'s guide fits its motor screws in the final assembly.'}]
      },
      {
        id: 'ext-bottom-screws', section: 'Install the Bottom Plate', title: 'Bottom plate screws', guideSection: 2, guideSteps: [2],
        bench: housing, view: FROM_BELOW,
        movers: auto(bottomScrews),
        text: ['Fasten the bottom plate with two M3x8 BHCS, into the inserts of the main body.'],
        notes: [{kind: 'tip', title: 'Differs from the guide', text: 'LDO\'s guide fastens the bottom plate with three M2.5x18 BHCS that cut their own thread in the printed part, and asks for the screwdriver of the kit for every M2.5 screw. The CAD has two M3x8 BHCS in heat set inserts.'}]
      },
      {
        id: 'ext-idler', section: 'Prepare the Extruder Guidler', title: 'Idler gear and bushing', guideSection: 2, guideSteps: [3],
        bench: [guidler], view: {az: 35, el: 25},
        movers: [...move(bushing, [0, 0, 25], 0), ...move(idlerGear, [0, 30, 0], 1)],
        text: ['Fit the bushing inside the idler gear.', 'Set the idler gear into the fork of the guidler.']
      },
      {
        id: 'ext-idler-pin', section: 'Prepare the Extruder Guidler', title: '4x16 shaft', guideSection: 2, guideSteps: [3],
        bench: [guidler], view: {az: 65, el: -30},
        movers: move(idlerShaft, [0, 0, -30]),
        text: ['Push the 4x16 shaft into the guidler, through the bushing of the idler gear.']
      },
      {
        id: 'ext-filament-path', section: 'Check the Filament Path', title: 'Filament path', guideSection: 2, guideSteps: [4],
        bench: housing, view: {az: 90, el: 5}, focus: [primaryGear],
        movers: [],
        text: ['Push a piece of filament through the extruder.', 'Check that the holes of the main body line up with the groove of the primary gear.'],
        extras: [{name: 'Piece of filament', qty: 1, kind: 'misc'}]
      },
      {
        id: 'ext-guidler-in', section: 'Install the Extruder Guidler', title: 'Guidler', guideSection: 2, guideSteps: [5],
        bench: housing, view: GUIDLER_FROM_BEHIND,
        movers: move(guidler, [0, 40, 0]).map(m => ({...m, again: true})),
        text: ['Slide the guidler into the open side of the main body, its idler gear toward the primary gear.'],
        notes: [{kind: 'tip', title: 'A close fit in the CAD', text: 'A boss on top of the guidler runs in a groove under the motor plate that curves about the pivot. The straight path drawn here cuts the wall of that groove by about a millimetre.'}]
      },
      {
        id: 'ext-pivot', section: 'Install the Extruder Guidler', title: 'Pivot screw', guideSection: 2, guideSteps: [5],
        bench: extruder, view: {az: 115, el: -30},
        movers: auto([pivotScrew]),
        text: ['Push the M3x24 BHCS up through the bottom plate and the guidler.', 'Screw it into the insert of the motor plate.'],
        notes: [{kind: 'tip', title: 'Differs from the guide', text: 'LDO\'s guide puts an M3x25 BHCS in from the motor plate side, straight into the printed part, and adds an M2.5x18 BHCS through the motor plate. The CAD has one screw here, named M3x24 BHCS, from the bottom plate side into the insert of the motor plate. The parts list of the Extruder V2 gives an M3x25 BHCS for it.'}]
      },
      {
        id: 'ext-bowden', section: 'Install the Bowden Coupler', title: 'Bowden coupler', guideSection: 2, guideSteps: [6],
        bench: extruder, view: {az: -30, el: 25},
        movers: move(coupler, [40, 0, 0]),
        text: ['Strip the bowden coupler of any rubber part.', 'Press it into the main body until its flange is level with the body.']
      },
      {
        id: 'ext-tension', section: 'Install the Thumbscrew', title: 'Thumbscrew, spring and washer', guideSection: 2, guideSteps: [7],
        bench: extruder, view: {az: -50, el: 20},
        movers: [...move(washer, [0, -30, 0]), ...move(spring, [0, -45, 0]), ...move(thumbscrew, [0, -75, 0])],
        text: ['Slide the 1x5.9x11.3 spring and then the washer from the fastener kit onto the thumbscrew.', 'Put the thumbscrew through the main body and screw it into the insert of the guidler.'],
        notes: [{kind: 'tip', title: 'Thumbscrew in the CAD', text: 'LDO\'s guide names an M3x30 thumbscrew. The CAD draws a thumbscrew with a thread 36.5 mm long, in a main body shaped like the Extruder V2 body for an M3x35 screw.', link: V2}]
      },
      {
        id: 'ext-switch', section: 'Install the Endstop', title: 'Endstop', guideSection: 2, guideSteps: [8],
        bench: extruder, view: ENDSTOP_SIDE,
        movers: move(endstop, [0, -30, 0]),
        text: ['Hold the endstop against the block of the motor plate.']
      },
      {
        id: 'ext-switch-screws', section: 'Install the Endstop', title: 'Endstop screws', guideSection: 2, guideSteps: [8],
        bench: extruder, view: ENDSTOP_SIDE,
        movers: auto(endstopScrews),
        text: ['Fasten the endstop with two M2x10 self-tapping screws.']
      },
      {
        id: 'ext-switch-wires', section: 'Install the Endstop', title: 'Endstop wires', guideSection: 2, guideSteps: [8],
        bench: extruder, view: {az: -90, el: 70}, focus: [endstop],
        movers: [],
        text: ['Lead the wires of the endstop through the gap beside the place where the motor will sit.', 'Bend them with care: they are soldered on straight.']
      },
      {
        id: 'ext-complete', section: 'Assembly Complete', title: 'Extruder', guideSection: 2, guideSteps: [9],
        bench: extruder, view: {az: -50, el: 25}, focus: extruder,
        movers: [],
        text: ['The extruder is assembled.', 'The planetary gears, their cover and the motor go on in the final assembly.']
      }
    ];
  }
};
