// ABOUTME: Chapter 09, Final Assembly (LDO guide 9): the Z column, the X rail, the toolhead and the glass bed go onto
// ABOUTME: the printer, with the extruder motor, the idlers of the X and Y axes and what is left of the toolhead.

module.exports = {
  chapter: 'Final Assembly',
  steps: ({pick, add, each, leaveOut, center, inside, meshVolume, part, auto, move, assemblies, I}) => {
    const solids = (path, n) => pick(new RegExp(path), n);
    const exactly = (list, n, what) => { if (list.length !== n) throw Error(`${what}: expected ${n}, found ${list.length}`); return list; };
    // Hardware is numbered by its place. Places are compared to a tenth of a millimetre.
    const tenths = (i, k) => Math.round(center(i)[k] * 10);
    const leftToRight = (a, b) => tenths(a, 0) - tenths(b, 0) || tenths(a, 1) - tenths(b, 1) || tenths(a, 2) - tenths(b, 2);
    const frontToBack = (a, b) => tenths(a, 1) - tenths(b, 1) || tenths(a, 0) - tenths(b, 0) || tenths(a, 2) - tenths(b, 2);
    const bottomUp = (a, b) => tenths(a, 2) - tenths(b, 2) || leftToRight(a, b);
    // Solid `i` stands in the footprint of solid `host`: seen from above, its centre lies inside the host's box.
    const over = (host, i) => [0, 1].every(k => center(i)[k] > I[host].bbox[0][k] && center(i)[k] < I[host].bbox[1][k]);
    const solidOf = id => part(id).inst[0];
    // A part built on the bench moves a second time when it is carried onto the printer.
    const carried = movers => movers.map(m => ({...m, again: true}));
    // The printer's centre line runs from front to back through the middle of the base plate. Left is seen from the front.
    const centreLine = center(solidOf('base-plate'))[0];
    const sideOf = i => center(i)[0] < centreLine ? 'left' : 'right';

    // ---- Guide step 1, "Install the Z Column" ----
    const Z_AXIS = 'Z-Axis Assembly:1/';
    const extrusionSolid = solidOf('zcol-extrusion');
    const columnThumbScrew = add('final-z-thumb-screw', 'M6x23 thumb screw', solids(Z_AXIS + 'M6x23 Thumb Screw \\[CNC\\]:1/', 1), 'bolt', {parent: 'zcol-extrusion'});

    // ---- Guide step 2, "Install Right Z Joint Plate" ----
    // The CAD files the hardware of both joint plates together. What is right of the middle of the
    // extrusion belongs to the right plate: two M4 nuts in the slot and two M4x10 BHCS.
    const [rightPlateSolid] = solids(Z_AXIS + 'Z Joint Right Plate \\[CNC\\]', 1);
    const rightOfColumn = i => center(i)[0] > center(extrusionSolid)[0];
    const jointNuts = each('final-joint-nut', 'M4 hex nut', exactly(solids(Z_AXIS + 'M4 Nut', 6).filter(rightOfColumn), 2, 'M4 nuts right of the extrusion').sort(bottomUp), 'nut', {parent: 'zcol-extrusion'});
    const rightPlate = add('final-joint-plate', 'Right Z joint plate', rightPlateSolid, 'plate', {parent: 'zcol-extrusion'});
    const jointDowel = add('final-joint-dowel', 'M3x5 dowel pin', exactly(solids(Z_AXIS + 'M3\\*5 Threaded Dowel', 2).filter(d => inside(center(d), rightPlateSolid)), 1, 'dowel pin in the right plate'), 'misc', {parent: rightPlate});
    const jointScrews = each('final-joint-screw', 'M4x10 BHCS', exactly(solids(Z_AXIS + 'M4x10 BHCS', 6).filter(rightOfColumn), 2, 'M4x10 BHCS right of the extrusion').sort(bottomUp), 'bolt', {parent: rightPlate});

    // ---- Guide step 3, "Install the Motor to the Extruder" ----
    // The CAD draws each planetary gear as two solids of one name: the gear, and the MR85ZZ bearing in it,
    // which is by far the smaller.
    const EXTRUDER = 'Extruder BETA v1\\.1:1/';
    const planetSolids = solids(EXTRUDER + '.*Planetary_Gear:', 6);
    const isGear = i => meshVolume(i) > 200;
    const planetBearings = each('final-planet-bearing', 'MR85ZZ bearing', exactly(planetSolids.filter(i => !isGear(i)), 3, 'bearings of the planetary gears').sort(leftToRight), 'bearing', {parent: 'ext-shaft'});
    const planetGears = each('final-planet-gear', 'Planetary gear', exactly(planetSolids.filter(isGear), 3, 'planetary gears').sort(leftToRight), 'motion', {parent: 'ext-shaft'});
    const gearboxCover = add('final-gearbox-cover', 'Planetary gearbox cover', solids(EXTRUDER + '.*Planetary_Gearbox_Cover', 1), 'motion', {parent: 'ext-motor-plate'});
    const extruderMotor = add('final-extruder-motor', 'Extruder motor', solids(EXTRUDER + '.*LDO-36STH20-1004AHG', 2), 'motor', {parent: 'ext-motor-plate'});
    const motorScrews = each('final-extruder-motor-screw', 'M3x25 BHCS', solids(EXTRUDER + '.*M3x25 BHCS', 2).sort(leftToRight), 'bolt', {parent: extruderMotor});

    // ---- Guide step 4, "Install the Ziptie Holder" ----
    // The CAD names the guide's ziptie holder "Ziptie Anchor".
    const BASE = 'Base Unit Assembly:1/';
    const ziptieHolder = add('final-ziptie-holder', 'Ziptie holder', solids(BASE + 'Ziptie Anchor', 1), 'misc', {parent: 'base-plate'});
    const ziptieHolderScrew = add('final-ziptie-holder-screw', 'M3x6 BHCS', solids(BASE + 'Base Plate:1/M3x6 BHCS', 1), 'bolt', {parent: ziptieHolder});

    // ---- Guide step 6, "Install the Idlers to the Carriage Block" ----
    // Two stacks stand on the carriage of the Y rail. From the bottom up, each is a washer, an idler,
    // two washers and an idler, on one screw.
    const XY_AXIS = 'Motion Assembly:1/XY Axis Assembly:1/';
    const IDLER_NOTE = 'The idler wheel and the 603ZZ bearing in it: one item in LDO\'s guide.';
    // An idler is a wheel and the bearing in it. Of several on one axis, the wheels and the bearings pair up by height.
    const idlersOf = (PATH, n) => {
      const wheels = solids(PATH + 'Idler 9\\*17\\*5mm', n).sort(bottomUp), bearings = solids(PATH + '603-ZZ', n).sort(bottomUp);
      return wheels.map((wheel, k) => [wheel, bearings[k]]);
    };
    const onItsSide = (capital, solid, what) => { if (sideOf(solid) !== capital.toLowerCase()) throw Error(`the ${what} the CAD names ${capital} is not on the ${capital.toLowerCase()}`); };
    const stacks = ['Left', 'Right'].map(capital => {
      const STACK = `${XY_AXIS}Bearing Stack - ${capital}:1/`, side = capital.toLowerCase();
      const [lower, upper] = idlersOf(STACK, 2);
      onItsSide(capital, lower[0], 'bearing stack');
      const washers = each(`final-stack-washer-${side}`, '3x5x0.5 washer', solids(STACK + 'Washer 5\\*3\\*0\\.5', 3).sort(bottomUp), 'washer', {parent: 'base-y-rail'});
      const idlers = [lower, upper].map((pair, k) => add(`final-stack-idler-${side}-${k + 1}`, '3mm idler', pair, 'motion', {parent: 'base-y-rail', note: IDLER_NOTE}));
      return {
        // The order in which the pieces go onto the carriage.
        bottomUp: [washers[0], idlers[0], washers[1], washers[2], idlers[1]],
        screw: add(`final-stack-screw-${side}`, 'M3x16 wafer head screw', solids(STACK + 'M3 Wafer Head', 1), 'bolt', {parent: 'base-y-rail'})
      };
    });

    // ---- Guide step 7, "Prepare X Axis Linear Rail" ----
    // The X rail and its carriage: one part. An idler hangs under either end of the rail, on a screw that
    // comes up through the rail into a hex standoff in the counterbore of the rail's last hole.
    const xRail = add('final-x-rail', 'X linear rail', solids(XY_AXIS + 'MGN9C-227:1/', 6), 'rail', {note: 'The X rail with its carriage. The CAD names it MGN9C-227.'});
    const railEnds = ['Left', 'Right'].map(capital => {
      const END = `${XY_AXIS}Toolhead Idler - ${capital}:1/`, side = capital.toLowerCase();
      const [pair] = idlersOf(END, 1);
      onItsSide(capital, pair[0], 'toolhead idler');
      return {
        washer: add(`final-x-idler-washer-${side}`, '3x5x0.5 washer', solids(END + 'Washer 5\\*3\\*0\\.5', 1), 'washer', {parent: xRail}),
        idler: add(`final-x-idler-${side}`, '3mm idler', pair, 'motion', {parent: xRail, note: IDLER_NOTE}),
        screw: add(`final-x-idler-screw-${side}`, 'M3x12 wafer head screw', solids(END + 'M3x12 SHCS', 1), 'bolt', {parent: xRail}),
        standoff: add(`final-x-idler-standoff-${side}`, 'M3x6 hex female standoff', solids(END + 'M3x4\\.7x6 Standoff', 1), 'standoff', {parent: xRail})
      };
    });
    const ofEnds = key => railEnds.map(e => e[key]);

    // ---- Guide step 8, "Install X Linear Rail" ----
    // Two standoffs stand on the carriage of the Y rail, in front of the bearing stacks. Of the six M3x8 SHCS
    // the CAD files with the XY axis, the two over these standoffs hold the X rail. Chapter 08 has the other four.
    const xStandoffSolids = solids(XY_AXIS + 'M3x4\\.7x12 Standoff, Steel', 2).sort(leftToRight);
    const xStandoffs = each('final-x-rail-standoff', 'H4.75xM3x12+4 standoff', xStandoffSolids, 'standoff', {parent: 'base-y-rail'});
    const xRailScrews = each('final-x-rail-screw', 'M3x8 SHCS', exactly(solids(XY_AXIS + 'M3x8 SHCS', 6).filter(s => xStandoffSolids.some(h => over(h, s))), 2, 'M3x8 SHCS over the standoffs of the X rail').sort(leftToRight), 'bolt', {parent: xRail});

    // ---- Guide step 9, "Route the Belt" ----
    // Five M3x6 FHCS are filed with the toolhead. The one at the M3 insert of the belt retainer block clamps
    // the belts there, on a washer. The other four hold the base plate on the carriage of the X rail.
    const T = re => new RegExp('Toolhead Assembly:1/' + re);
    const m3Screws = pick(T('M3x6 FHCS'), 5);
    const [beltScrewSolid] = exactly(m3Screws.filter(s => inside(center(s), solidOf('th-belt-insert'), 1)), 1, 'M3x6 FHCS at the M3 insert of the belt retainer block');
    const beltWasher = add('final-belt-washer', 'M3x10x1 washer', pick(T('M3x10x0\\.5 Washer'), 1), 'washer', {parent: 'th-block'});
    const beltScrew = add('final-belt-screw', 'M3x6 FHCS', beltScrewSolid, 'bolt', {parent: 'th-block'});

    // ---- Guide section 1, "Preparation for the Printed Parts", and guide step 11, "Install the Fan into the Enclosure" ----
    // The CAD draws the part fan enclosure as a housing without a name and a duct, as the Positron repository
    // has it: a housing and a duct to print. Under the duct's name it holds a second, far smaller solid:
    // a sheet 0.4 mm thin that closes the inlet of the duct.
    const FAN_HOUSING = 'olli3D_Fan Housing_REV A[^/]*/';
    const [enclosureSolid] = pick(T(FAN_HOUSING + '=>'), 1);
    const enclosure = add('final-fan-enclosure', 'Part fan enclosure', enclosureSolid, 'primary');
    const [inletSheet, ductSolid] = pick(T(FAN_HOUSING + 'olli3D Part Cooling Fan Nozzle'), 2).sort((a, b) => meshVolume(a) - meshVolume(b));
    leaveOut(inletSheet, 'a sheet 0.4 mm thin across the inlet of the part fan enclosure\'s duct, a solid of its own under the duct\'s name: it closes the way of the air, as a support printed with the part does, and LDO\'s picture of the printed enclosure shows the inlet open');
    const duct = add('final-fan-duct', 'Part fan enclosure duct', ductSolid, 'accent', {parent: enclosure});
    // Three of the toolhead's seven M2.5 inserts are this chapter's: two in the right side of the housing,
    // one in the top of the bowden guide.
    const [bowdenGuideSolid] = pick(T('Bowden Guide \\[3DP\\]'), 1);
    const bowdenGuide = add('final-bowden-guide', 'Bowden guide', bowdenGuideSolid, 'accent');
    const smallInserts = pick(T('Heatset Insert, Brass, M2\\.5x4x3'), 7);
    const enclosureInserts = each('final-fan-enclosure-insert', 'M2.5x4x3 heat set insert', exactly(smallInserts.filter(i => inside(center(i), enclosureSolid)), 2, 'M2.5 inserts in the part fan enclosure').sort(frontToBack), 'insert', {parent: enclosure});
    const bowdenGuideInsert = add('final-bowden-guide-insert', 'M2.5x4x3 heat set insert', exactly(smallInserts.filter(i => inside(center(i), bowdenGuideSolid)), 1, 'M2.5 insert in the bowden guide'), 'insert', {parent: bowdenGuide});
    const partFan = add('final-part-fan', '5015 fan', pick(T('5015 Blower Fan[^/]*/'), 2), 'fan', {parent: enclosure});

    // ---- Guide step 12, "Install the Toolhead" ----
    const xCarriageSolids = solids(XY_AXIS + 'MGN9C-227:1/MGN9C', 5);
    const toolheadScrews = each('final-toolhead-screw', 'M3x6 FHCS', exactly(m3Screws.filter(s => s !== beltScrewSolid && xCarriageSolids.some(c => over(c, s))), 4, 'M3x6 FHCS over the carriage of the X rail').sort(leftToRight), 'bolt', {parent: 'th-plate'});
    // The CAD names the guide's toolhead cover plate "Toolhead Top Plate".
    const coverPlate = add('final-cover-plate', 'Toolhead cover plate', pick(T('Toolhead Top Plate'), 1), 'plate', {parent: enclosure});
    const coverPlateScrews = each('final-cover-plate-screw', 'M2.5x20 FHCS', pick(T('M2\\.5x20 FHCS'), 3).sort(leftToRight), 'bolt', {parent: coverPlate});
    // Of the nine M2.5x6 FHCS, the five above the middle of the heatsink go through the cover plate:
    // four into the heatsink, one into the insert of the bowden guide.
    const heatsinkSolid = pick(T('Hotend Assembly[^/]*/Hotend Heatsink'), 1)[0];
    const upperScrews = exactly(pick(T('M2\\.5x6 FHCS'), 9).filter(s => center(s)[2] > center(heatsinkSolid)[2]), 5, 'M2.5x6 FHCS in the toolhead cover plate');
    const heatsinkScrews = each('final-heatsink-screw', 'M2.5x6 FHCS', exactly(upperScrews.filter(s => over(heatsinkSolid, s)), 4, 'M2.5x6 FHCS over the heatsink').sort(leftToRight), 'bolt', {parent: coverPlate});
    const bowdenGuideScrew = add('final-bowden-guide-screw', 'M2.5x6 FHCS', exactly(upperScrews.filter(s => over(bowdenGuideSolid, s)), 1, 'M2.5x6 FHCS over the bowden guide'), 'bolt', {parent: bowdenGuide});

    // ---- Guide step 13, "Install Toolhead PCB" ----
    // The toolhead PCB is its circuit board and 651 components. Two standoffs go through it into the
    // inserts of the enclosure, and the toolboard cover is screwed onto the standoffs: of the six
    // M2.5x6 BHCS, the two on the axes of the standoffs.
    const toolheadPcb = add('final-toolhead-pcb', 'Toolhead PCB', pick(T('PV3 Toolhead PCB'), 652), 'electronics', {parent: enclosure});
    const pcbStandoffSolids = pick(T('M2\\.5x4\\+5 Standoff, Brass'), 2).sort(frontToBack);
    const pcbStandoffs = each('final-toolhead-pcb-standoff', 'M2.5x4+5 standoff', pcbStandoffSolids, 'standoff', {parent: toolheadPcb});
    const toolboardCover = add('final-toolboard-cover', 'Toolboard cover', pick(T('Toolboard Cover'), 1), 'accent', {parent: toolheadPcb});
    const onAxisOf = (standoff, s) => [1, 2].every(k => Math.abs(center(s)[k] - center(standoff)[k]) < 0.5);
    const toolboardCoverScrews = each('final-toolboard-cover-screw', 'M2.5x6 BHCS', exactly(pick(T('M2\\.5x6 +BHCS'), 6).filter(s => pcbStandoffSolids.some(p => onAxisOf(p, s))), 2, 'M2.5x6 BHCS in the standoffs of the toolhead PCB').sort(frontToBack), 'bolt', {parent: toolboardCover});

    // ---- Guide step 14, "Install the Glass Bed" ----
    const BED = 'Bed Assembly:1/';
    const bedThumbscrew = add('final-bed-thumbscrew', 'M6x17 thumbscrew', solids(BED + 'Thumbscrew M6x17 \\[CNC\\]', 1), 'bolt', {parent: 'vh-holder'});
    // The glass bed is the glass, its two contact strips, its circuit board with 36 components, and the thermistor.
    const glassBed = add('final-glass-bed', 'Glass bed', solids(BED + 'Glass Bed:1/', 41), 'glass');

    // Nuts that go into the slot of the extrusion at its bottom end and slide up to their place. They wait
    // in a row below that end, the nut that goes in deepest nearest to it.
    const bottomEnd = I[extrusionSolid].bbox[0][2];
    const height = id => center(solidOf(id))[2];
    const slideUp = nuts => [...nuts].sort((a, b) => height(b) - height(a)).flatMap((id, k) => move(id, [0, 0, Math.round(bottomEnd - (15 + 15 * k) - height(id))], 0, 0, 0.12 * k));

    // LDO's pictures look at the printer from the front right, and at the Z column from the back right.
    const FROM_ABOVE = {az: -50, el: 40};
    const FROM_BACK_RIGHT = {az: 35, el: 20};
    const JOINT = {az: 20, el: 15};
    const EXTRUDER_VIEW = {az: -35, el: 35};
    const ZIPTIE_VIEW = {az: -15, el: 20};
    const TOOLHEAD = {az: -60, el: 45};
    const TOOLHEAD_RIGHT = {az: -25, el: 30};
    const step = (section, n) => ({section, guideSection: 2, guideSteps: [n]});
    const PREPARATION = {section: 'Preparation for the Printed Parts', guideSection: 1, guideSteps: [2]};
    const Z_COLUMN = step('Install the Z Column', 1);
    const RIGHT_PLATE = step('Install Right Z Joint Plate', 2);
    const MOTOR = step('Install the Motor to the Extruder', 3);
    const ZIPTIE_HOLDER = step('Install the Ziptie Holder', 4);
    const Z_BELT = step('Route the Belt', 5);
    const CARRIAGE_IDLERS = step('Install the Idlers to the Carriage Block', 6);
    const X_RAIL_PREPARATION = step('Prepare X Axis Linear Rail', 7);
    const X_RAIL = step('Install X Linear Rail', 8);
    const XY_BELT = step('Route the Belt', 9);
    const BELT_TENSION = step('Belt Tensioning', 10);
    const FAN = step('Install the Fan into the Enclosure', 11);
    const TOOLHEAD_ON = step('Install the Toolhead', 12);
    const TOOLHEAD_PCB = step('Install Toolhead PCB', 13);
    const GLASS_BED = step('Install the Glass Bed', 14);
    const COMPLETE = step('Assembly Complete', 15);

    const SCREWDRIVER = {kind: 'tip', title: 'Screwdriver', text: 'LDO\'s guide asks for the screwdriver from the kit on every M2.5 screw.'};
    const INSERT_SIZE = {kind: 'tip', title: 'Insert size', text: 'LDO\'s guide writes the size as M2.5x3x4. The CAD names the insert M2.5x4x3: an M2.5 thread, 4 mm across and 3 mm long.'};
    const toolhead = assemblies.toolhead;

    return [
      // ---- Guide section 1, step 2, "Preparation for the Printed Parts" ----
      {
        id: 'final-fan-enclosure-inserts', ...PREPARATION, title: 'Inserts in the part fan enclosure',
        bench: [enclosure, duct], view: {az: -25, el: 25},
        movers: move(enclosureInserts, [14, 0, 0], 0, 0.15),
        text: ['Press two M2.5x4x3 heat set inserts into the two round bosses on the side of the part fan enclosure.'],
        notes: [
          INSERT_SIZE,
          {kind: 'tip', title: 'Enclosure and duct', text: 'The CAD draws the part fan enclosure in two pieces: the housing, and a duct at its back. The Positron repository has a file to print for each. LDO\'s guide shows one part.'},
          {kind: 'tip', title: 'Sheet not drawn', text: 'The CAD also holds a sheet 0.4 mm thin across the inlet of the duct, as a solid of its own. It closes the way of the air, as a support printed with the part does, and LDO\'s picture of the printed enclosure shows the inlet open. The page leaves it out. LDO\'s guide does not mention it.'}
        ]
      },
      {
        id: 'final-bowden-guide-insert', ...PREPARATION, title: 'Insert in the bowden guide',
        bench: [bowdenGuide], view: {az: -50, el: 35},
        movers: move([bowdenGuideInsert], [0, 0, 14]),
        text: ['Press one M2.5x4x3 heat set insert into the hole in the end of the bowden guide.'],
        notes: [INSERT_SIZE]
      },
      // ---- Guide step 1, "Install the Z Column" ----
      {
        id: 'final-z-column', ...Z_COLUMN, title: 'Z column',
        view: FROM_BACK_RIGHT,
        movers: carried(move(assemblies.zColumn, [0, 0, 0], 0, 0)),
        text: ['Stand the Z column on the back tip of the base plate, against the back of the Z joint base block.', 'The left Z joint plate lies against the left side of the base block.'],
        notes: [{kind: 'tip', title: 'Appears in place', text: 'In the CAD the dowel pin of the left Z joint plate sits in a slot in the side of the base block that is closed at both ends, and the linear rail of the column stands in a channel of the block. No straight path leads there, so the page lets the column appear in place. LDO\'s picture shows it in place too.'}]
      },
      {
        id: 'final-z-thumb-screw', ...Z_COLUMN, title: 'Thumb screw',
        view: FROM_BACK_RIGHT,
        movers: auto([columnThumbScrew]),
        text: ['Fasten the Z column to the Z joint base block with the M6x23 thumb screw, from behind through the large hole at the bottom end of the extrusion.']
      },
      // ---- Guide step 2, "Install Right Z Joint Plate" ----
      {
        id: 'final-joint-nuts', ...RIGHT_PLATE, title: 'Nuts for the right joint plate',
        view: JOINT,
        movers: slideUp(jointNuts),
        text: ['Slide two M4 hex nuts into the slot on the right side of the extrusion, from its bottom end.']
      },
      {
        id: 'final-joint-plate', ...RIGHT_PLATE, title: 'Right Z joint plate',
        view: JOINT,
        movers: move([rightPlate, jointDowel], [0, 0, 0], 0, 0),
        text: ['Hold the right Z joint plate against the right side of the extrusion and of the Z joint base block, and line up its two holes with the nuts.'],
        notes: [
          {kind: 'tip', title: 'Dowel pin', text: 'The right Z joint plate comes with a small M3x5 dowel pin already in it.'},
          {kind: 'tip', title: 'Appears in place', text: 'LDO\'s picture brings the plate in from the right. In the CAD its dowel pin has to enter the slot of the base block sideways, and on that way the top edge of the plate cuts 1 mm into the head of the lower extruder screw. No straight path is free, so the page lets the plate appear in place.'}
        ]
      },
      {
        id: 'final-joint-screws', ...RIGHT_PLATE, title: 'Joint plate screws',
        view: JOINT,
        movers: auto(jointScrews, 0, 0.15),
        text: ['Fasten the plate to the extrusion with two M4x10 BHCS.']
      },
      // ---- Guide step 3, "Install the Motor to the Extruder" ----
      {
        id: 'final-planet-bearings', ...MOTOR, title: 'Bearings on the shaft',
        view: EXTRUDER_VIEW,
        movers: move(planetBearings, [0, 0, 30], 0, 0.15),
        text: ['Put an MR85ZZ bearing on each of the three pins of the extruder shaft.']
      },
      {
        id: 'final-planet-gears', ...MOTOR, title: 'Planetary gears',
        view: EXTRUDER_VIEW,
        movers: move(planetGears, [0, 0, 40], 0, 0.15),
        text: ['Slide a planetary gear over each of the three bearings.']
      },
      {
        id: 'final-gearbox-cover', ...MOTOR, title: 'Planetary gearbox cover',
        view: EXTRUDER_VIEW,
        movers: move([gearboxCover], [0, 0, 45]),
        text: ['Put the planetary gearbox cover on, over the three gears.']
      },
      {
        id: 'final-extruder-motor', ...MOTOR, title: 'Extruder motor',
        view: EXTRUDER_VIEW,
        movers: move([extruderMotor], [0, 0, 60]),
        text: ['Set the motor on the planetary gearbox cover. Its pinion goes in between the three gears.'],
        notes: [{kind: 'check', title: 'Motor cable', text: 'Turn the motor so that its cable leaves it the way LDO\'s picture shows.'}],
        extras: [{name: 'Motor cable', qty: 1, kind: 'electronics'}]
      },
      {
        id: 'final-extruder-motor-screws', ...MOTOR, title: 'Motor screws',
        view: EXTRUDER_VIEW,
        movers: move(motorScrews, [0, 0, 0], 0, 0.2),
        text: ['Fasten the motor with two M3x25 BHCS. They pass through the extruder and end in the two lugs of the motor.'],
        notes: [
          {kind: 'tip', title: 'Screw length', text: 'LDO\'s guide names M3x20 BHCS for the motor. The CAD draws M3x25 BHCS, as the parts list of the Extruder V2 in the Positron repository has them.'},
          {kind: 'tip', title: 'Appear in place', text: 'In the CAD the heads of these two screws sit inside the extruder main body, above the bottom plate, whose holes are narrower than the heads. No straight path leads there, so the page lets the screws appear in place. LDO\'s picture brings them in from below.'},
          {kind: 'check', title: 'Runs smoothly', text: 'Do not overtighten the thumbscrew. LDO\'s guide checks it by turning the pulley, which should move smoothly.'}
        ]
      },
      // ---- Guide step 4, "Install the Ziptie Holder" ----
      {
        id: 'final-ziptie-holder', ...ZIPTIE_HOLDER, title: 'Ziptie holder',
        view: ZIPTIE_VIEW,
        movers: move([ziptieHolder], [0, 0, 22]),
        text: ['Set the ziptie holder on the base plate, at its back tip, to the right of the right Z joint plate.']
      },
      {
        id: 'final-ziptie-holder-screw', ...ZIPTIE_HOLDER, title: 'Holder screw',
        view: ZIPTIE_VIEW,
        movers: auto([ziptieHolderScrew]),
        text: ['Fasten it with one M3x6 BHCS, from above through the holder into the base plate.']
      },
      // ---- Guide step 5, "Route the Belt" ----
      {
        id: 'final-z-belt', ...Z_BELT, title: 'Belt of the Z drive',
        view: {az: -165, el: 12}, focus: ['zdrv-pulley', 'zdrv-idler', 'zcol-plate-idler-1', 'zcol-plate-idler-2', 'zcol-slider-idler', 'zcol-retainer'],
        movers: [],
        text: [
          'Route the belt of the Z drive the way LDO\'s pictures show: from the Z drive past the two idlers of the left Z joint plate, up the Z column, over the idler of the Z sliding idler block at its top, and to the Z belt retainer block on the bed carriage block.'
        ],
        notes: [
          {kind: 'check', title: 'Short belt end', text: 'Keep the end of the belt that leaves the retainer block at its bottom short. A long end can get caught in the idler.'},
          {kind: 'tip', title: 'Belt not drawn', text: 'The CAD has no belt. It is the 6mm belt that went around the pulley when the Z drive was built.'}
        ]
      },
      {
        id: 'final-bed-cable', ...Z_BELT, title: 'Bed cable',
        view: {az: -20, el: 20}, focus: ['zcol-board'],
        movers: [],
        text: ['Plug the bed cable into the bed breakout PCB.', 'Tie the cable to the bed cable guide with zip ties.'],
        notes: [{kind: 'tip', title: 'Cable and guide not drawn', text: 'The CAD has neither the bed cable nor the bed cable guide. LDO\'s photos show the cable rising beside the Z column on the right, in a loop above its top, and down to the PCB, tied to the guide on the side of the column.'}],
        extras: [{name: 'Bed cable', qty: 1, kind: 'electronics'}, {name: 'Zip tie', qty: 1, kind: 'misc'}]
      },
      // ---- Guide step 6, "Install the Idlers to the Carriage Block" ----
      {
        id: 'final-carriage-idlers', ...CARRIAGE_IDLERS, title: 'Washers and idlers',
        view: FROM_ABOVE,
        movers: stacks.flatMap(s => move(s.bottomUp, [0, 0, 45], 0, 0.2)),
        text: [
          'Build a stack over each of the two back holes of the carriage block of the Y rail.',
          'From the bottom up: a washer, an idler, two washers, an idler.'
        ],
        notes: [{kind: 'tip', title: 'Washers', text: 'LDO\'s guide gives no size for these washers. The CAD draws the 3x5x0.5 washer that also lies under the idlers of the base plate.'}]
      },
      {
        id: 'final-carriage-idler-screws', ...CARRIAGE_IDLERS, title: 'Idler screws',
        view: FROM_ABOVE,
        movers: auto(stacks.map(s => s.screw), 0, 0.2),
        text: ['Fasten each stack with an M3x16 wafer head screw, into the carriage block.'],
        notes: [{kind: 'tip', title: 'Screw length', text: 'LDO\'s guide names an M3x16 wafer head screw. The CAD names the screw M3 Wafer Head and draws it 14 mm long under the head.'}]
      },
      // ---- Guide step 7, "Prepare X Axis Linear Rail" ----
      {
        id: 'final-x-rail-idlers', ...X_RAIL_PREPARATION, title: 'Idlers under the rail ends',
        bench: [xRail], view: {az: -60, el: -25},
        movers: railEnds.flatMap(e => move([e.washer, e.idler, e.screw], [0, 0, -40], 0, 0.2)),
        text: [
          'Push an M3x12 wafer head screw through an idler and a washer.',
          'Hold them under one end of the X linear rail, the screw up through the last hole of the rail.',
          'Do the same at the other end of the rail.'
        ],
        notes: [
          {kind: 'check', title: 'Is the rail greased?', text: 'From batch 2 on, the kit comes with greased rails. To tell, draw a clean cloth or a paper tissue lightly along the rail. Grease is there if the rail feels a little oily or carries a thin glossy film. If the rail looks dry and nothing comes off on the cloth, grease it before it goes on.'},
          {kind: 'tip', title: 'Names in the CAD', text: 'The CAD names the screw M3x12 SHCS and draws it with a flat head 6.1 mm across.'}
        ]
      },
      {
        id: 'final-x-rail-idler-standoffs', ...X_RAIL_PREPARATION, title: 'Hex standoffs',
        bench: [xRail], view: {az: -60, el: 35},
        movers: move(ofEnds('standoff'), [0, 0, 30], 0, 0.3),
        text: ['Fasten each idler with an M3x6 hex female standoff, screwed onto the end of the screw from the top of the rail.'],
        notes: [{kind: 'tip', title: 'In the counterbore', text: 'In the CAD the standoff stands 3.5 mm deep in the counterbore of the last hole of the rail.'}]
      },
      // ---- Guide step 8, "Install X Linear Rail" ----
      {
        id: 'final-x-rail-standoffs', ...X_RAIL, title: 'Standoffs on the carriage block',
        view: FROM_ABOVE,
        movers: move(xStandoffs, [0, 0, 40], 0, 0.2),
        text: ['Screw two H4.75xM3x12+4 standoffs into the two front holes of the carriage block of the Y rail, in front of the idlers.']
      },
      {
        id: 'final-x-rail', ...X_RAIL, title: 'X linear rail',
        view: FROM_ABOVE,
        movers: carried(move([xRail], [0, 0, 70])),
        text: [
          'Lay the X linear rail on the two standoffs, across the Y rail, its idlers underneath.',
          'Square it to the Y rail with the squaring jig.'
        ],
        notes: [{kind: 'tip', title: 'Jig not drawn', text: 'The CAD has no squaring jig, a printed tool. LDO\'s picture shows it as an L-shaped block that lies in the corner between the X rail and the Y rail, against both.'}],
        extras: [{name: 'Squaring jig', qty: 1, kind: 'primary'}]
      },
      {
        id: 'final-x-rail-screws', ...X_RAIL, title: 'Rail screws',
        view: FROM_ABOVE,
        movers: auto(xRailScrews, 0, 0.2),
        text: ['Fasten the rail with two M3x8 SHCS, through its two holes over the standoffs.']
      },
      // ---- Guide step 9, "Route the Belt" ----
      {
        id: 'final-xy-belt', ...XY_BELT, title: 'Belt of the X and Y axes',
        view: {az: -90, el: 60},
        focus: [
          ...stacks.flatMap(s => [s.bottomUp[1], s.bottomUp[4]]), ...ofEnds('idler'),
          'base-pulley-a', 'base-pulley-b', 'base-idler-a-1', 'base-idler-a-2', 'base-idler-b-1', 'base-idler-b-2', 'base-tensioner-idler-left', 'base-tensioner-idler-right'
        ],
        movers: [],
        text: [
          'Route the belt the way LDO\'s pictures show: around the two stacks of idlers on the carriage block, the idlers and the pulley of either motor, the two idlers of the tensioner block and the idlers at both ends of the X linear rail.'
        ],
        notes: [{kind: 'tip', title: 'Belt not drawn', text: 'The CAD has no belt. The guide link under this step leads to LDO\'s pictures of its path.'}],
        extras: [{name: 'XY belt', qty: 1, kind: 'motion'}]
      },
      {
        id: 'final-toolhead-belt', ...XY_BELT, title: 'Belt into the toolhead',
        bench: toolhead, hide: ['th-hotend'], view: {az: -140, el: 20}, focus: ['th-block'],
        movers: [],
        text: ['Lead the belt into the hole of the toolhead belt retainer block.'],
        notes: [{kind: 'tip', title: 'Hotend left out', text: 'LDO\'s picture leaves the hotend out to show the retainer block, and so does the page. The hotend stays where it is, on the base plate.'}]
      },
      {
        id: 'final-belt-clamp', ...XY_BELT, title: 'Washer and screw on the belts',
        bench: toolhead, view: {az: -155, el: 15},
        movers: [...move([beltWasher], [-25, 0, 0]), ...auto([beltScrew], 0, 0, 0.2)],
        text: [
          'Pull the belt tight.',
          'When it is no longer slack, lay an M3x10x1 washer on the belts and clamp them with an M3x6 FHCS, into the M3 insert of the retainer block.'
        ],
        notes: [{kind: 'tip', title: 'Names in the CAD', text: 'The CAD names the washer M3x10x0.5 and draws it 0.8 mm thick.'}]
      },
      // ---- Guide step 10, "Belt Tensioning" ----
      {
        id: 'final-belt-tension', ...BELT_TENSION, title: 'Belt tension',
        view: {az: -65, el: 35}, focus: ['base-z-joint-screw', 'base-tensioner', 'base-tensioner-idler-left', 'base-tensioner-idler-right'],
        movers: [],
        text: [
          'Fold the Z column down slowly, until the screw in the back of the Z joint base block shows.',
          'If the belt feels a little loose, tighten the screw. If the belt feels too tight, loosen the screw a little.'
        ],
        notes: [{kind: 'tip', title: 'Column not folded', text: 'The page does not fold the Z column. The screw is the M3x25 SHCS that joins the base block to the tensioner block. With the column upright, the linear rail of the column stands right behind its head.'}]
      },
      // ---- Guide step 11, "Install the Fan into the Enclosure" ----
      {
        id: 'final-part-fan', ...FAN, title: '5015 fan',
        bench: [enclosure], view: TOOLHEAD,
        movers: move([partFan], [0, 0, 40]),
        text: ['Set the 5015 fan into the part fan enclosure.'],
        notes: [
          {kind: 'tip', title: 'Experimental enclosure', text: 'LDO\'s guide adds a remark for those who printed the experimental fan enclosure: there the fan has to come out of its case first, or it does not fit.'},
          {kind: 'tip', title: 'The fan in the CAD', text: 'The CAD draws the fan as an impeller under a shell that is open at the bottom. The floor of the enclosure lies under the impeller.'}
        ]
      },
      // ---- Guide step 12, "Install the Toolhead" ----
      {
        id: 'final-toolhead', ...TOOLHEAD_ON, title: 'Toolhead',
        view: FROM_ABOVE,
        movers: carried(move(toolhead, [0, 0, 60], 0, 0)),
        text: ['Set the toolhead base plate on the carriage of the X linear rail.', 'The belt retainer block hangs in front of the rail, the fan of the hotend behind it.']
      },
      {
        id: 'final-toolhead-screws', ...TOOLHEAD_ON, title: 'Toolhead screws',
        view: TOOLHEAD,
        movers: auto(toolheadScrews, 0, 0.15),
        text: ['Fasten the base plate to the carriage with four M3x6 FHCS.']
      },
      {
        id: 'final-fan-enclosure', ...TOOLHEAD_ON, title: 'Part fan enclosure',
        view: TOOLHEAD,
        movers: carried(move([enclosure], [0, 0, 60])),
        text: ['Set the part fan enclosure with its fan on the base plate, in front of the heatsink.']
      },
      {
        id: 'final-cover-plate', ...TOOLHEAD_ON, title: 'Toolhead cover plate',
        view: TOOLHEAD,
        movers: move([coverPlate], [0, 0, 50]),
        text: ['Lay the toolhead cover plate on the enclosure and the heatsink.']
      },
      {
        id: 'final-cover-plate-screws', ...TOOLHEAD_ON, title: 'M2.5x20 FHCS',
        view: TOOLHEAD,
        movers: auto(coverPlateScrews, 0, 0.15),
        text: ['Fasten the cover plate with three M2.5x20 FHCS, through the enclosure into the base plate.'],
        notes: [SCREWDRIVER]
      },
      {
        id: 'final-heatsink-screws', ...TOOLHEAD_ON, title: 'M2.5x6 FHCS',
        view: TOOLHEAD,
        movers: auto(heatsinkScrews, 0, 0.15),
        text: ['Fasten the cover plate to the heatsink with four M2.5x6 FHCS, one over each corner of the heatsink.'],
        notes: [{kind: 'tip', title: 'Four screws', text: 'LDO\'s guide gives no number, and its picture shows three screws. The CAD has four.'}, SCREWDRIVER]
      },
      {
        id: 'final-bowden-guide', ...TOOLHEAD_ON, title: 'Bowden guide',
        view: TOOLHEAD_RIGHT,
        movers: carried(move([bowdenGuide], [35, 0, 0])),
        text: ['Slide the bowden guide in between the two plates, beside the heatsink, its insert up.']
      },
      {
        id: 'final-bowden-guide-screw', ...TOOLHEAD_ON, title: 'Bowden guide screw',
        view: TOOLHEAD_RIGHT,
        movers: auto([bowdenGuideScrew]),
        text: ['Fasten the bowden guide with one M2.5x6 FHCS, through the cover plate into its insert.'],
        notes: [SCREWDRIVER]
      },
      // ---- Guide step 13, "Install Toolhead PCB" ----
      {
        id: 'final-toolhead-pcb', ...TOOLHEAD_PCB, title: 'Toolhead PCB',
        view: TOOLHEAD_RIGHT,
        movers: move([toolheadPcb], [40, 0, 0]),
        text: ['Hold the toolhead PCB against the right side of the toolhead, its two holes over the inserts of the part fan enclosure.']
      },
      {
        id: 'final-toolhead-pcb-standoffs', ...TOOLHEAD_PCB, title: 'PCB standoffs',
        view: TOOLHEAD_RIGHT,
        movers: move(pcbStandoffs, [25, 0, 0], 0, 0.2),
        text: ['Fasten the PCB with two M2.5x4+5 standoffs, through the PCB into the inserts.'],
        notes: [
          {kind: 'warn', title: 'Mind the components', text: 'Take care when you turn the standoffs in: they must not scrape the components on the board.'},
          {kind: 'tip', title: 'Standoff size', text: 'LDO\'s guide writes M2.5x4+4. The CAD names the standoff M2.5x4+5, and draws a hex body 4 mm tall on a thread 5 mm long.'}
        ]
      },
      {
        id: 'final-toolhead-wiring', ...TOOLHEAD_PCB, title: 'Toolhead wiring',
        view: {az: 0, el: 10}, focus: [toolheadPcb],
        movers: [],
        text: ['Connect the wires of the toolhead to the PCB, as LDO\'s wiring diagram shows.', 'Lead all the wires behind the PCB.'],
        notes: [{kind: 'tip', title: 'Wires not drawn', text: 'The CAD has no wires. LDO\'s wiring diagram names four connections on the front end of the board, from the top down: HEF, PCF, the ceramic heater on the screw terminal, and THO.'}]
      },
      {
        id: 'final-toolboard-cover', ...TOOLHEAD_PCB, title: 'Toolboard cover',
        view: TOOLHEAD_RIGHT,
        movers: move([toolboardCover], [45, 0, 0]),
        text: ['Put the toolboard cover over the PCB.']
      },
      {
        id: 'final-toolboard-cover-screws', ...TOOLHEAD_PCB, title: 'Cover screws',
        view: TOOLHEAD_RIGHT,
        movers: auto(toolboardCoverScrews, 0, 0.2),
        text: ['Fasten the cover with two M2.5x6 BHCS, into the two standoffs.'],
        notes: [SCREWDRIVER]
      },
      // ---- Guide step 14, "Install the Glass Bed" ----
      {
        id: 'final-v-holder', ...GLASS_BED, title: 'Bed V holder',
        view: {az: -60, el: 25},
        movers: carried(move(assemblies.vHolder, [0, 0, 70], 0, 0)),
        text: ['Set the bed V holder on the bed carriage block, its two arms toward the front.']
      },
      {
        id: 'final-bed-thumbscrew', ...GLASS_BED, title: 'M6x17 thumbscrew',
        view: {az: -60, el: 25},
        movers: auto([bedThumbscrew]),
        text: ['Fasten the V holder with the M6x17 thumbscrew, from above into the carriage block.']
      },
      {
        id: 'final-silicone-pad', ...GLASS_BED, title: 'Silicone pad',
        bench: [glassBed], view: {az: -90, el: 60}, focus: [glassBed],
        movers: [],
        text: ['Cut a piece of 10 x 8 mm off the silicone strip.', 'Stick it on the glass bed, in the corner that LDO\'s picture marks.'],
        notes: [
          {kind: 'tip', title: 'What the pad is for', text: 'The pad keeps melted filament from running out of the nozzle. Without the pad, leave out this step and the Nozzle Dock step.'},
          {kind: 'tip', title: 'Pad not drawn', text: 'The CAD has no silicone pad. LDO\'s picture marks a corner of the glass, at one end of the circuit board along its edge.'}
        ],
        extras: [{name: 'Silicone strip', qty: 1, kind: 'misc'}]
      },
      {
        id: 'final-glass-bed', ...GLASS_BED, title: 'Glass bed',
        view: {az: -60, el: 25},
        movers: carried(move([glassBed], [0, -230, 0])),
        text: [
          'Slide the glass bed through the slots of the two bed spring retainer rings, from the front. The edge with its circuit board goes first, the board on top.',
          'Push it back until its pins sit in the bed breakout PCB.'
        ]
      },
      {
        id: 'final-nozzle-dock', ...GLASS_BED, title: 'Nozzle Dock',
        view: {az: -60, el: 15}, focus: [glassBed, 'th-hotend'],
        movers: [],
        text: [
          'Connect the touch panel to the printer and switch the printer on.',
          'Run the Nozzle Dock macro: the toolhead moves to its far upper left position, and the bed comes down to the nozzle.'
        ],
        notes: [{kind: 'check', title: 'Nozzle on the pad', text: 'The nozzle has to touch the middle of the silicone pad. Move the pad if it does not.'}]
      },
      // ---- Guide step 15, "Assembly Complete", and guide step 16, "Tips" ----
      {
        id: 'final-teflon-tube', ...COMPLETE, title: 'Teflon tube',
        view: {az: -30, el: 30}, focus: ['ext-coupler', bowdenGuide],
        movers: [],
        text: [
          'When the teflon tube goes into the extruder, push it in hard. LDO\'s guide asks you to make sure that it is seated in the heatbreak.',
          'A zip tie can hold the teflon tube and the toolhead cable together.'
        ],
        notes: [{kind: 'tip', title: 'Tube and cable not drawn', text: 'The CAD has neither the teflon tube nor the toolhead cable. In the CAD the heatbreak is a part of the hotend, in the toolhead.'}],
        extras: [{name: 'Teflon tube', qty: 1, kind: 'misc'}, {name: 'Zip tie', qty: 1, kind: 'misc'}]
      },
      {
        id: 'final-complete', section: 'Assembly Complete', guideSection: 2, guideSteps: [15, 16], title: 'Positron V3.2', finale: true,
        view: {az: -60, el: 25},
        movers: carried([...move(assemblies.touchPanel, [0, 0, 60], 0, 0), ...move(assemblies.spoolHolders, [0, 0, 60], 0, 0, 0.3)]),
        text: [
          'The Positron V3.2 is assembled.',
          'The CAD stands the touch panel beside the printer on the right, and the two spool holders on the left.'
        ],
        notes: [
          {kind: 'tip', title: 'Taking filament out', text: 'Filament with a blob on its end does not come back out of the extruder. Take the bowden tube off and cut that end away first.'},
          {kind: 'tip', title: 'Taking prints off', text: 'Let a printed object cool down before you pull it off the glass bed.'}
        ]
      }
    ];
  }
};
