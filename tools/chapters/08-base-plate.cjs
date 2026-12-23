// ABOUTME: Chapter 08, Base Plate (LDO guide 8): the printer itself, built up on the base plate: standoffs, the A and B
// ABOUTME: motors, the boards, the Z drive from chapter 03, the panels and covers, the Y rail, the idlers and the feet.

module.exports = {
  chapter: 'Base Plate',
  steps: ({pick, add, each, leaveOut, center, hostOf, part, auto, move, assemblies, I}) => {
    const BASE = 'Base Unit Assembly:1/';
    const MOTION = 'Motion Assembly:1/';
    const solids = (path, n) => pick(new RegExp(path), n);
    const exactly = (list, n, what) => { if (list.length !== n) throw Error(`${what}: expected ${n}, found ${list.length}`); return list; };
    // Solid `i` stands in the footprint of solid `host`: seen from above, its centre lies inside the host's box.
    const over = (host, i) => [0, 1].every(k => center(i)[k] > I[host].bbox[0][k] && center(i)[k] < I[host].bbox[1][k]);
    // Hardware is numbered by its place: from the front of the printer to the back, and from left to right
    // within a row. Places are compared to a tenth of a millimetre.
    const tenths = (i, k) => Math.round(center(i)[k] * 10);
    const frontToBack = (a, b) => tenths(a, 1) - tenths(b, 1) || tenths(a, 0) - tenths(b, 0);
    const bottomUp = (a, b) => tenths(a, 2) - tenths(b, 2) || frontToBack(a, b);
    // The solids of a list that stand in the footprint of one of the hosts, from the front to the back.
    const inFootprint = (list, hosts, n, what) => exactly(list.filter(s => hosts.some(h => over(h, s))), n, what).sort(frontToBack);
    const solidOf = id => part(id).inst[0];
    // A part built on the bench moves a second time when it is carried onto the printer.
    const carried = movers => movers.map(m => ({...m, again: true}));

    // ---- Guide step 1, "Install Standoffs" ----
    const [plateSolid] = solids(BASE + 'Base Plate:1/Base Plate \\[CNC\\]', 1);
    const plate = add('base-plate', 'Base plate', plateSolid, 'plate');
    // The printer's centre line runs from front to back through the middle of the base plate. Left is seen from the front.
    const centreLine = center(plateSolid)[0];
    const isLeft = i => center(i)[0] < centreLine;
    // Eleven M3x8 BHCS stand under the plate: four under the rail standoffs, four under the motor plate
    // standoffs and three under the inserts of the Z drive main body.
    const plateScrews = solids(BASE + 'Base Plate:1/M3x8 BHCS', 11);
    const under = (hosts, n, what) => inFootprint(plateScrews, hosts, n, what);
    // The CAD names LDO's M3x8x7x10 standoffs "Y Axis Standoff": the Y rail will sit on these four.
    const railStandoffSolids = solids(BASE + 'Base Plate:1/Y Axis Standoff \\[CNC\\]', 4).sort(frontToBack);
    const railScrews = each('base-rail-standoff-screw', 'M3x8 BHCS', under(railStandoffSolids, 4, 'M3x8 BHCS under the rail standoffs'), 'bolt', {parent: plate});
    const railStandoffs = each('base-rail-standoff', 'M3x8x7x10 standoff', railStandoffSolids, 'standoff', {parent: plate});
    const boardStandoffs = each('base-board-standoff', 'M2.5x4+5 standoff', solids(BASE + 'Base Plate:1/M2\\.5x4\\+5 Standoff', 4).sort(frontToBack), 'standoff', {parent: plate});

    // ---- Guide step 2, "Install the Switch PCB Mount" ----
    const SWITCH_MOUNT = BASE + 'switch_pcb_mount:1/';
    const mount = add('base-switch-mount', 'Switch PCB mount', solids(SWITCH_MOUNT + '=>', 1), 'primary');
    const mountInserts = each('base-switch-mount-insert', 'M2.5x4x3 heat set insert', solids(SWITCH_MOUNT + 'M2\\.5x4x3 Heatset Insert', 4).sort(frontToBack), 'insert', {parent: mount});
    const mountScrews = each('base-switch-mount-screw', 'M3x6 BHCS', solids(SWITCH_MOUNT + 'M3x6 BHCS', 2).sort(frontToBack), 'bolt', {parent: mount});
    // The A drive is on the left of the printer and the B drive on the right.
    const drives = ['a', 'b'].map(side => {
      const DRIVE = `${MOTION}${side.toUpperCase()} Drive Assembly:1/`;
      const [standoffSolid] = solids(DRIVE + 'Motor Drive Standoff', 1);
      const standoff = add(`base-motor-standoff-${side}`, 'Motor plate standoff', standoffSolid, 'standoff', {parent: plate});
      return {side, DRIVE, standoff, standoffScrews: each(`base-motor-standoff-screw-${side}`, 'M3x8 BHCS', under([standoffSolid], 2, `M3x8 BHCS under motor plate standoff ${side}`), 'bolt', {parent: standoff})};
    });

    // ---- Guide step 3, "Prepare the Motors" ----
    for (const d of drives) {
      const {side, DRIVE} = d;
      d.motor = add(`base-motor-${side}`, `Motor ${side.toUpperCase()}`, solids(DRIVE + 'LDO-42STH20-1004ASH[^/]*:1/', 2), 'motor');
      d.motorPlate = add(`base-motor-plate-${side}`, 'Motor plate', solids(DRIVE + 'AB Motor Plate \\[CNC\\]', 1), 'plate', {parent: d.motor});
      d.plateScrews = each(`base-motor-plate-screw-${side}`, 'M3x6 BHCS', solids(DRIVE + 'M3x6 BHCS', 4).sort(frontToBack), 'bolt', {parent: d.motorPlate});
      d.pulley = add(`base-pulley-${side}`, '5x3mm pulley', solids(DRIVE + 'Pulley 2GT 20T 5x3mm', 1), 'motion', {parent: d.motor});
      // The hex standoffs the small idlers will turn on. The idlers themselves go on in guide steps 17 and 23.
      d.idlerStandoffs = each(`base-idler-standoff-${side}`, 'H4.75xM3x5+6 hex standoff', solids(DRIVE + 'Small Idler Assembly - [AB] Drive (Front|Rear):1/Standoff H4\\.75', 2).sort(frontToBack), 'standoff', {parent: d.motorPlate});
    }

    // ---- Guide step 4, "Install AB Motors" ----
    for (const d of drives) d.motorScrews = each(`base-motor-screw-${d.side}`, 'M3x8 BHCS', solids(d.DRIVE + 'M3x8 BHCS', 2).sort(frontToBack), 'bolt', {parent: d.motorPlate});
    const both = key => drives.flatMap(d => d[key]);
    const motors = both('motor');

    // ---- Guide step 5, "Install the Mainboard" ----
    const ELECTRONICS = BASE + 'Base Unit Electronics:1/';
    // The mainboard is its circuit board, which the CAD draws as a surface, and 396 components.
    const mainboard = add('base-mainboard', 'Mainboard', solids(ELECTRONICS + 'PV3 Mainboard:1/', 397), 'electronics');
    const mainboardScrews = each('base-mainboard-screw', 'M2.5x4 SHCS', solids(BASE + 'Base Plate:1/M2\\.5x4 SHCS', 4).sort(frontToBack), 'bolt', {parent: mainboard});

    // ---- Guide step 6, "Install the Switch PCB" ----
    const switchPcb = add('base-switch-pcb', 'Switch PCB', solids(ELECTRONICS + 'PV3 Switch PCB Ver1\\.0_20231026:1/', 66), 'electronics', {parent: mount});
    const switchPcbScrews = each('base-switch-pcb-screw', 'M2.5x4 SHCS', solids(SWITCH_MOUNT + 'Screw, SHCS M2\\.5x4', 4).sort(frontToBack), 'bolt', {parent: switchPcb});

    // ---- Guide step 7, "Install Z Drive to the Base Plate" ----
    // Chapter 03 builds the Z drive. Four M3x8 BHCS hold it from below: three end in the inserts of its
    // main body, and the fourth, which the CAD keeps with the Z drive, in the foot of its motor bracket.
    const zDriveInserts = ['zdrv-body-insert-1', 'zdrv-body-insert-2', 'zdrv-body-insert-3'].map(id => part(id).inst[0]);
    const zDriveScrews = [
      ...each('base-z-drive-screw', 'M3x8 BHCS', under(zDriveInserts, 3, 'M3x8 BHCS under the Z drive main body'), 'bolt', {parent: 'zdrv-body'}),
      add('base-z-drive-screw-4', 'M3x8 BHCS', solids(MOTION + 'Z Drive Assembly:1/M3x8 BHCS:2$', 1), 'bolt', {parent: 'zdrv-bracket'})
    ];

    // ---- Guide step 9, "Prepare the Front Bumper" ----
    const BUMPER = BASE + 'Front Bumper LED Assembly:1/';
    const bumper = add('base-bumper', 'Front bumper', solids(BUMPER + 'Front Bumper \\[3DP\\]', 1), 'accent');
    const bumperInserts = each('base-bumper-insert', 'M3x4x5 heat set insert', solids(BUMPER + 'M3x4x5 Heatset Insert', 2).sort(frontToBack), 'insert', {parent: bumper});
    const ledPcb = add('base-led-pcb', 'Front LED PCB', solids(BUMPER + 'Front LED PCB', 1), 'electronics', {parent: bumper});
    const ledPcbScrew = add('base-led-pcb-screw', 'M2.5x10 BHCS', solids(BUMPER + 'M2\\.5x10 BHCS', 1), 'bolt', {parent: ledPcb});

    // ---- Guide step 10, "Position Light Bar Brackets" ----
    const LIGHT_BAR = BASE + 'Light Bar Assembly:1/';
    const bracketFront = add('base-light-bracket-front', 'Light bar bracket front', solids(LIGHT_BAR + 'Light Bar Bracket Front \\[3DP\\]', 1), 'primary', {parent: plate});
    const bracketRear = add('base-light-bracket-rear', 'Light bar bracket rear', solids(LIGHT_BAR + 'Light Bar Bracket Rear \\[3DP\\]', 1), 'primary');
    const bracketInserts = each('base-light-bracket-insert', 'M2.5x4x3 heat set insert', solids(LIGHT_BAR + 'M2\\.5x4x3 Heatset Insert', 2).sort(frontToBack), 'insert', {parent: bracketRear});

    // ---- Guide step 12, "Prepare Side Panels" ----
    // Two side panels on either side: the front one runs from the front bumper to the corner of the
    // base plate, the back one from that corner toward the back.
    const walls = ['left', 'right'].map(side => {
      const capital = side === 'left' ? 'Left' : 'Right';
      const WALLS = `${BASE}${capital} Side Walls:1/`;
      const [frontSolid] = solids(`${WALLS}Side Panel Front ${capital}`, 1), [backSolid] = solids(`${WALLS}Side Panel Back ${capital}`, 1);
      const front = add(`base-panel-front-${side}`, `Side panel front ${side}`, frontSolid, 'primary');
      const back = add(`base-panel-back-${side}`, `Side panel back ${side}`, backSolid, 'primary');
      // The CAD keeps the inserts of a side in one list, and holds one of them twice in the same place.
      // An insert belongs to the panel whose box holds its centre. On the right, two more sit in the rear
      // cable panel, which guide step 20 prepares.
      const hosts = [[front, frontSolid], [back, backSolid]];
      const inPanels = solids(WALLS + 'M2\\.5x4x3 Heatset Insert', side === 'left' ? 11 : 13).filter(i => hosts.some(([, h]) => over(h, i)));
      const place = i => JSON.stringify(I[i].bbox), name = i => I[i].path.join('/');
      const twice = inPanels.filter(i => inPanels.some(j => j !== i && place(j) === place(i) && name(j) < name(i)));
      leaveOut(exactly(twice, 1, `duplicate insert in the ${side} side panels`), 'a second M2.5x4x3 heat set insert in the place of another: the CAD holds this insert of a back side panel twice');
      const inserts = exactly(inPanels.filter(i => !twice.includes(i)), 10, `inserts in the ${side} side panels`).sort(bottomUp);
      const ids = {front: 0, back: 0};
      const panelInserts = inserts.map(i => {
        const host = hostOf(i, hosts), where = host === front ? 'front' : 'back';
        return {id: add(`base-panel-insert-${where}-${side}-${++ids[where]}`, 'M2.5x4x3 heat set insert', i, 'insert', {parent: host}), top: center(i)[2] > center(frontSolid)[2]};
      });
      const grills = [
        add(`base-grill-large-${side}`, 'Fish bone grill large', solids(WALLS + 'Fish Bone Grill Large \\[3DP\\]', 1), 'accent', {parent: front}),
        add(`base-grill-small-${side}`, 'Fish bone grill small', solids(WALLS + 'Fish Bone Grill Small \\[3DP\\]', 1), 'accent', {parent: front})
      ];
      // The CAD keeps the two fans with the electronics, each with its two screws. The side tells them apart.
      const onThisSide = (list, what) => exactly(list.filter(i => isLeft(i) === (side === 'left')), 2, `${what} on the ${side}`);
      const fan = add(`base-fan-${side}`, `${capital} 2510 fan`, onThisSide(solids(ELECTRONICS + '2510 Axial Fan[^/]*:1/=>', 4), 'fan solids'), 'fan', {parent: front});
      return {
        side, front, back, grills, fan,
        // The inserts are numbered from the bottom face up: in a front panel 1 to 3 are in the bottom face and
        // 4 to 6 in the top face, in a back panel 1 and 2 in the bottom face and 3 and 4 in the top face.
        topInserts: panelInserts.filter(m => m.top).map(m => m.id), bottomInserts: panelInserts.filter(m => !m.top).map(m => m.id),
        fanScrews: each(`base-fan-screw-${side}`, 'M2.5x14 BHCS', onThisSide(solids(ELECTRONICS + '2510 Axial Fan[^/]*:1/M2\\.5x14 BHCS', 4), 'fan screws').sort(frontToBack), 'bolt', {parent: fan}),
        // The way into the printer from this side's front panel, which stands at 45° to the front.
        inward: side === 'left' ? [1, 1, 0] : [-1, 1, 0]
      };
    });
    const [leftWalls, rightWalls] = walls;
    const sidePanels = walls.flatMap(w => [w.front, w.back]);

    // ---- Guide step 14, "Install the Heatset Inserts" ----
    const TOP_PANELS = BASE + 'Top Panels:1/';
    const [midLeftSolid] = solids(TOP_PANELS + 'mid_panel_left', 1), [midRightSolid] = solids(TOP_PANELS + 'mid_panel_right', 1);
    const midLeft = add('base-mid-panel-left', 'Mid panel left', midLeftSolid, 'accent');
    const midRight = add('base-mid-panel-right', 'Mid panel right', midRightSolid, 'accent');
    const midHosts = [[midLeft, midLeftSolid], [midRight, midRightSolid]];
    const midInserts = solids(TOP_PANELS + 'M2\\.5x4x3 Heatset Insert', 2).sort(frontToBack).map(i => {
      const host = hostOf(i, midHosts);
      return add(`base-mid-panel-insert-${host === midLeft ? 'left' : 'right'}`, 'M2.5x4x3 heat set insert', i, 'insert', {parent: host});
    });

    // ---- Guide step 15, "Install the Left Side & Mid Panel" ----
    // Eleven M2.5x10 BHCS stand under the plate: one under each bottom insert of the four side panels, and
    // one under the rear cable panel. A screw belongs to the panel that holds the insert it ends in.
    const panelScrewSolids = solids(BASE + 'Base Plate:1/M2\\.5x10 BHCS', 11);
    const panelScrews = w => each(`base-panel-screw-${w.side}`, 'M2.5x10 BHCS',
      inFootprint(panelScrewSolids, w.bottomInserts.map(solidOf), 5, `M2.5x10 BHCS under the ${w.side} side panels`), 'bolt',
      s => ({parent: part(w.bottomInserts.find(id => over(solidOf(id), s))).parent}));
    leftWalls.screws = panelScrews(leftWalls);
    // Each mid panel takes two countersunk screws: an M3x6 FHCS at its wide end and an M2.5x6 FHCS at the
    // back end of its arm. A screw belongs to the mid panel in whose footprint it stands.
    const midPanelScrews = (side, panel, panelSolid) => [
      add(`base-mid-panel-screw-m3-${side}`, 'M3x6 FHCS', inFootprint(solids(TOP_PANELS + 'M3x6 FHCS', 2), [panelSolid], 1, `M3x6 FHCS of the ${side} mid panel`), 'bolt', {parent: panel}),
      add(`base-mid-panel-screw-m25-${side}`, 'M2.5x6 FHCS', inFootprint(solids(TOP_PANELS + 'M2\\.5x6 FHCS', 2), [panelSolid], 1, `M2.5x6 FHCS of the ${side} mid panel`), 'bolt', {parent: panel})
    ];
    const midLeftScrews = midPanelScrews('left', midLeft, midLeftSolid);

    // ---- Guide step 16, "Install Left Upper Top Cover" ----
    // Ten M2.5x10 BHCS stand over the top inserts of the side panels. On either side two hold the top cover
    // and two the panel cornerstone, which lies on the cover: a screw in the footprint of both is the
    // cornerstone's. The last two hold the Y axis bumper plate.
    const topScrews = solids(TOP_PANELS + 'M2\\.5x10 BHCS', 10);
    const topCover = side => {
      const capital = side === 'left' ? 'Left' : 'Right';
      const [coverSolid] = solids(`${TOP_PANELS}Top Cover ${capital}`, 1), [cornerSolid] = solids(`${BASE}Panel Cornerstone ${capital} \\[3DP\\]`, 1);
      const cover = add(`base-top-cover-${side}`, `Top cover ${side}`, coverSolid, 'panel');
      const cornerstone = add(`base-cornerstone-${side}`, `Panel cornerstone ${side}`, cornerSolid, 'accent', {parent: cover});
      return {
        cover, cornerstone,
        // The M2.5x6 BHCS ends in the insert of the mid panel, the two M2.5x10 BHCS in inserts of the side panels.
        screws: [
          ...each(`base-top-cover-screw-${side}`, 'M2.5x10 BHCS', exactly(topScrews.filter(s => over(coverSolid, s) && !over(cornerSolid, s)), 2, `M2.5x10 BHCS of the ${side} top cover`).sort(frontToBack), 'bolt', {parent: cover}),
          add(`base-top-cover-screw-m25x6-${side}`, 'M2.5x6 BHCS', inFootprint(solids(TOP_PANELS + 'M2\\.5x6 BHCS', 2), [coverSolid], 1, `M2.5x6 BHCS of the ${side} top cover`), 'bolt', {parent: cover})
        ],
        cornerScrews: each(`base-cornerstone-screw-${side}`, 'M2.5x10 BHCS', inFootprint(topScrews, [cornerSolid], 2, `M2.5x10 BHCS of the ${side} panel cornerstone`), 'bolt', {parent: cornerstone})
      };
    };
    const leftTop = topCover('left');

    // ---- Guide step 17, "Install the Idlers" ----
    // A small idler turns on each hex standoff of a motor plate: a washer, the idler wheel with its 603ZZ
    // bearing and a wafer head screw, all on the axis of the standoff.
    const [driveA, driveB] = drives;
    const IDLER_NOTE = 'The idler wheel and the 603ZZ bearing in it: one item in LDO\'s guide.';
    const smallIdlers = d => d.idlerStandoffs.map((standoff, k) => {
      const onStandoff = (name, what) => inFootprint(solids(`${d.DRIVE}Small Idler Assembly - [AB] Drive (Front|Rear):1/${name}`, 2), [solidOf(standoff)], 1, `${what} on ${standoff}`);
      const n = `${d.side}-${k + 1}`;
      return {
        washer: add(`base-idler-washer-${n}`, '3x5x0.5 washer', onStandoff('Washer 5\\*3\\*0\\.5', 'washer'), 'washer', {parent: standoff}),
        idler: add(`base-idler-${n}`, '3mm idler', [...onStandoff('Idler 9\\*17\\*5mm', 'idler wheel'), ...onStandoff('603-ZZ', 'bearing')], 'motion', {parent: standoff, note: IDLER_NOTE}),
        screw: add(`base-idler-screw-${n}`, 'M3x8 wafer head screw', onStandoff('M3x8 Wafer Head', 'wafer head screw'), 'bolt', {parent: standoff})
      };
    });
    driveA.idlers = smallIdlers(driveA);

    // ---- Guide step 18, "Install the Linear Rail" ----
    const XY_AXIS = MOTION + 'XY Axis Assembly:1/';
    const yRail = add('base-y-rail', 'Linear rail', solids(XY_AXIS + 'MGN12C-235:1/', 2), 'rail', {parent: plate, note: 'The Y rail with its carriage. The CAD names it MGN12C-235.'});
    // Six M3x8 SHCS are filed with the XY axis. The four over the rail standoffs hold the Y rail. The other
    // two stand on its carriage and belong to the X rail, which guide 9 installs.
    const yRailScrews = each('base-y-rail-screw', 'M3x8 SHCS', inFootprint(solids(XY_AXIS + 'M3x8 SHCS', 6), railStandoffSolids, 4, 'M3x8 SHCS over the rail standoffs'), 'bolt', {parent: yRail});

    // ---- Guide step 19, "Install the Printed Tensioner Block" ----
    const TENSIONER = MOTION + 'Rear Idler Tensioner Assembly:1/';
    const tensioner = add('base-tensioner', 'Rear idler tensioner block', solids(TENSIONER + 'Rear Idler Tensioner Block \\[3DP\\]', 1), 'primary');
    // A large idler stands on either shoulder of the block and leans outward, on an insert pressed into the
    // shoulder. The way onto a shoulder is the line from the washer of its idler through the bearing.
    const shoulders = ['Left', 'Right'].map(capital => {
      const SHOULDER = `${TENSIONER}Large Idler Assembly - ${capital}:1/`, side = capital.toLowerCase();
      const [washerSolid] = solids(SHOULDER + 'Washer 5\\*3\\*0\\.5', 1), [bearingSolid] = solids(SHOULDER + '603-ZZ', 1);
      if (isLeft(washerSolid) !== (side === 'left')) throw Error(`the large idler the CAD names ${capital} is not on the ${side}`);
      return {
        onto: center(bearingSolid).map((v, k) => v - center(washerSolid)[k]),
        insert: add(`base-tensioner-insert-${side}`, 'M3x5x6 heat set insert', solids(SHOULDER + 'M3x5x6 Heatset Insert', 1), 'insert', {parent: tensioner}),
        washer: add(`base-tensioner-washer-${side}`, '3x5x0.5 washer', washerSolid, 'washer', {parent: tensioner}),
        idler: add(`base-tensioner-idler-${side}`, '3mm idler, large', [...solids(SHOULDER + 'Idler 9\\*20\\.2\\*5mm', 1), bearingSolid], 'motion', {parent: tensioner, note: IDLER_NOTE}),
        screw: add(`base-tensioner-idler-screw-${side}`, 'M3x12 wafer head screw', solids(SHOULDER + 'M3x12 Wafer Head', 1), 'bolt', {parent: tensioner})
      };
    });
    const tensionerStandoff = add('base-tensioner-standoff', 'M3x6 hex female standoff', solids(TENSIONER + 'M3x4\\.7x6 Standoff', 1), 'standoff', {parent: tensioner});

    // ---- Guide step 20, "Install the Right Side Panels" ----
    const RIGHT_WALLS = BASE + 'Right Side Walls:1/';
    const [cablePanelSolid] = solids(RIGHT_WALLS + 'Rear Cable Panel \\[3DP\\]', 1);
    const cablePanel = add('base-cable-panel', 'Rear cable panel', cablePanelSolid, 'primary');
    // Of the 13 inserts the CAD keeps with the right side walls, two are in the rear cable panel, on one
    // axis: number 1 in its foot, number 2 in its top face.
    const cablePanelInserts = each('base-cable-panel-insert', 'M2.5x4x3 heat set insert', inFootprint(solids(RIGHT_WALLS + 'M2\\.5x4x3 Heatset Insert', 13), [cablePanelSolid], 2, 'inserts in the rear cable panel').sort(bottomUp), 'insert', {parent: cablePanel});
    const [cablePanelFootInsert, cablePanelTopInsert] = cablePanelInserts;
    rightWalls.screws = panelScrews(rightWalls);
    const cablePanelScrew = add('base-cable-panel-screw', 'M2.5x10 BHCS', inFootprint(panelScrewSolids, [solidOf(cablePanelFootInsert)], 1, 'M2.5x10 BHCS under the rear cable panel'), 'bolt', {parent: cablePanel});

    // ---- Guide step 21, "Install the Right Mid Panel" ----
    const midRightScrews = midPanelScrews('right', midRight, midRightSolid);

    // ---- Guide step 22, "Install the Right Upper Top Cover" ----
    const LED_CLUSTER = ELECTRONICS + 'LED Cluster Assembly:1/';
    // The retainer is glued under the right top cover and goes onto the printer with it.
    const retainer = add('base-led-retainer', 'LED cluster retainer', solids(LED_CLUSTER + 'LED Cluster Retainer \\[3DP\\]', 1), 'primary');
    const diffuser = add('base-led-diffuser', 'LED diffuser cover', solids(LED_CLUSTER + 'LED Diffuser', 1), 'misc', {parent: retainer});
    // The pocket of the nut is cut half into the front right panel and half into the back right panel.
    const cornerNut = add('base-corner-nut', 'M6 hex nut', solids(BASE + 'M6 Nut', 1), 'nut', {parent: rightWalls.back});
    const rightTop = topCover('right');

    // ---- Guide step 23, "Install the Idlers" ----
    driveB.idlers = smallIdlers(driveB);

    // ---- Guide step 24, "Install the Front Bumper" ----
    // The CAD names five screws under the plate M4x10 BHCS. The two under the inserts of the front bumper
    // are the solid of the M3x8 BHCS, the screw the guide uses there. The other three are M4x10 BHCS.
    const m4x10Named = solids(BASE + 'Base Plate:1/M4x10 BHCS', 5);
    const bumperScrews = each('base-bumper-screw', 'M3x8 BHCS', inFootprint(m4x10Named, bumperInserts.map(solidOf), 2, 'screws under the inserts of the front bumper'), 'bolt', {parent: bumper});

    // ---- Guide step 25, "Install the Y Axis Bumper Plate" ----
    // The CAD names the guide's Y axis bumper plate "Front Stopper Plate".
    const [bumperPlateSolid] = solids(TOP_PANELS + 'Front Stopper Plate \\[CNC\\]', 1);
    const bumperPlate = add('base-y-bumper-plate', 'Y axis bumper plate', bumperPlateSolid, 'plate');
    const bumperPlateScrews = each('base-y-bumper-plate-screw', 'M2.5x10 BHCS', inFootprint(topScrews, [bumperPlateSolid], 2, 'M2.5x10 BHCS of the Y axis bumper plate'), 'bolt', {parent: bumperPlate});

    // ---- Guide step 26, "Install the Z Joint Base Block" ----
    const [baseBlockSolid] = solids('Z-Axis Assembly:1/Z Joint Base Block \\[CNC\\]', 1);
    const baseBlock = add('base-z-joint-block', 'Z joint base block', baseBlockSolid, 'plate', {parent: plate});
    const baseBlockScrew = add('base-z-joint-screw', 'M3x25 SHCS', solids('Z-Axis Assembly:1/M3x25 SHCS', 1), 'bolt', {parent: baseBlock});
    const baseBlockScrews = each('base-z-joint-block-screw', 'M4x10 BHCS', inFootprint(m4x10Named, [baseBlockSolid], 3, 'M4x10 BHCS under the Z joint base block'), 'bolt', {parent: baseBlock});

    // ---- Guide step 27, "Install the Rubber Feet" ----
    // The CAD names the rubber feet "Silicone Feet": one under each corner of the base plate.
    const footSolids = solids(BASE + 'Base Plate:1/Silicone Feet', 4).sort(frontToBack);
    const feet = each('base-foot', 'Rubber foot', footSolids, 'misc', {parent: plate});
    const footScrews = each('base-foot-screw', 'M4x6 BHCS', inFootprint(solids(BASE + 'Base Plate:1/M4x6 BHCS', 4), footSolids, 4, 'M4x6 BHCS of the feet'), 'bolt', s => ({parent: feet[footSolids.findIndex(f => over(f, s))]}));

    // LDO's pictures look at the base plate from the front right. The guide turns the plate over for the
    // screws that go in from below: the page leaves the printer standing and looks at it from below.
    const FROM_ABOVE = {az: -50, el: 40};
    const FROM_BELOW = {az: -50, el: -40};
    const FROM_THE_TOP = {az: -90, el: 65};
    const INSIDE_THE_PANELS = {az: 90, el: 35};
    const FROM_THE_LEFT = {az: -130, el: 40};
    const FROM_BELOW_LEFT = {az: -130, el: -40};
    const FROM_THE_BACK = {az: 50, el: 30};
    const STANDOFFS = {section: 'Install Standoffs', guideSection: 2, guideSteps: [1]};
    const SWITCH_PCB_MOUNT = {section: 'Install the Switch PCB Mount', guideSection: 2, guideSteps: [2]};
    const MOTORS = {section: 'Prepare the Motors', guideSection: 2, guideSteps: [3]};
    const AB_MOTORS = {section: 'Install AB Motors', guideSection: 2, guideSteps: [4]};
    const MAINBOARD = {section: 'Install the Mainboard', guideSection: 2, guideSteps: [5]};
    const SWITCH_PCB = {section: 'Install the Switch PCB', guideSection: 2, guideSteps: [6]};
    const Z_DRIVE = {section: 'Install Z Drive to the Base Plate', guideSection: 2, guideSteps: [7]};
    const WIRING = {section: 'Base Plate Wiring', guideSection: 2, guideSteps: [8]};
    const FRONT_BUMPER = {section: 'Prepare the Front Bumper', guideSection: 2, guideSteps: [9]};
    const LIGHT_BAR_BRACKETS = {section: 'Position Light Bar Brackets', guideSection: 2, guideSteps: [10]};
    const LIGHT_GUIDE = {section: 'Install Light Guide Strip', guideSection: 2, guideSteps: [11]};
    const SIDE_PANELS = {section: 'Prepare Side Panels', guideSection: 2, guideSteps: [12]};
    const POWER_SWITCH = {section: 'Install the Power Switch', guideSection: 2, guideSteps: [13]};
    const MID_PANEL_INSERTS = {section: 'Install the Heatset Inserts', guideSection: 2, guideSteps: [14]};
    const LEFT_PANELS = {section: 'Install the Left Side & Mid Panel', guideSection: 2, guideSteps: [15]};
    const LEFT_TOP_COVER = {section: 'Install Left Upper Top Cover', guideSection: 2, guideSteps: [16]};
    const LEFT_IDLERS = {section: 'Install the Idlers', guideSection: 2, guideSteps: [17]};
    const LINEAR_RAIL = {section: 'Install the Linear Rail', guideSection: 2, guideSteps: [18]};
    const TENSIONER_BLOCK = {section: 'Install the Printed Tensioner Block', guideSection: 2, guideSteps: [19]};
    const RIGHT_PANELS = {section: 'Install the Right Side Panels', guideSection: 2, guideSteps: [20]};
    const RIGHT_MID_PANEL = {section: 'Install the Right Mid Panel', guideSection: 2, guideSteps: [21]};
    const RIGHT_TOP_COVER = {section: 'Install the Right Upper Top Cover', guideSection: 2, guideSteps: [22]};
    const RIGHT_IDLERS = {section: 'Install the Idlers', guideSection: 2, guideSteps: [23]};
    const FRONT_BUMPER_ON = {section: 'Install the Front Bumper', guideSection: 2, guideSteps: [24]};
    const BUMPER_PLATE = {section: 'Install the Y Axis Bumper Plate', guideSection: 2, guideSteps: [25]};
    const BASE_BLOCK = {section: 'Install the Z Joint Base Block', guideSection: 2, guideSteps: [26]};
    const RUBBER_FEET = {section: 'Install the Rubber Feet', guideSection: 2, guideSteps: [27]};
    const COMPLETE = {section: 'Assembly Complete', guideSection: 2, guideSteps: [28]};

    const SEEN_FROM_BELOW = {kind: 'tip', title: 'Seen from below', text: 'LDO\'s guide turns the base plate over for the screws that go in from below. The page leaves the printer standing, as the CAD draws it, and looks at it from below.'};
    const INSERT_SIZE = {kind: 'tip', title: 'Insert size', text: 'LDO\'s guide writes the size as M2.5x3x4. The CAD names the insert M2.5x4x3: an M2.5 thread, 4 mm across and 3 mm long.'};
    const SCREWDRIVER = {kind: 'tip', title: 'Screwdriver', text: 'LDO\'s guide asks for the screwdriver from the kit on every M2.5 screw.'};
    const WASHER_SIZE = {kind: 'tip', title: 'Washer size', text: 'LDO\'s guide writes 3x6x0.5 washers. The CAD names the washer 5*3*0.5 and draws it 5 mm across, with a 3 mm hole.'};
    const Z_ENDSTOP_WIKI = 'https://wiki.positron3d.com/en/Printers/Positron/Mods/Z-Endstop';
    const along = (dir, mm) => dir.map(v => +(v * mm / Math.hypot(...dir)).toFixed(2));
    // The two idlers of a motor plate go on alike: washers and idlers in one step, their screws in the next.
    const idlerSteps = (d, section) => {
      const motor = `motor ${d.side.toUpperCase()}`;
      return [
        {
          id: `base-idlers-${d.side}`, ...section, title: `Idlers of ${motor}`,
          view: FROM_ABOVE,
          movers: [...move(d.idlers.map(i => i.washer), [0, 0, 25], 0, 0.15), ...move(d.idlers.map(i => i.idler), [0, 0, 40], 1, 0.15)],
          text: [`Lay a 3x5x0.5 washer on each of the two hex standoffs on the motor plate of ${motor}.`, 'Set a 3mm idler on each washer.'],
          notes: [WASHER_SIZE]
        },
        {
          id: `base-idler-screws-${d.side}`, ...section, title: `Idler screws of ${motor}`,
          view: FROM_ABOVE,
          movers: auto(d.idlers.map(i => i.screw), 0, 0.15),
          text: ['Fasten each idler with an M3x8 wafer head screw, into its hex standoff.']
        }
      ];
    };
    // Where the five screws under the side panels of one side go: the same on the left and on the right.
    const sidePanelScrewsText = 'one at the back end of the back panel, two at the corner where the panels meet, two toward the front end of the front panel';

    return [
      // ---- Guide step 1, "Install Standoffs" ----
      {
        id: 'base-plate', ...STANDOFFS, title: 'Base plate',
        view: FROM_ABOVE,
        movers: move([plate], [0, 0, 120]),
        text: ['Start with the base plate: the printer is built on it.', 'The face with the rectangular groove is its top.'],
        notes: [SEEN_FROM_BELOW]
      },
      {
        id: 'base-rail-standoff-screws', ...STANDOFFS, title: 'Screws for the standoffs',
        view: FROM_BELOW,
        movers: auto(railScrews, 0, 0.15),
        text: ['Lay the base plate bottom up.', 'Push an M3x8 BHCS through each of the four holes on its centre line that LDO\'s picture shows.'],
        notes: [SEEN_FROM_BELOW]
      },
      {
        id: 'base-rail-standoffs', ...STANDOFFS, title: 'M3x8x7x10 standoffs',
        view: FROM_ABOVE,
        movers: move(railStandoffs, [0, 0, 40], 0, 0.15),
        text: ['Screw an M3x8x7x10 standoff on each of the four screws, on the top face of the plate.']
      },
      {
        id: 'base-board-standoffs', ...STANDOFFS, title: 'M2.5 standoffs',
        view: FROM_ABOVE,
        movers: move(boardStandoffs, [0, 0, 30], 0, 0.15),
        text: ['Screw an M2.5x4+5 standoff into each of the four holes that LDO\'s picture marks: the corners of a rectangle in the right half of the plate.'],
        notes: [{kind: 'tip', title: 'Standoff size', text: 'LDO\'s guide writes M2.5x4+4. The CAD names the standoff M2.5x4+5, and draws a hex body 4 mm tall on a thread 5 mm long.'}]
      },
      // ---- Guide step 2, "Install the Switch PCB Mount" ----
      {
        id: 'base-switch-mount-inserts', ...SWITCH_PCB_MOUNT, title: 'Inserts in the switch PCB mount',
        bench: [mount], view: FROM_ABOVE,
        movers: move(mountInserts, [0, 0, 14], 0, 0.15),
        text: ['Press an M2.5x4x3 heat set insert into each of the four raised bosses of the switch PCB mount.'],
        notes: [INSERT_SIZE]
      },
      {
        id: 'base-switch-mount', ...SWITCH_PCB_MOUNT, title: 'Switch PCB mount',
        view: FROM_ABOVE,
        movers: carried(move([mount], [0, 0, 60])),
        text: ['Lay the switch PCB mount into the rectangular groove in the left half of the base plate.'],
        notes: [{kind: 'tip', title: 'Why a groove', text: 'The groove leaves room for a power supply inside the printer, a later upgrade. Until then the switch PCB mount fills it.'}]
      },
      {
        id: 'base-switch-mount-screws', ...SWITCH_PCB_MOUNT, title: 'Mount screws',
        view: FROM_ABOVE,
        movers: auto(mountScrews, 0, 0.15),
        text: ['Fasten the mount with two M3x6 BHCS, in the two holes at its end toward the middle of the plate.']
      },
      {
        id: 'base-motor-standoffs', ...SWITCH_PCB_MOUNT, title: 'Motor plate standoffs',
        view: FROM_ABOVE,
        movers: move(both('standoff'), [0, 0, 50], 0, 0.15),
        text: ['Stand the two motor plate standoffs on the base plate, one on either side of the row of M3x8x7x10 standoffs. Each reaches from beside the second standoff of the row toward the front.', 'LDO\'s picture shows which way round they stand.']
      },
      {
        id: 'base-motor-standoff-screws', ...SWITCH_PCB_MOUNT, title: 'Standoff screws',
        view: FROM_BELOW,
        movers: auto(both('standoffScrews'), 0, 0.15),
        text: ['Fasten each motor plate standoff with two M3x8 BHCS from below the base plate.'],
        notes: [SEEN_FROM_BELOW]
      },
      // ---- Guide step 3, "Prepare the Motors" ----
      {
        id: 'base-motor-plates', ...MOTORS, title: 'Motor plates',
        bench: motors, view: FROM_ABOVE,
        movers: move(both('motorPlate'), [0, 0, 45], 0, 0.15),
        text: [
          'Lay a motor plate on each of the two motors, the shaft through the large hole.',
          'The two are mirror images: motor A is the left one and motor B the right one, as on the printer seen from the front.',
          'Mind the side on which the cable leaves each motor. LDO\'s photo shows it.'
        ]
      },
      {
        id: 'base-motor-plate-screws', ...MOTORS, title: 'Motor plate screws',
        bench: motors, view: FROM_ABOVE,
        movers: auto(both('plateScrews'), 0, 0.1),
        text: ['Fasten each motor plate with four M3x6 BHCS.']
      },
      {
        id: 'base-pulleys', ...MOTORS, title: 'Pulleys',
        bench: motors, view: FROM_ABOVE,
        movers: move(both('pulley'), [0, 0, 40], 0, 0.15),
        text: [
          'Push a 5x3mm pulley on the shaft of each motor, its teeth away from the motor.',
          'Set its place on the shaft with the AB pulley alignment tool.',
          'Fasten each pulley with an M3x3 set screw on the flat of the shaft.'
        ],
        notes: [{kind: 'tip', title: 'Tool and set screws not drawn', text: 'The CAD has neither the printed alignment tool nor the set screws. LDO\'s picture shows the tool lying on the motor plate, its tip under the pulley.'}],
        extras: [{name: 'AB pulley alignment tool', qty: 1, kind: 'misc'}, {name: 'M3x3 set screw', qty: 2, kind: 'bolt'}]
      },
      {
        id: 'base-idler-standoffs', ...MOTORS, title: 'Hex standoffs',
        bench: motors, view: FROM_ABOVE,
        movers: move(both('idlerStandoffs'), [0, 0, 35], 0, 0.15),
        text: ['Screw two H4.75xM3x5+6 hex standoffs into the tongue of each motor plate: one at its tip, one at its root.', 'Both motors are prepared alike, as mirror images.']
      },
      // ---- Guide step 4, "Install AB Motors" ----
      {
        id: 'base-motors', ...AB_MOTORS, title: 'A and B motors',
        view: FROM_ABOVE,
        movers: carried(move(motors, [0, 0, 90], 0, 0.3)),
        text: ['Set each motor plate on a motor plate standoff: motor A on the left, motor B on the right.', 'The motors hang in the cutouts of the base plate, and the tongues of the motor plates point to the front.']
      },
      {
        id: 'base-motor-screws', ...AB_MOTORS, title: 'Motor screws',
        view: FROM_ABOVE,
        movers: auto(both('motorScrews'), 0, 0.15),
        text: ['Fasten each motor plate to its standoff with two M3x8 BHCS.']
      },
      // ---- Guide step 5, "Install the Mainboard" ----
      {
        id: 'base-thermal-pads', ...MAINBOARD, title: 'Thermal pads',
        bench: [mainboard], view: {az: -50, el: -50}, focus: [mainboard],
        movers: [],
        text: ['Lay the mainboard face down.', 'Stick the three thermal silicone pads on the spots of its underside that LDO\'s photo shows.'],
        notes: [{kind: 'tip', title: 'Pads not drawn', text: 'The CAD has no thermal pads. LDO\'s photo shows three square pads on the underside of the mainboard.'}],
        extras: [{name: 'Thermal silicone pad', qty: 3, kind: 'misc'}]
      },
      {
        id: 'base-mainboard', ...MAINBOARD, title: 'Mainboard',
        view: FROM_ABOVE,
        movers: carried(move([mainboard], [0, 0, 70])),
        text: ['Lay the mainboard on the four M2.5x4+5 standoffs, its holes over the standoffs.']
      },
      {
        id: 'base-mainboard-screws', ...MAINBOARD, title: 'Mainboard screws',
        view: FROM_ABOVE,
        movers: auto(mainboardScrews, 0, 0.15),
        text: ['Fasten the mainboard with four M2.5x4 SHCS.'],
        notes: [SCREWDRIVER]
      },
      // ---- Guide step 6, "Install the Switch PCB" ----
      {
        id: 'base-switch-pcb', ...SWITCH_PCB, title: 'Switch PCB',
        view: FROM_ABOVE,
        movers: move([switchPcb], [0, 0, 50]),
        text: ['Lay the switch PCB on the four bosses of the switch PCB mount.']
      },
      {
        id: 'base-switch-pcb-screws', ...SWITCH_PCB, title: 'Switch PCB screws',
        view: FROM_ABOVE,
        movers: auto(switchPcbScrews, 0, 0.15),
        text: ['Fasten the switch PCB with four M2.5x4 SHCS, into the heat set inserts of the mount.'],
        notes: [SCREWDRIVER]
      },
      // ---- Guide step 7, "Install Z Drive to the Base Plate" ----
      {
        id: 'base-z-drive', ...Z_DRIVE, title: 'Z drive',
        view: FROM_ABOVE,
        movers: carried(move(assemblies.zDrive, [0, 0, 100])),
        text: ['Set the Z drive on the base plate at the back, left of the centre line. Its motor and its outer housing go down into the cutout of the plate.'],
        notes: [{kind: 'check', title: 'Belt teeth', text: 'Look at the belt in the Z drive first: its teeth face the pulley.'}]
      },
      {
        id: 'base-z-drive-screws', ...Z_DRIVE, title: 'Z drive screws',
        view: FROM_BELOW,
        movers: auto(zDriveScrews, 0, 0.15),
        text: ['Lay the base plate bottom up.', 'Fasten the Z drive with four M3x8 BHCS from below: three into the heat set inserts of its main body, one into the foot of its motor bracket.'],
        notes: [SEEN_FROM_BELOW]
      },
      // ---- Guide step 8, "Base Plate Wiring" ----
      {
        id: 'base-wiring', ...WIRING, title: 'Wiring',
        view: FROM_THE_TOP, focus: [mainboard, switchPcb],
        movers: [],
        text: [
          'Connect the wires on the base plate now, as LDO\'s wiring diagram shows. Once the light guide strips, the side panels and the top covers are on, the connectors are hard to reach.',
          'Three cables wait for later: the toolhead cable, the power inlet cable and the power switch cable.',
          'Plug the toolhead PCB onto the toolhead cable now. It is mounted on the printer in a later step.',
          'A jumper sits over the Z_Endstop pin of the mainboard. Move it to the left, so that it connects ZSTOP with SIG.'
        ],
        notes: [
          {kind: 'tip', title: 'Wires not drawn', text: 'The CAD has no wires. LDO\'s wiring diagram names these connections: E motor, bed cable, Z stop, toolhead cable, power inlet, power switch, left and right 2510 fan, A motor, B motor and front LED PCB. Without a name it also draws a line from the Z drive to the mainboard, and two lines from the switch PCB to the mainboard.'},
          {kind: 'tip', title: 'Parts of later steps', text: 'The diagram includes the front LED PCB and the two fans. LDO\'s guide prepares them in the steps that follow this one.'},
          {kind: 'tip', title: 'Z endstop jumper', text: 'LDO\'s guide points to the Positron wiki for the jumper. The wiki describes it on its page about the Z endstop:', link: Z_ENDSTOP_WIKI}
        ],
        extras: [{name: 'Toolhead cable', qty: 1, kind: 'electronics'}]
      },
      // ---- Guide step 9, "Prepare the Front Bumper" ----
      {
        id: 'base-bumper-inserts', ...FRONT_BUMPER, title: 'Inserts in the front bumper',
        bench: [bumper], view: {az: -120, el: -35},
        movers: move(bumperInserts, [0, 0, -14], 0, 0.15),
        text: ['Press two M3x4x5 heat set inserts into the two holes in the bottom face of the front bumper.'],
        notes: [{kind: 'tip', title: 'Insert size', text: 'LDO\'s guide names M3x6x5 heat set inserts for the front bumper. The CAD draws M3x4x5 inserts: 5 mm across and 4 mm long.'}]
      },
      {
        id: 'base-bumper-led', ...FRONT_BUMPER, title: 'Front LED PCB',
        bench: [bumper], view: {az: 60, el: 25},
        movers: move([ledPcb], [0, 30, 0]),
        text: ['Set the front LED PCB into the recess in the back of the front bumper, its two arms up.']
      },
      {
        id: 'base-bumper-led-screw', ...FRONT_BUMPER, title: 'LED PCB screw',
        bench: [bumper], view: {az: 60, el: 25},
        movers: auto([ledPcbScrew]),
        text: ['Fasten the PCB with one M2.5x10 BHCS through the hole in its middle.'],
        notes: [{kind: 'tip', title: 'Screw length', text: 'LDO\'s guide names an M2.5x6 BHCS for the front LED PCB. The CAD draws an M2.5x10 BHCS.'}, SCREWDRIVER]
      },
      // ---- Guide step 10, "Position Light Bar Brackets" ----
      {
        id: 'base-light-bracket-inserts', ...LIGHT_BAR_BRACKETS, title: 'Inserts in the rear bracket',
        bench: [bracketRear], view: {az: 50, el: 40},
        movers: move(bracketInserts, [0, 0, 14], 0, 0.15),
        text: ['Press two M2.5x4x3 heat set inserts into the two small holes at the back end of the rear light bar bracket, one on either side of the large hole.'],
        notes: [INSERT_SIZE]
      },
      {
        id: 'base-light-brackets', ...LIGHT_BAR_BRACKETS, title: 'Light bar brackets',
        view: FROM_ABOVE,
        movers: [...move([bracketFront], [0, 0, 60]), ...carried(move([bracketRear], [0, 0, 60], 0, 0, 0.3))],
        text: [
          'Lay the two light bar brackets on the base plate, along its centre line: the front bracket between the two motors, the rear bracket between the Z drive and the mainboard.',
          'The M3x8x7x10 standoffs stand in the large holes of the brackets.'
        ],
        notes: [
          {kind: 'check', title: 'Flush', text: 'Each standoff ends flush with the raised middle strip of its bracket.'},
          {kind: 'check', title: 'No wire underneath', text: 'No wire may be caught under a bracket.'}
        ]
      },
      // ---- Guide step 11, "Install Light Guide Strip" ----
      {
        id: 'base-light-guides', ...LIGHT_GUIDE, title: 'Light guide strips',
        view: {az: -70, el: 55}, focus: [bracketFront, bracketRear],
        movers: [],
        text: [
          'Peel the clear film off each light guide strip. The white film on its other sides stays on.',
          'Lay the strips on the light bar brackets, one on either side of the row of standoffs, the peeled side facing outward.',
          'Fasten the strips with M2.5x6 BHCS.'
        ],
        notes: [
          {kind: 'tip', title: 'Strips and screws not drawn', text: 'The CAD has neither the light guide strips nor their screws. LDO\'s picture shows two strips, each with one screw at its back end, where the two inserts of the rear light bar bracket are.'},
          SCREWDRIVER
        ],
        extras: [{name: 'Light guide strip', qty: 2, kind: 'misc'}, {name: 'M2.5x6 BHCS', qty: 2, kind: 'bolt'}]
      },
      // ---- Guide step 12, "Prepare Side Panels" ----
      ...walls.map(w => ({
        id: `base-panel-inserts-${w.side}`, ...SIDE_PANELS, title: `Inserts in the ${w.side} side panels`,
        bench: [w.front, w.back], view: {az: w.side === 'left' ? 0 : 180, el: 30},
        movers: [...move(w.topInserts, [0, 0, 20], 0, 0.1), ...move(w.bottomInserts, [0, 0, -20], 1, 0.1)],
        text: [
          `Press ten M2.5x4x3 heat set inserts into the two ${w.side} side panels: five into their top faces, and five into their bottom faces at the same places.`,
          `The front ${w.side} panel takes three on each face, the back ${w.side} panel two.`
        ],
        notes: [INSERT_SIZE]
      })),
      {
        id: 'base-grills', ...SIDE_PANELS, title: 'Grills',
        bench: sidePanels, view: INSIDE_THE_PANELS,
        movers: walls.flatMap(w => move(w.grills, along(w.inward, 30), 0, 0.15)),
        text: ['Press a large and a small fish bone grill into the two windows of each front side panel, from the inside.', 'A drop of glue holds each grill.'],
        notes: [
          {kind: 'tip', title: 'Two styles of grill', text: 'The grills come in two styles, fish bone and slanted, and either kind can be used. The CAD draws the fish bone grills.'},
          {kind: 'check', title: 'Which way round', text: 'The grills have a direction. Fit each one to agree with the direction of its fan, so that air can get in.'}
        ]
      },
      {
        id: 'base-fans', ...SIDE_PANELS, title: 'Fans',
        bench: sidePanels, view: INSIDE_THE_PANELS,
        movers: move(walls.map(w => w.fan), [0, 30, 0], 0, 0.2),
        text: [
          'Set a 2510 fan against the inside of each front side panel, between its two grills.',
          'The fan with the 180 mm wire goes on the front left panel, the fan with the 40 mm wire on the front right panel.',
          'LDO\'s pictures mark where the cable leaves each fan.'
        ]
      },
      {
        id: 'base-fan-screws', ...SIDE_PANELS, title: 'Fan screws',
        bench: sidePanels, view: INSIDE_THE_PANELS,
        movers: auto(walls.flatMap(w => w.fanScrews), 0, 0.15),
        text: ['Fasten each fan with two M2.5x14 BHCS.'],
        notes: [SCREWDRIVER]
      },
      // ---- Guide step 13, "Install the Power Switch" ----
      {
        id: 'base-power-switch', ...POWER_SWITCH, title: 'Power switch and inlet',
        bench: [leftWalls.back, leftWalls.front], view: {az: 150, el: 30}, focus: [leftWalls.back],
        movers: [],
        text: [
          'Take the nut off the power switch. Pass the cable and the body of the switch through a round hole in the back left side panel, then tighten the nut again.',
          'Fit the power inlet to the other round hole in the same way.'
        ],
        notes: [{kind: 'tip', title: 'Switch and inlet not drawn', text: 'The CAD has neither the power switch nor the power inlet. LDO\'s pictures put the switch in the hole nearer the front side panel and the inlet in the hole behind it, both from the outside, with their nuts on the inside.'}],
        extras: [{name: 'Power switch', qty: 1, kind: 'electronics'}, {name: 'Power inlet', qty: 1, kind: 'electronics'}]
      },
      {
        id: 'base-power-cables', ...POWER_SWITCH, title: 'Power cables',
        view: FROM_THE_TOP, focus: [switchPcb],
        movers: [],
        text: ['Plug the cable of the power switch and the cable of the power inlet into the switch PCB, as LDO\'s photo shows.'],
        notes: [{kind: 'tip', title: 'Which connector', text: 'In LDO\'s wiring diagram the power inlet goes to the screw terminal of the switch PCB, and the power switch to its white connector.'}]
      },
      // ---- Guide step 14, "Install the Heatset Inserts" ----
      {
        id: 'base-mid-panel-inserts', ...MID_PANEL_INSERTS, title: 'Inserts in the mid panels',
        bench: [midLeft, midRight], view: FROM_ABOVE,
        movers: move(midInserts, [0, 0, 20], 0, 0.2),
        text: [
          'Press one M2.5x4x3 heat set insert into the top face of each mid panel.',
          'The left mid panel takes it in the small ear beside its narrow arm, the right mid panel in the hole on its narrow arm.'
        ],
        notes: [INSERT_SIZE]
      },
      // ---- Guide step 15, "Install the Left Side & Mid Panel" ----
      {
        id: 'base-side-panels-left', ...LEFT_PANELS, title: 'Left side panels',
        view: FROM_THE_LEFT,
        movers: carried(move([leftWalls.front, leftWalls.back], [-90, 0, 0], 0, 0)),
        text: [
          'Bring the two left side panels up to the base plate from the left, onto its two left edges.',
          'The front panel runs from the front tip of the plate to its left corner, the back panel from that corner toward the Z drive.'
        ],
        notes: [{kind: 'tip', title: 'From the side', text: 'In the CAD the edge of the motor plate lies in a groove on the inside of the front side panel, so the panels cannot come straight down. The page brings them in from the side, where LDO\'s picture shows them.'}]
      },
      {
        id: 'base-side-panel-screws-left', ...LEFT_PANELS, title: 'Left side panel screws',
        view: FROM_BELOW_LEFT,
        movers: auto(leftWalls.screws, 0, 0.12),
        text: [
          'Fasten the left side panels with five M2.5x10 BHCS from below the base plate, into the heat set inserts in their bottom faces.',
          `The screws go ${sidePanelScrewsText}.`
        ],
        notes: [SEEN_FROM_BELOW, SCREWDRIVER]
      },
      {
        id: 'base-mid-panel-left', ...LEFT_PANELS, title: 'Left mid panel',
        view: FROM_THE_LEFT,
        movers: carried(move([midLeft], [0, 0, 70])),
        text: [
          'Lay the left mid panel on the printer, its wide end over motor A: the pulley and the two hex standoffs stand in its three round holes.',
          'Its narrow arm runs along the left of the light bar brackets, to the Z drive.'
        ]
      },
      {
        id: 'base-mid-panel-screws-left', ...LEFT_PANELS, title: 'Left mid panel screws',
        view: FROM_THE_LEFT,
        movers: auto(midLeftScrews, 0, 0.2),
        text: ['Fasten the left mid panel with two countersunk screws: an M3x6 FHCS in the front hole, in its wide end, and an M2.5x6 FHCS in the back hole, at the end of its arm.'],
        notes: [
          {kind: 'tip', title: 'Where the screws end', text: 'In the CAD the M3x6 FHCS ends in the motor plate, and the M2.5x6 FHCS in the M2.5 heat set insert on top of the Z drive main body.'},
          SCREWDRIVER
        ]
      },
      // ---- Guide step 16, "Install Left Upper Top Cover" ----
      {
        id: 'base-top-cover-left', ...LEFT_TOP_COVER, title: 'Left top cover',
        view: FROM_THE_LEFT,
        movers: move([leftTop.cover], [0, 0, 70]),
        text: ['Lay the left top cover on the left side panels and the left mid panel.', 'The pulley of motor A stands in the round notch at its front end.']
      },
      {
        id: 'base-top-cover-screws-left', ...LEFT_TOP_COVER, title: 'Left top cover screws',
        view: FROM_THE_LEFT,
        movers: auto(leftTop.screws, 0, 0.2),
        text: ['Fasten the cover with three screws: an M2.5x10 BHCS in each of the two holes near the side panels, and an M2.5x6 BHCS in the hole near the Z drive.'],
        notes: [
          {kind: 'tip', title: 'Where the screws end', text: 'In the CAD the two M2.5x10 BHCS end in top inserts of the side panels: at the back end of the back panel, and at the second place from the front of the front panel, where the screw passes through the mid panel. The M2.5x6 BHCS ends in the insert of the mid panel.'},
          SCREWDRIVER
        ]
      },
      {
        id: 'base-cornerstone-left', ...LEFT_TOP_COVER, title: 'Left panel cornerstone',
        view: FROM_THE_LEFT,
        movers: move([leftTop.cornerstone], [0, 0, 50]),
        text: ['Set the left panel cornerstone on the top cover, at the left corner of the printer.']
      },
      {
        id: 'base-cornerstone-screws-left', ...LEFT_TOP_COVER, title: 'Left cornerstone screws',
        view: FROM_THE_LEFT,
        movers: auto(leftTop.cornerScrews, 0, 0.2),
        text: ['Fasten the cornerstone with two M2.5x10 BHCS, through the top cover into the two inserts at the corner of the side panels.'],
        notes: [SCREWDRIVER]
      },
      // ---- Guide step 17, "Install the Idlers" ----
      ...idlerSteps(driveA, LEFT_IDLERS),
      // ---- Guide step 18, "Install the Linear Rail" ----
      {
        id: 'base-y-rail', ...LINEAR_RAIL, title: 'Linear rail',
        view: FROM_ABOVE,
        movers: move([yRail], [0, 0, 70]),
        text: ['Lay the linear rail on the four M3x8x7x10 standoffs, along the centre line of the printer.', 'Line up its holes with the standoffs.'],
        notes: [{kind: 'check', title: 'Is the rail greased?', text: 'From batch 2 on, the kit comes with greased rails. To tell, draw a clean cloth or a paper tissue lightly along the rail. Grease is there if the rail feels a little oily or carries a thin glossy film. If the rail looks dry and nothing comes off on the cloth, grease it before it goes on.'}]
      },
      {
        id: 'base-y-rail-screws', ...LINEAR_RAIL, title: 'Rail screws',
        view: FROM_ABOVE,
        movers: auto(yRailScrews, 0, 0.15),
        text: ['Fasten the rail with four M3x8 SHCS, in the four holes that lie over the standoffs.']
      },
      // ---- Guide step 19, "Install the Printed Tensioner Block" ----
      {
        id: 'base-tensioner-inserts', ...TENSIONER_BLOCK, title: 'Inserts in the tensioner block',
        bench: [tensioner], view: {az: -60, el: 35},
        movers: shoulders.flatMap((s, k) => move([s.insert], along(s.onto, 14), 0, 0, 0.2 * k)),
        text: ['Press an M3x5x6 heat set insert into each of the two top holes of the rear idler tensioner block, one in either sloping shoulder.'],
        notes: [{kind: 'tip', title: 'Insert size', text: 'LDO\'s guide writes the size as M3x6x5. The CAD names the insert M3x5x6: an M3 thread, 5 mm across and 6 mm long.'}]
      },
      {
        id: 'base-tensioner-idlers', ...TENSIONER_BLOCK, title: 'Idlers on the tensioner block',
        bench: [tensioner], view: {az: -60, el: 35},
        movers: [...shoulders.flatMap((s, k) => move([s.washer], along(s.onto, 25), 0, 0, 0.2 * k)), ...shoulders.flatMap((s, k) => move([s.idler], along(s.onto, 40), 1, 0, 0.2 * k))],
        text: ['Lay a 3x5x0.5 washer over each insert.', 'Set a 3mm idler on each washer.'],
        notes: [
          WASHER_SIZE,
          {kind: 'tip', title: 'Larger idlers', text: 'LDO\'s guide calls these idlers and the four on the motor plates 3mm idlers alike. The CAD draws these two larger: it names them Idler 9*20.2*5mm, and those on the motor plates Idler 9*17*5mm.'}
        ]
      },
      {
        id: 'base-tensioner-idler-screws', ...TENSIONER_BLOCK, title: 'Idler screws',
        bench: [tensioner], view: {az: -60, el: 35},
        movers: shoulders.flatMap((s, k) => move([s.screw], along(s.onto, 30), 0, 0, 0.2 * k)),
        text: ['Fasten each idler with an M3x12 wafer head screw, into its insert.']
      },
      {
        id: 'base-tensioner-standoff', ...TENSIONER_BLOCK, title: 'Hex standoff',
        bench: [tensioner], view: {az: -65, el: 25},
        movers: move([tensionerStandoff], [0, -25, 0]),
        text: ['Push an M3x6 hex female standoff into the hexagonal pocket in the middle of the block.'],
        notes: [{kind: 'tip', title: 'Which face', text: 'In the CAD the pocket opens in the face of the block that looks to the front of the printer, away from the Z joint base block.'}]
      },
      {
        id: 'base-tensioner', ...TENSIONER_BLOCK, title: 'Tensioner block',
        view: FROM_ABOVE,
        movers: carried(move([tensioner], [0, 0, 60])),
        text: ['Set the tensioner block on the back end of the linear rail: the rail runs in the slot in its underside, and the hex standoff looks to the front.']
      },
      // ---- Guide step 20, "Install the Right Side Panels" ----
      {
        id: 'base-cable-panel-inserts', ...RIGHT_PANELS, title: 'Inserts in the rear cable panel',
        bench: [cablePanel], view: {az: -40, el: 15},
        movers: [...move([cablePanelTopInsert], [0, 0, 20]), ...move([cablePanelFootInsert], [0, 0, -20], 0, 0, 0.2)],
        text: ['Press two M2.5x4x3 heat set inserts into the rear cable panel: one into the hole in its flat tab from above, one into the foot of the post under the tab from below.'],
        notes: [INSERT_SIZE]
      },
      {
        id: 'base-side-panels-right', ...RIGHT_PANELS, title: 'Right side panels',
        view: FROM_ABOVE,
        movers: carried(move([rightWalls.front, rightWalls.back, cablePanel], [90, 0, 0], 0, 0)),
        text: [
          'Bring the two right side panels up to the base plate from the right, onto its two right edges, as on the left.',
          'The rear cable panel stands at the back end of the back right panel, its post between that panel and the linear rail.'
        ],
        notes: [{kind: 'tip', title: 'From the side', text: 'In the CAD the edge of the motor plate lies in a groove of the front side panel here too, and the connectors of the mainboard reach into the openings of the back panel. The page brings the panels in from the side. LDO\'s picture shows them above the plate.'}]
      },
      {
        id: 'base-side-panel-screws-right', ...RIGHT_PANELS, title: 'Right side panel screws',
        view: FROM_BELOW,
        movers: auto([...rightWalls.screws, cablePanelScrew], 0, 0.12),
        text: [
          'Fasten the panels with six M2.5x10 BHCS from below the base plate.',
          `Five go into the bottom inserts of the side panels: ${sidePanelScrewsText}.`,
          'The sixth goes into the insert in the foot of the rear cable panel.'
        ],
        notes: [SEEN_FROM_BELOW, SCREWDRIVER]
      },
      // ---- Guide step 21, "Install the Right Mid Panel" ----
      {
        id: 'base-mid-panel-right', ...RIGHT_MID_PANEL, title: 'Right mid panel',
        view: FROM_ABOVE,
        movers: carried(move([midRight], [0, 0, 70])),
        text: [
          'Lay the right mid panel on the printer, its wide end over motor B: the pulley and the two hex standoffs stand in its three round holes.',
          'Its narrow arm runs along the right of the linear rail, to the rear cable panel.'
        ]
      },
      {
        id: 'base-mid-panel-screws-right', ...RIGHT_MID_PANEL, title: 'Right mid panel screws',
        view: FROM_ABOVE,
        movers: auto(midRightScrews, 0, 0.2),
        text: ['Fasten the right mid panel with two countersunk screws: an M3x6 FHCS in the front hole, in its wide end, and an M2.5x6 FHCS in the back hole, at the end of its arm.'],
        notes: [
          {kind: 'tip', title: 'Where the screws end', text: 'In the CAD the M3x6 FHCS ends in the motor plate, and the M2.5x6 FHCS in the top insert of the rear cable panel.'},
          SCREWDRIVER
        ]
      },
      // ---- Guide step 22, "Install the Right Upper Top Cover" ----
      {
        id: 'base-led-diffuser', ...RIGHT_TOP_COVER, title: 'LED diffuser cover',
        bench: [retainer], view: FROM_BELOW,
        movers: move([diffuser], [0, 0, -25]),
        text: ['Set the LED diffuser cover into the LED cluster retainer.']
      },
      {
        id: 'base-led-retainer', ...RIGHT_TOP_COVER, title: 'LED cluster retainer',
        bench: [rightTop.cover], view: FROM_BELOW,
        movers: carried(move([retainer], [0, 0, -45])),
        text: [
          'Put a little glue on the rim around the square window of the right top cover, on its underside. LDO\'s picture marks the rim in blue.',
          'Set the retainer with the diffuser on that rim.'
        ],
        notes: [{kind: 'tip', title: 'Seen from below', text: 'LDO\'s picture shows the top cover lying upside down. The page draws it the way it lies on the printer, and looks at it from below.'}]
      },
      {
        id: 'base-corner-nut', ...RIGHT_TOP_COVER, title: 'M6 hex nut',
        view: {az: -20, el: 45},
        movers: move([cornerNut], [0, 0, 35]),
        text: ['Lay an M6 hex nut into the hexagonal pocket at the right corner of the printer, where the two right side panels meet.']
      },
      {
        id: 'base-top-cover-right', ...RIGHT_TOP_COVER, title: 'Right top cover',
        view: FROM_ABOVE,
        movers: carried(move([rightTop.cover, retainer], [0, 0, 70], 0, 0)),
        text: ['Lay the right top cover on the right side panels and the right mid panel, the LED cluster retainer underneath.'],
        notes: [{kind: 'tip', title: 'Cover before cornerstone', text: 'LDO\'s guide names the panel cornerstone before the top cover. In the CAD, as in LDO\'s pictures, the cornerstone lies on the cover, so the page puts the cover on first.'}]
      },
      {
        id: 'base-top-cover-screws-right', ...RIGHT_TOP_COVER, title: 'Right top cover screws',
        view: FROM_ABOVE,
        movers: auto(rightTop.screws, 0, 0.2),
        text: ['Fasten the cover with three screws: an M2.5x6 BHCS in the middle hole, beside the linear rail, and an M2.5x10 BHCS in each of the two outer holes, one toward the front and one at the back.'],
        notes: [
          {kind: 'tip', title: 'Where the screws end', text: 'In the CAD the M2.5x6 BHCS ends in the insert of the mid panel. The two M2.5x10 BHCS end in top inserts of the side panels: at the back end of the back panel, and at the second place from the front of the front panel, where the screw passes through the mid panel.'},
          SCREWDRIVER
        ]
      },
      {
        id: 'base-cornerstone-right', ...RIGHT_TOP_COVER, title: 'Right panel cornerstone',
        view: {az: -20, el: 45},
        movers: move([rightTop.cornerstone], [0, 0, 50]),
        text: ['Set the right panel cornerstone on the top cover, at the right corner of the printer, over the M6 hex nut.']
      },
      {
        id: 'base-cornerstone-screws-right', ...RIGHT_TOP_COVER, title: 'Right cornerstone screws',
        view: {az: -20, el: 45},
        movers: auto(rightTop.cornerScrews, 0, 0.2),
        text: ['Fasten the cornerstone with two M2.5x10 BHCS, through the top cover into the two inserts at the corner of the side panels.'],
        notes: [SCREWDRIVER]
      },
      // ---- Guide step 23, "Install the Idlers" ----
      ...idlerSteps(driveB, RIGHT_IDLERS),
      // ---- Guide step 24, "Install the Front Bumper" ----
      {
        id: 'base-bumper', ...FRONT_BUMPER_ON, title: 'Front bumper',
        view: {az: -70, el: 30},
        movers: carried(move([bumper], [0, -60, 0])),
        text: ['Set the front bumper on the front tip of the base plate, between the front ends of the two front side panels.'],
        notes: [{kind: 'tip', title: 'From the front', text: 'In the CAD the front LED PCB on the back of the bumper reaches under the end of the linear rail. The bumper cannot come down from above, so the page slides it in from the front.'}]
      },
      {
        id: 'base-bumper-screws', ...FRONT_BUMPER_ON, title: 'Bumper screws',
        view: {az: -70, el: -35},
        movers: auto(bumperScrews, 0, 0.2),
        text: ['Fasten the bumper with two M3x8 BHCS from below the base plate, into its two heat set inserts.'],
        notes: [{kind: 'tip', title: 'Named M4x10 in the CAD', text: 'The CAD names these two screws M4x10 BHCS, like the three under the Z joint base block. It draws them as M3x8 BHCS, the screw LDO\'s guide uses here.'}]
      },
      // ---- Guide step 25, "Install the Y Axis Bumper Plate" ----
      {
        id: 'base-y-bumper-plate', ...BUMPER_PLATE, title: 'Y axis bumper plate',
        view: {az: -70, el: 40},
        movers: move([bumperPlate], [0, 0, 50]),
        text: ['Lay the front Y axis bumper plate across the front tip of the printer, in front of the two top covers and over the front bumper.'],
        notes: [{kind: 'tip', title: 'What it lies on', text: 'In the CAD the plate lies on the front ends of the two mid panels, level with the top covers. The CAD names it Front Stopper Plate.'}]
      },
      {
        id: 'base-y-bumper-plate-screws', ...BUMPER_PLATE, title: 'Bumper plate screws',
        view: {az: -70, el: 40},
        movers: auto(bumperPlateScrews, 0, 0.2),
        text: ['Fasten the plate with two M2.5x10 BHCS.'],
        notes: [
          {kind: 'tip', title: 'Where the screws end', text: 'In the CAD the two screws pass through the mid panels and end in the front-most top inserts of the two front side panels.'},
          SCREWDRIVER
        ]
      },
      // ---- Guide step 26, "Install the Z Joint Base Block" ----
      {
        id: 'base-z-joint-block', ...BASE_BLOCK, title: 'Z joint base block',
        view: FROM_THE_BACK,
        movers: move([baseBlock], [0, 60, 0]),
        text: ['Set the Z joint base block on the back tip of the base plate, its upright behind the tensioner block.'],
        notes: [{kind: 'tip', title: 'From behind', text: 'In the CAD the foot of the base block reaches under the end of the linear rail and under the tensioner block. The page slides the block in from behind.'}]
      },
      {
        id: 'base-z-joint-screw', ...BASE_BLOCK, title: 'Tensioner screw',
        view: FROM_THE_BACK,
        movers: auto([baseBlockScrew]),
        text: [
          'Join the base block to the tensioner block with an M3x25 SHCS: from behind through the upright of the base block, into the hex standoff in the tensioner block.',
          'Stop turning while the tensioner block still stands 4 mm clear of the base block.'
        ],
        notes: [
          {kind: 'check', title: '4 mm gap', text: 'A later step tensions the belts over this gap.'},
          {kind: 'tip', title: 'No gap in the CAD', text: 'The CAD draws the tensioner block against the base block, without the gap.'}
        ]
      },
      {
        id: 'base-z-joint-grease', ...BASE_BLOCK, title: 'Grease',
        view: {az: 10, el: 15}, focus: [baseBlock],
        movers: [],
        text: [
          'Grease both side faces of the base block in the area LDO\'s picture marks: the curved slot in each face, and the face around it.',
          'The faces may stay dry. The slots do need grease: it makes folding and unfolding the printer smoother.'
        ]
      },
      {
        id: 'base-z-joint-block-screws', ...BASE_BLOCK, title: 'Base block screws',
        view: {az: 50, el: -40},
        movers: auto(baseBlockScrews, 0, 0.15),
        text: ['Lay the base plate bottom up.', 'Fasten the base block with three M4x10 BHCS from below.'],
        notes: [SEEN_FROM_BELOW]
      },
      // ---- Guide step 27, "Install the Rubber Feet" ----
      {
        id: 'base-feet', ...RUBBER_FEET, title: 'Rubber feet',
        view: FROM_BELOW,
        movers: move(feet, [0, 0, -30], 0, 0.15),
        text: ['Hold a rubber foot under each of the four corners of the base plate: front, back, left and right.'],
        notes: [SEEN_FROM_BELOW]
      },
      {
        id: 'base-foot-screws', ...RUBBER_FEET, title: 'Foot screws',
        view: FROM_BELOW,
        movers: auto(footScrews, 0, 0.15),
        text: ['Put an M4x8x0.5 washer on each of four M4x6 BHCS.', 'Fasten each foot with one of them.'],
        notes: [
          {kind: 'tip', title: 'Washers not drawn', text: 'The CAD has no washers under the feet. LDO\'s picture shows one M4x8x0.5 washer on each screw, between its head and the foot.'},
          SEEN_FROM_BELOW
        ],
        extras: [{name: 'M4x8x0.5 washer', qty: 4, kind: 'washer'}]
      },
      // ---- Guide step 28, "Assembly Complete" ----
      {
        id: 'base-complete', ...COMPLETE, title: 'Base plate',
        view: FROM_ABOVE, focus: [plate, ...sidePanels, bumper, leftTop.cover, rightTop.cover, yRail, tensioner, baseBlock],
        movers: [],
        text: ['The base plate is assembled.']
      }
    ];
  }
};
