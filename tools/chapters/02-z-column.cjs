// ABOUTME: Chapter 02, Z Column (LDO guide 2): the 1030 extrusion with the linear rail, the bed carriage block,
// ABOUTME: the Z belt idlers and their latch, and the extruder. Built on the bench, carried on by the final assembly.

module.exports = {
  chapter: 'Z Column',
  steps: ({I, pick, pickIn, exactly, center, inside, leftToRight, frontToBack, bottomUp, add, each, hostOf, solidOf, auto, move, carried, slideIn, guideStepIn, assemblies}) => {
    const col = pickIn('Z-Axis Assembly:1/');
    const bed = pickIn('Bed Assembly:1/');
    const latch = (name, n) => col('Steve Idler Latch v32 v1:1/' + name, n);
    const holder = (name, n) => col('Lip Spool Holder:1/' + name, n);
    const REPOSITORY = 'https://github.com/Positron3D/Positron/';
    const TENSION_ARM = REPOSITORY + 'blob/75ac17a/Printed%20Parts%20%26%20CAD%20Models/Current%20Release%20Printed%20Parts/Bed/New%20Z%20Tension%20Arm.md';
    const LIP_SPOOL_HOLDER = REPOSITORY + 'tree/75ac17a/Printer%20Mods/Spool%20Holders/Lip%20Spool%20Holder';
    const EXPERIMENTAL_PARTS = REPOSITORY + 'tree/75ac17a/Printed%20Parts%20%26%20CAD%20Models/Experimental%20Release%20Printed%20Parts/Z%20Column';

    // The column: the extrusion stands upright, the rail on its front face. Its slots take the nuts.
    const extrusionSolid = col('Z Axis Extrusion \\[COTS\\+CNC\\]:1/1030 extruded aluminum', 1)[0];
    const extrusion = add('zcol-extrusion', '1030 extrusion', extrusionSolid, 'extrusion');
    const leftOfColumn = i => center(i)[0] < center(extrusionSolid)[0];
    const tnuts = each('zcol-tnut', 'M3 roll-in nut', col('M3 Roll-in T-Nut', 7).sort(bottomUp), 'tnut', {parent: extrusion});
    const rail = add('zcol-rail', 'Linear rail', col('Linear Rail MGW9C:1/', 10), 'rail', {parent: extrusion});
    const railScrews = each('zcol-rail-screw', 'M3x8 SHCS', col('M3x8 SHCS', 7).sort(bottomUp), 'bolt', {parent: rail});

    // The left Z joint plate carries two idlers, the Z sliding idler block one. The CAD names their
    // screws and nylock nuts alike: the highest of each is the one on the sliding block.
    const plateSolid = col('Z Joint Left Plate \\[CNC\\]', 1)[0];
    const plate = add('zcol-left-plate', 'Left Z joint plate', plateSolid, 'plate');
    const sliderSolid = col('Z Top Idler Block \\[CNC\\]', 1)[0];
    const slider = add('zcol-slider', 'Z sliding idler block', sliderSolid, 'plate');
    const dowel = add('zcol-dowel', 'M3x5 dowel pin', exactly(col('M3\\*5 Threaded Dowel', 2).filter(d => inside(center(d), plateSolid)), 1, 'dowel pin in the left plate'), 'misc', {parent: plate});
    const idlerScrewSolids = col('M3x18 FHCS', 3).sort(bottomUp);
    const nylockSolids = col('M3 Nylock', 3).sort(bottomUp);
    // An idler is three solids, a wheel and two bearings: the ones on the axis of a screw.
    const idlerSolids = col('GT2 6mm Idler Pulley[^/]*:1/', 9);
    const idlerOn = screw => exactly(idlerSolids.filter(i => Math.hypot(center(i)[1] - center(screw)[1], center(i)[2] - center(screw)[2]) < 2), 3, 'solids of the idler on a screw');
    const plateScrews = each('zcol-plate-screw', 'M3x18 FHCS', idlerScrewSolids.slice(0, 2), 'bolt', {parent: plate});
    const plateNuts = each('zcol-plate-nut', 'M3 hex nut', col('M3 Nut', 2).sort(bottomUp), 'nut', {parent: plate});
    const plateIdlers = idlerScrewSolids.slice(0, 2).map((screw, k) => add(`zcol-plate-idler-${k + 1}`, '6mm idler', idlerOn(screw), 'motion', {parent: plate}));
    const plateNylocks = each('zcol-plate-nylock', 'M3 nylock nut', nylockSolids.slice(0, 2), 'nut', {parent: plate});
    const sliderScrew = add('zcol-slider-screw', 'M3x18 FHCS', idlerScrewSolids[2], 'bolt', {parent: slider});
    const sliderIdler = add('zcol-slider-idler', '6mm idler', idlerOn(idlerScrewSolids[2]), 'motion', {parent: slider});
    const sliderNylock = add('zcol-slider-nylock', 'M3 nylock nut', nylockSolids[2], 'nut', {parent: slider});

    // The Z idler latch. The CAD files it as "Steve Idler Latch": the tension arm is its body without a
    // name, 顶杆堵头 is the plug, 6MM钢珠 the ball and 0.7x5x10MM 弹簧 the short spring.
    const arm = add('zcol-arm', 'Z tension arm', latch('=>', 1), 'primary');
    const ball = add('zcol-ball', '6mm bearing ball', latch('6MM钢珠', 1), 'bearing', {parent: arm});
    const armSpring = add('zcol-arm-spring', '0.7x5x10mm spring', latch('0\\.7x5x10MM 弹簧', 1), 'spring', {parent: arm});
    const plug = add('zcol-plug', 'Z tension plug', latch('顶杆堵头', 1), 'accent', {parent: arm});
    const pivot = add('zcol-pivot', 'Z tension pivot', latch('Pivot', 1), 'accent', {parent: extrusion});
    const armWasher = add('zcol-arm-washer', 'M3x10x1 washer', latch('M3x10x0\\.5 Washer', 1), 'washer', {parent: arm});
    const armScrew = add('zcol-arm-screw', 'M3x12 wafer head screw', latch('M3x12 SHCS', 1), 'bolt', {parent: arm});
    const stopSolid = latch('Z_Tension_Stop', 1)[0];
    const stop = add('zcol-stop', 'Z tension stop', stopSolid, 'accent', {parent: extrusion});
    const sliderSpring = add('zcol-slider-spring', '0.7x5x50mm spring', col('0\\.7\\*5\\*50 Spring', 1), 'spring', {parent: extrusion});

    // M4 hardware in the slot on the left side of the extrusion: three nuts and screws at the height of
    // the left joint plate, one of each at the tension stop. The two of each on the right side hold the
    // right joint plate, which the final assembly installs.
    const leftNuts = exactly(col('M4 Nut', 6).filter(leftOfColumn), 4, 'M4 nuts on the left side');
    const leftScrews = exactly(col('M4x10 BHCS', 6).filter(leftOfColumn), 4, 'M4x10 BHCS on the left side');
    const atHeightOf = (list, host, n, what) => exactly(list.filter(i => center(i)[2] > I[host].bbox[0][2] && center(i)[2] < I[host].bbox[1][2]), n, what).sort(bottomUp);
    const stopNut = add('zcol-stop-nut', 'M4 hex nut', atHeightOf(leftNuts, stopSolid, 1, 'M4 nut of the tension stop'), 'nut', {parent: extrusion});
    const stopScrew = add('zcol-stop-screw', 'M4x10 BHCS', atHeightOf(leftScrews, stopSolid, 1, 'M4x10 BHCS of the tension stop'), 'bolt', {parent: stop});
    const jointNuts = each('zcol-joint-nut', 'M4 hex nut', atHeightOf(leftNuts, plateSolid, 3, 'M4 nuts of the left plate'), 'nut', {parent: extrusion});
    const jointScrews = each('zcol-joint-screw', 'M4x10 BHCS', atHeightOf(leftScrews, plateSolid, 3, 'M4x10 BHCS of the left plate'), 'bolt', {parent: plate});

    // The bed carriage block with its board, and the Z belt retainer block beside it.
    const carriage = add('zcol-carriage', 'Bed carriage block', bed('Z Carriage Block \\[CNC\\]', 1), 'plate');
    const board = add('zcol-board', 'Bed breakout PCB', bed('Z Carriage PCB V1\\.4:1/', 6), 'electronics', {parent: carriage});
    const boardScrews = each('zcol-board-screw', 'M2.5x6 FHCS', bed('M2\\.5x6 SHCS', 2).sort(bottomUp), 'bolt', {parent: board});
    const spacer = add('zcol-spacer', 'Z PCB spacer', bed('z_pcb_spacer', 1), 'primary', {parent: board});
    const carriageScrews = each('zcol-carriage-screw', 'M3x12 SHCS', bed('M3x12 SHCS', 4).sort((a, b) => Math.round(center(a)[0] - center(b)[0]) || bottomUp(a, b)), 'bolt', {parent: carriage});
    const retainer = add('zcol-retainer', 'Z belt retainer block', bed('z_belt_retainer_alternative:1/=>', 1), 'primary');
    const retainerScrews = each('zcol-retainer-screw', 'M3x10 SHCS', bed('z_belt_retainer_alternative:1/M3x10 SHCS', 2).sort(bottomUp), 'bolt', {parent: retainer});
    const retainerBolts = each('zcol-retainer-bolt', 'M2.5x14 BHCS', bed('M2\\.5x14 BHCS', 2).sort(bottomUp), 'bolt', {parent: retainer});

    // The top of the column. The CAD has no Z top stopper. It has the Lip Spool Holder of the Positron
    // repository's printer mods, whose keystone part caps the extrusion in the stopper's place and holds
    // the stopper's insert. Its lip part takes the bearing. The two parts are joined on the bench by three
    // screws and come onto the column together. No guide has these steps. They are worked out from the CAD.
    const [capSolid, cradleSolid] = holder('=>', 2).sort(frontToBack);
    const cap = add('zcol-cap', 'Lip spool holder keystone', capSolid, 'primary');
    const insertSolid = col('M3x4x5 Heat Set Insert Brass', 1)[0];
    const insert = add('zcol-insert', 'M3x4x5 heat set insert', insertSolid, 'insert', {parent: hostOf(insertSolid, [[cap, capSolid]])});
    const capScrew = add('zcol-cap-screw', 'M3x16 SHCS', col('M3x16 SHCS', 1), 'bolt', {parent: cap});
    const cradle = add('zcol-cradle', 'Lip spool holder lip', cradleSolid, 'primary');
    const spoolHolder = [cap, cradle];
    const holderBearing = add('zcol-holder-bearing', '608 bearing', holder('5972K501_Ball Bearing', 13), 'bearing', {parent: cradle});
    // A screw of the holder is two solids, a head and a shank. The shank comes first: it gives the axis.
    const holderScrewSolids = holder('M3x10 FHCS', 6).sort((a, b) => I[b].bbox[1][1] - I[b].bbox[0][1] - (I[a].bbox[1][1] - I[a].bbox[0][1]));
    const shanks = holderScrewSolids.slice(0, 3).sort(leftToRight);
    const headOf = shank => exactly(holderScrewSolids.slice(3).filter(i => Math.hypot(center(i)[0] - center(shank)[0], center(i)[2] - center(shank)[2]) < 1), 1, 'head of a screw of the lip spool holder')[0];
    const holderScrews = shanks.map((shank, k) => add(`zcol-holder-screw-${k + 1}`, 'M3x10 FHCS', [shank, headOf(shank)], 'bolt', {parent: cap}));
    // No guide has the shim that lies between the carriage of the rail and the bed carriage block. It is
    // an optional part, for a printer whose Z endstop does not touch the side of the carriage.
    const shim = add('zcol-shim', 'Z endstop shim', col('z_endstop_shim', 1), 'accent', {parent: rail});

    // The extruder of chapter 01 goes onto the right side of the column, with the two M4 screws and nuts
    // the CAD files with the extruder. Each screw passes through one printed part of the extruder.
    const extruder = assemblies.extruder;
    const extruderNuts = each('zcol-extruder-nut', 'M4 hex nut', pick(/Extruder BETA v1\.1:1\/.*M4 Nut/, 2).sort(bottomUp), 'nut', {parent: extrusion});
    const extruderHosts = ['ext-main-body', 'ext-motor-plate'].map(id => [id, solidOf(id)]);
    const extruderScrews = each('zcol-extruder-screw', 'M4x10 BHCS', pick(/Extruder BETA v1\.1:1\/.*M4x10 BHCS/, 2).sort(bottomUp), 'bolt', i => ({parent: hostOf(i, extruderHosts)}));

    // The roots of the column in the order they come together. Each list is the bench of the steps
    // that follow the arrival of its last part.
    const withCarriage = [extrusion, carriage];
    const withRetainer = [...withCarriage, retainer];
    const withArm = [...withRetainer, arm];
    const withSlider = [...withArm, slider];
    const withCap = [...withSlider, ...spoolHolder];
    const withPlate = [...withCap, plate];
    const column = [...withPlate, ...extruder];
    assemblies.zColumn = column;

    const FROM_FRONT_RIGHT = {az: -55, el: 15};
    const FROM_FRONT_LEFT = {az: -125, el: 15};
    const FROM_LEFT = {az: -160, el: 12};
    const FROM_BEHIND = {az: 115, el: 25};
    const guide = guideStepIn(2);
    const JOINT_PLATE = guide('Assembling the Left Z Joint Plate', 1);
    const IDLER_LATCH = guide('Assembling the Z Idler Latch', 2);
    const SLIDING_BLOCK = guide('Prepare the Z Sliding Idler Block', 3);
    const CARRIAGE_BLOCK = guide('Prepare the Bed Carriage Block', 4);
    const RAIL = guide('Install the Linear Rail onto the Extrusion', 6);
    const CARRIAGE = guide('Install the Bed Carriage Block', 7);
    const RETAINER = guide('Install the Z Belt Retainer Block', 8);
    const IDLER_BLOCK = guide('Install the Z Sliding Idler Block', 9);
    const STOPPER = guide('Install the Z Top Stopper', 10);
    const JOINT = guide('Install the Left Z Joint Plate', 11);
    const EXTRUDER = guide('Install the Extruder', 13);
    const COMPLETE = guide('Assembly Complete', 14);

    return [
      {
        id: 'zcol-prep-insert', section: 'Preparation for the Printed Part', title: 'Heat set insert', guideSection: 1, guideSteps: [2],
        bench: [cap], view: {az: 120, el: 30},
        movers: move(insert, [0, 14, 0]),
        text: [
          'Press an M3x4x5 heat set insert into the back of the keystone part of the Lip Spool Holder, the printed part that caps the Z column.',
          'Press it in until it sits below the surface.'
        ],
        notes: [
          {kind: 'tip', title: 'Lip Spool Holder in place of the stopper', text: 'LDO\'s guide presses this insert into the Z top stopper. In the V3.2.2 the Lip Spool Holder of the Positron repository takes the stopper\'s place. It carries spools that have an inner lip. The steps that put it together and onto the column are worked out from the CAD and from the files in the repository, and are in no guide: the guide steps named under them are those of the Z top stopper.', link: LIP_SPOOL_HOLDER},
          {kind: 'check', title: 'Below the surface', text: 'A bearing will turn in front of this hole, so the insert must not stand out. In the CAD it ends 3.4 mm below the back face of the part.'}
        ]
      },
      {
        id: 'zcol-plate-screws', ...JOINT_PLATE, title: 'Idler screws',
        bench: [plate, dowel], view: {az: -40, el: 15},
        movers: auto(plateScrews, 0, 0.15),
        text: ['The left Z joint plate has two countersunk holes. Push an M3x18 FHCS through each.'],
        notes: [{kind: 'tip', title: 'Dowel pin', text: 'The left Z joint plate comes with a small M3x5 dowel pin already in it.'}]
      },
      {
        id: 'zcol-plate-idlers', ...JOINT_PLATE, title: 'Nuts and idlers',
        bench: [plate, dowel], view: {az: -140, el: 15},
        movers: [...move(plateNuts, [-25, 0, 0], 0, 0.15), ...move(plateIdlers, [-40, 0, 0], 1, 0.15)],
        text: [
          'On the other side of the plate, put an M3 hex nut on each screw.',
          'Tighten the nuts against the plate until both screws sit rigid.',
          'Slide a 6mm idler onto each screw.'
        ]
      },
      {
        id: 'zcol-plate-nylocks', ...JOINT_PLATE, title: 'Nylock nuts',
        bench: [plate, dowel], view: {az: -140, el: 15},
        movers: move(plateNylocks, [-25, 0, 0], 0, 0.15),
        text: ['Close the end of each screw with an M3 nylock nut.'],
        notes: [{kind: 'check', title: 'Idlers spin freely', text: 'Stop tightening the nylock nuts before they clamp the idlers: both idlers must turn freely.'}]
      },
      {
        id: 'zcol-latch-ball', ...IDLER_LATCH, title: 'Bearing ball',
        bench: [arm], view: FROM_LEFT,
        movers: move(ball, [0, 0, -14]),
        text: ['Drop a 6mm bearing ball into the opening in the side of the Z tension arm.', 'Let it roll to the end of the bore, where it stands a little proud of the arm.'],
        notes: [
          {kind: 'tip', title: 'Shown along the bore', text: 'The ball goes in through the opening in the side and then along the bore. The page shows the second part of the way.'},
          {kind: 'tip', title: 'Named after Steve Builds in the CAD', text: 'The CAD files the latch as "Steve Idler Latch". Its arm, pivot and stop are the tension arm, pivot and stop of the Positron repository\'s current release.', link: TENSION_ARM}
        ]
      },
      {
        id: 'zcol-latch-spring', ...IDLER_LATCH, title: 'Spring',
        bench: [arm], view: FROM_LEFT,
        movers: move(armSpring, [0, 0, -6.5]),
        text: ['Push a 0.7x5x10mm spring into the bore, behind the ball.'],
        notes: [{kind: 'tip', title: 'Shown along the bore', text: 'The spring is longer than the opening in the side of the arm. The page shows it on the last part of its way, from the opening into the bore.'}]
      },
      {
        id: 'zcol-latch-plug', ...IDLER_LATCH, title: 'Plug',
        bench: [arm], view: FROM_LEFT,
        movers: move(plug, [-20, 0, 0]),
        text: ['Close the opening with the Z tension plug. Friction holds it.'],
        notes: [
          {kind: 'check', title: 'Test the ball', text: 'Press on the ball at the end of the arm: it gives way, and springs back when let go.'},
          {kind: 'tip', title: 'Glue', text: 'A drop of super glue can secure the plug. Keep it away from the spring and the ball.'},
          {kind: 'tip', title: 'Ball plunger version', text: 'Kits with a 5 mm ball plunger use the tension arm printed for it: the ball plunger is pressed into the end of that arm, and ball, spring and plug are left out. The CAD draws the arm with the plug.'}
        ]
      },
      {
        id: 'zcol-slider-idler', ...SLIDING_BLOCK, title: 'Screw and idler',
        bench: [slider], view: {az: -70, el: 25},
        movers: [...auto([sliderScrew]), ...move(sliderIdler, [-40, 0, 0], 1)],
        text: ['Push an M3x18 FHCS through the hole in the ear of the Z sliding idler block.', 'Slide a 6mm idler onto the screw.']
      },
      {
        id: 'zcol-slider-nylock', ...SLIDING_BLOCK, title: 'Nylock nut',
        bench: [slider], view: {az: -120, el: 20},
        movers: move(sliderNylock, [-25, 0, 0]),
        text: ['Close the end of the screw with an M3 nylock nut.'],
        notes: [{kind: 'check', title: 'Idler spins freely', text: 'Here too the nylock nut must not clamp the idler.'}]
      },
      {
        id: 'zcol-board', ...CARRIAGE_BLOCK, title: 'Bed breakout PCB',
        bench: [carriage], view: FROM_BEHIND,
        movers: move(board, [0, 45, 0]),
        text: [
          'Lay the bed carriage block into the printed edge connector alignment tool.',
          'Set the bed breakout PCB into the pocket of the block, its edge connector through the opening of the block and into the tool.'
        ],
        notes: [{kind: 'tip', title: 'Tool not drawn', text: 'The CAD has no edge connector alignment tool. LDO\'s guide shows it as an open box the block lies in while the board is fastened.'}],
        extras: [{name: 'Edge connector alignment tool', qty: 1, kind: 'primary'}]
      },
      {
        id: 'zcol-board-screws', ...CARRIAGE_BLOCK, title: 'PCB screws',
        bench: [carriage], view: FROM_BEHIND,
        movers: auto(boardScrews, 0, 0.15),
        text: ['Fasten the board to the block with two M2.5x6 FHCS.'],
        notes: [
          {kind: 'tip', title: 'M2.5 screws', text: 'LDO\'s guide asks for the screwdriver that comes with the kit for every M2.5 screw.'},
          {kind: 'tip', title: 'Named SHCS in the CAD', text: 'The CAD names these screws M2.5x6 SHCS. It draws them with a countersunk head, as the M2.5x6 FHCS of the guide.'}
        ]
      },
      {
        id: 'zcol-spacer', ...CARRIAGE_BLOCK, title: 'PCB spacer',
        bench: [carriage], view: FROM_BEHIND,
        movers: move(spacer, [0, 30, 0]),
        text: ['Lay the Z PCB spacer on the back of the board.'],
        notes: [{kind: 'tip', title: 'Tape', text: 'A strip of tape holds the spacer on the board until the block is on the rail.'}]
      },
      {
        id: 'zcol-tnuts', ...guide('Load T-nuts', 5), title: 'Roll-in nuts',
        bench: [extrusion], view: FROM_FRONT_RIGHT,
        movers: slideIn(tnuts, extrusionSolid, 'top'),
        text: ['Slide seven M3 roll-in nuts into the slot in the wide face of the 1030 extrusion.']
      },
      {
        id: 'zcol-rail', ...RAIL, title: 'Linear rail',
        bench: [extrusion], view: FROM_FRONT_RIGHT,
        movers: move(rail, [0, -60, 0]),
        text: ['Lay the linear rail on the extrusion, over the slot with the nuts.', 'Move the nuts under the holes of the rail.'],
        notes: [{kind: 'check', title: 'Grease', text: 'Kits from batch 2 on come with greased rails. To check, wipe the rail with a clean cloth: grease shows as an oily feel and a shiny film on the rail. A dry rail that leaves the cloth clean has to be greased before it goes on.'}]
      },
      {
        id: 'zcol-rail-screws', ...RAIL, title: 'Rail screws',
        bench: [extrusion], view: FROM_FRONT_RIGHT,
        movers: auto(railScrews, 0, 0.1),
        text: [
          'Set the two printed Z rail alignment jigs over the rail and the extrusion.',
          'Put an M3x8 SHCS into every hole of the rail but the first and the last. Do not tighten them yet.'
        ],
        notes: [
          {kind: 'tip', title: 'Jigs not drawn', text: 'The CAD has no Z rail alignment jigs. LDO\'s guide shows one near each end of the rail.'},
          {kind: 'tip', title: 'Carriage over a hole', text: 'In the CAD the carriage of the rail stands over the middle one of the seven holes, so the page moves that screw through the carriage. LDO\'s guide shows the carriage between two holes.'}
        ],
        extras: [{name: 'Z rail alignment jig', qty: 2, kind: 'primary'}]
      },
      {
        id: 'zcol-rail-tighten', ...RAIL, title: 'Tighten the rail',
        bench: [extrusion], view: FROM_FRONT_RIGHT, focus: [rail, ...railScrews],
        movers: [],
        text: [
          'Push the M6x23 thumb screw from the back through the first, large hole at the bottom end of the extrusion and the rail: it lines the two up.',
          'Tighten the seven screws, starting in the middle and working toward both ends.'
        ],
        notes: [{kind: 'tip', title: 'Thumb screw', text: 'The page draws the M6x23 thumb screw in the final assembly, where it holds the Z column on the printer.'}]
      },
      {
        id: 'zcol-shim', ...CARRIAGE, title: 'Z endstop shim (optional)',
        bench: [extrusion], view: FROM_FRONT_RIGHT,
        movers: move(shim, [0, -40, 0]),
        text: [
          'The Z endstop shim is optional. It is for a printer whose Z endstop does not touch the side of the carriage of the linear rail.',
          'If you fit it, set it on the carriage of the rail, its flange along the right side of the carriage. The bed carriage block goes on over it.'
        ],
        notes: [
          {kind: 'tip', title: 'How to tell', text: 'The Z endstop sits on the extruder, which goes onto the column at the end of this chapter. Only then can you see whether it touches the carriage. The four M3x12 SHCS of the bed carriage block pass through the shim, so fitting it later means taking the block off the carriage again.'},
          {
            kind: 'tip', title: 'Not in LDO\'s guide',
            text: 'LDO\'s guide does not have this thin printed plate. The CAD draws it, with its flange in line with the lever of the endstop on the extruder, and the page draws it from here on. The Positron repository holds a Z endstop shim among its experimental printed parts, without a description.',
            link: EXPERIMENTAL_PARTS
          }
        ]
      },
      {
        id: 'zcol-carriage', ...CARRIAGE, title: 'Bed carriage block',
        bench: [extrusion], view: FROM_FRONT_RIGHT,
        movers: carried(move(carriage, [0, -70, 0])),
        text: ['Seat the bed carriage block on the carriage of the linear rail, the spacer toward the carriage.']
      },
      {
        id: 'zcol-carriage-screws', ...CARRIAGE, title: 'Carriage block screws',
        bench: withCarriage, view: FROM_FRONT_RIGHT,
        movers: auto(carriageScrews, 0, 0.1),
        text: ['Fasten the block to the carriage of the rail with four M3x12 SHCS.']
      },
      {
        id: 'zcol-retainer-screws', ...RETAINER, title: 'Screws in the retainer block',
        bench: [retainer], view: {az: -50, el: 20},
        movers: auto(retainerScrews, 0, 0.15),
        text: ['Drive two M3x10 SHCS into the two larger holes of the Z belt retainer block, the ones that do not go through. They cut their own thread in the printed part.'],
        notes: [{kind: 'tip', title: 'Named in three ways', text: 'LDO\'s parts list calls this part the Z belt tensioner block, and the CAD z_belt_retainer_alternative. It is the Z belt retainer of the Positron repository\'s current release.'}]
      },
      {
        id: 'zcol-retainer', ...RETAINER, title: 'Z belt retainer block',
        bench: withCarriage, view: FROM_FRONT_LEFT,
        movers: carried(move(retainer, [-50, 0, 0])),
        text: ['Hold the Z belt retainer block against the bed carriage block, on its left, so that its two through holes meet the holes in the side of the carriage block.']
      },
      {
        id: 'zcol-retainer-bolts', ...RETAINER, title: 'Retainer block screws',
        bench: withRetainer, view: FROM_FRONT_LEFT,
        movers: auto(retainerBolts, 0, 0.15),
        text: ['Fasten the retainer block with two M2.5x14 BHCS.']
      },
      {
        id: 'zcol-stop-nut', ...IDLER_BLOCK, title: 'Nut for the tension stop',
        bench: withRetainer, view: FROM_LEFT,
        movers: slideIn([stopNut], extrusionSolid, 'top'),
        text: ['Slide an M4 hex nut into the slot on the left side of the extrusion, to about 88 mm from its top end.']
      },
      {
        id: 'zcol-pivot', ...IDLER_BLOCK, title: 'Tension pivot',
        bench: withRetainer, view: FROM_LEFT,
        movers: move(pivot, [0, 0, 100]),
        text: ['Slide the Z tension pivot into the same slot, above the nut.']
      },
      {
        id: 'zcol-latch', ...IDLER_BLOCK, title: 'Tension arm',
        bench: withRetainer, view: FROM_LEFT,
        movers: carried(move(arm, [-40, 0, 0])),
        text: ['Set the Z tension arm onto the pivot, its ball toward the top end of the extrusion.']
      },
      {
        id: 'zcol-latch-screw', ...IDLER_BLOCK, title: 'Washer and screw',
        bench: withArm, view: FROM_LEFT,
        movers: [...move(armWasher, [-15, 0, 0]), ...auto([armScrew], 0, 0, 0.15)],
        text: ['Put an M3x10x1 washer on an M3x12 wafer head screw.', 'Screw it into the pivot, so that the washer holds the arm on the pivot.'],
        notes: [{kind: 'tip', title: 'Names in the CAD', text: 'The CAD names the washer M3x10x0.5 and draws it 0.8 mm thick. It names the screw M3x12 SHCS and draws it with a flat head 6.1 mm across.'}]
      },
      {
        id: 'zcol-stop', ...IDLER_BLOCK, title: 'Tension stop',
        bench: withArm, view: FROM_LEFT,
        movers: move(stop, [-30, 0, 0]),
        text: ['Hold the Z tension stop on the slot, below the arm, its hole over the M4 hex nut.']
      },
      {
        id: 'zcol-stop-screw', ...IDLER_BLOCK, title: 'Tension stop screw',
        bench: withArm, view: FROM_LEFT,
        movers: auto([stopScrew]),
        text: ['Fasten the stop with an M4x10 BHCS.']
      },
      {
        id: 'zcol-slider', ...IDLER_BLOCK, title: 'Spring and sliding idler block',
        bench: withArm, view: FROM_LEFT,
        movers: [...move(sliderSpring, [0, 0, 85]), ...carried(move(slider, [0, 0, 100], 1))],
        text: ['Drop the 0.7x5x50mm spring into the slot from the top end of the extrusion.', 'Slide the Z sliding idler block into the slot after it, its idler on the left.'],
        notes: [{kind: 'tip', title: 'Spring at full length', text: 'The CAD draws the spring at its full length of 50 mm, so that it reaches into the pivot. On the printer it is pressed together between the pivot and the block.'}]
      },
      {
        id: 'zcol-holder-bearing', ...STOPPER, title: '608 bearing',
        bench: [cradle], view: {az: -50, el: 30},
        movers: move(holderBearing, [0, -30, 0]),
        text: ['Lay the lip part of the Lip Spool Holder on its flat back.', 'Slide a 608 bearing onto the hub in the middle of the part.'],
        notes: [
          {kind: 'tip', title: 'Not in the kit', text: 'The 608 bearing does not come with the kit. It is 22 mm across and 7 mm wide, with an 8 mm bore.', link: LIP_SPOOL_HOLDER},
          {kind: 'warn', title: 'Before the two parts are joined', text: 'The hub runs through the bearing from one printed part to the other. Once the parts are joined, the bearing cannot go in.'}
        ]
      },
      {
        id: 'zcol-holder-join', ...STOPPER, title: 'Keystone part',
        bench: [cradle], view: {az: -30, el: 25},
        movers: carried(move(cap, [0, -45, 0])),
        text: ['Set the keystone part on the lip part, its back to the bearing.', 'Line up its three countersunk holes with the three holes of the lip part.'],
        notes: [{kind: 'check', title: 'Insert first', text: 'The heat set insert has to be in the keystone part by now. The bearing and the lip part cover its hole.'}]
      },
      {
        id: 'zcol-holder-screws', ...STOPPER, title: 'Flat head screws',
        bench: spoolHolder, view: {az: -60, el: -10},
        movers: auto(holderScrews, 0, 0.15),
        text: ['Fasten the two parts with three M3x10 FHCS, through the countersunk holes of the keystone part into the lip part.'],
        notes: [
          {kind: 'warn', title: 'Before the holder goes on the column', text: 'On the column the heads of these screws lie behind the extrusion, where no tool reaches them. They have to sit down in their countersinks: in the CAD 0.25 mm are left between the heads and the extrusion.'},
          {kind: 'check', title: 'Bearing turns freely', text: 'The outer ring of the bearing has to turn when the screws are tight. In the CAD it touches neither printed part, with 0.5 mm of room to the keystone part and 0.9 mm to the lip part.'},
          {kind: 'tip', title: 'Straight into the printed part', text: 'The lip part takes neither inserts nor nuts, so the screws hold in the print itself. In the CAD its holes are 3 mm wide, as wide as the screws, and closed at the end. The CAD has M3x10 screws. The README of the holder allows 6 to 10 mm, and longer ones would meet the end of the holes.', link: LIP_SPOOL_HOLDER}
        ]
      },
      {
        id: 'zcol-cap', ...STOPPER, title: 'Lip spool holder',
        bench: withSlider, view: {az: 145, el: 25},
        movers: carried(move(spoolHolder, [0, 0, 45], 0, 0)),
        text: [
          'Hold the holder over the top end of the extrusion, its bearing to the back.',
          'Lower it until the keystone part rests on the end of the extrusion, its plate behind the extrusion and its front edge over the end of the rail.',
          'If the sliding idler block stands out of the slot, the holder presses it down against the spring on its way.'
        ],
        notes: [{kind: 'tip', title: 'Against the spring', text: 'By the CAD, the spring at its full length of 50 mm holds the sliding idler block 5 mm out of the slot, where the holder has to sit. The page draws the block at its final height from the start.'}]
      },
      {
        id: 'zcol-cap-screw', ...STOPPER, title: 'Holder screw',
        bench: withCap, view: {az: -120, el: 30},
        movers: auto([capScrew]),
        text: ['Fasten the holder with an M3x16 SHCS through the last hole of the rail, into the heat set insert.'],
        notes: [{kind: 'tip', title: 'Longer than in the guide', text: 'LDO\'s guide fastens the Z top stopper with an M3x12 SHCS. The CAD has an M3x16 SHCS here. It ends 0.4 mm in front of the bearing: a longer screw would touch it.'}]
      },
      {
        id: 'zcol-joint-nuts', ...JOINT, title: 'Nuts for the joint plate',
        bench: withCap, view: FROM_LEFT,
        movers: slideIn(jointNuts, extrusionSolid, 'bottom'),
        text: ['Slide three M4 hex nuts into the slot on the left side of the extrusion, from its bottom end.']
      },
      {
        id: 'zcol-joint-plate', ...JOINT, title: 'Left Z joint plate',
        bench: withCap, view: FROM_LEFT,
        movers: carried(move(plate, [-60, 0, 0])),
        text: ['Hold the left Z joint plate against the left side of the extrusion, its idlers outward, and line up its three holes with the nuts.']
      },
      {
        id: 'zcol-joint-screws', ...JOINT, title: 'Joint plate screws',
        bench: withPlate, view: FROM_LEFT,
        movers: auto(jointScrews, 0, 0.15),
        text: ['Fasten the plate with three M4x10 BHCS.']
      },
      {
        id: 'zcol-extruder-nuts', ...guide('Insert the Bed Cable Guide', 12), title: 'Cable guide and nuts',
        bench: withPlate, view: {az: -20, el: 12},
        movers: slideIn(extruderNuts, extrusionSolid, 'bottom'),
        text: ['Slide the bed cable guide, a printed part, into the slot on the right side of the extrusion.', 'Slide two M4 hex nuts into the same slot after it.'],
        notes: [{kind: 'tip', title: 'Cable guide not drawn', text: 'The CAD has no bed cable guide. LDO\'s guide shows it high up in the slot on the right side, above the place of the extruder.'}],
        extras: [{name: 'Bed cable guide', qty: 1, kind: 'accent'}]
      },
      {
        id: 'zcol-extruder', ...EXTRUDER, title: 'Extruder',
        bench: column, view: {az: -45, el: 15},
        movers: carried(move(extruder, [70, 0, 0])),
        text: ['Hold the extruder against the right side of the extrusion, over the two nuts.', 'Set the underside of its main body 30 mm above the bottom end of the extrusion.']
      },
      {
        id: 'zcol-extruder-screws', ...EXTRUDER, title: 'Extruder screws',
        bench: column, view: {az: -45, el: 15},
        movers: auto(extruderScrews, 0, 0.15),
        text: ['Fasten it with two M4x10 BHCS, into the two nuts in the slot.'],
        notes: [
          {kind: 'tip', title: 'Room for the tool', text: 'One of the loose motor screws of the extruder stands in line with the upper screw, 39 mm from its head. A hex key has room there, a long screwdriver does not.'},
          {kind: 'check', title: 'Z endstop', text: 'Slide the bed carriage block along the rail to the extruder. The Z endstop has to touch the side of the carriage of the rail. If it does not, the optional Z endstop shim is for this: see the step "Z endstop shim (optional)" earlier in this chapter.'}
        ]
      },
      {
        id: 'zcol-complete', ...COMPLETE, title: 'Z column',
        bench: column, view: {az: -60, el: 15}, focus: column,
        movers: [],
        text: ['The Z column is assembled.', 'The motor of the extruder goes on in the final assembly.']
      }
    ];
  }
};
