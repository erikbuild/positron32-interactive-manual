// ABOUTME: Tests which CAD names count as hardware and which product-tree paths as bought-in assemblies,
// ABOUTME: with names taken from the Positron V3.2.2 export. Both kinds get their meshes simplified.

const test = require('node:test');
const assert = require('node:assert/strict');
const {isHardware, isBoughtIn} = require('../tools/hardware-names.cjs');

const HARDWARE = [
  'M2.5x6 FHCS v2.step:1', 'M2.5x6  BHCS v1.step:1', 'Screw, SHCS M2.5x4:1', 'M3x24 BHCS :1', 'M1.6x16 SHCS v3.step:1',
  'M2.5x14 Wafer Head v1.step:1', 'M3 Wafer Head (1):1', 'M3x3 Disc Head Screw (10x0.8mm):1', 'M2x10 Self-tapping Screw v1:1',
  'Thumbscrew M3x12:1', 'M3 Thumb Screw:1', 'Thumbscrew M6x17 [CNC]:1', 'Thumb Screw Main body Z axis M6:1',
  'Heatset Insert, Brass, M2.5x4x3 v1 (29).step:1', 'M2.5x4x3 Heatset Insert Brass:1', 'M3x4x5 Heat Set Insert Brass:1', 'M3 Threaded Insert v1 (1):1',
  'M3 Roll-in T-Nut:1', 'M3 Nut v1.step:1', 'M4 Nut v1:1', 'M6 Nut v1.step:1', 'M3 Nylock v1.step:1',
  'M3x4.7x12 Standoff, Steel:1', 'Standoff H4.75*M3*5+6 (1):1', 'M2.5x4+5 Standoff:1', 'M3x22 Standoff:1', 'Motor Drive Standoff  [CNC] v14 (1).step:1', 'Y Axis Standoff [CNC]:1',
  '693-ZZ v2.step:1', '603-ZZ (1):1', '605-ZZ:1', 'MF148ZZ:1', 'MR85ZZ Bearing:1', '5972K501_Ball Bearing:1',
  'Spring 1x8x10:1', '0.7*5*50 Spring:1', 'BMG Spring:1', '0.7x5x10MM 弹簧 v1:1', '6MM钢珠 v2:1',
  'M3*5 Threaded Dowel GB878 v1.step:1', 'Washer 5*3*0.5 (2):1', 'M3x10x0.5 Washer v2.step:1', 'Nylon Washer:1',
  'Idler 9*17*5mm [CNC] (2):1', 'Z Idler (Z惰轮) v2.step:1', 'Z Idler:1', 'Pulley 2GT 20T 5x3mm:1', 'GT2 Pulley Low profile 20T:1',
  'Molded spur gear 27 teeth:1', 'Molded Gear Housing (65 teeth):1', 'Planetary_Gear:1', 'MotorGear:1', 'FlyGear:1',
  'Shaft 4x16:1', 'Spider Shaft [CNC]:1', 'Silicone Feet:1'
];

const NOT_HARDWARE = [
  'Extruder Main Body [3DP]:1', 'Z_ENDSTOP_Extruder Motor Plate [3DP]:1', 'Rear Idler Tensioner Block [3DP]:1', 'Toolhead Belt Retainer Block (皮带固定块)[3DP] v10.step:1',
  'Z Motor Bracket [3DP]:1', 'Z Drive Outer Housing [3DP]:1', 'Bowden Guide [3DP] v12.step:1',
  'Base Plate [CNC]:1', 'AB Motor Plate [CNC]:1', 'Front Stopper Plate [CNC]:1', 'Z Joint Left Plate [CNC] v5.step:1', 'Toolhead Bottom Plate (打印头底板)[CNC] v37.step:1',
  'Z Top Idler Block [CNC]:1', 'Z Carriage Block [CNC]:1', 'Z Joint Base Block [CNC]:1', 'V Holder [CNC]:1',
  '1030 extruded aluminum.step:1', 'Side Panel Front Left:1', 'Top Cover Left:1', 'mid_panel_left:1',
  'bed_spring_retainer_ring:1', 'z_pcb_spacer:1', 'z_endstop_shim:1', 'Pivot:1', 'Z_Tension_Stop:1', 'Ziptie Anchor:1', '=>[0:1:1:114]'
];

const ROOT = 'Positron V3.2.2 Clean v22/';
const BOUGHT_IN = [
  'Base Unit Assembly:1/Base Unit Electronics:1/PV3 Mainboard:1/C12.step:1/C_0402_1005Metric_3.step:1',
  'Touchscreen Assembly:1/Touch Panel PCB Flat Top:1/R5 (1).step:1/R0402:1',
  'Toolhead Assembly:1/PV3 Toolhead PCB V1.4_20230511 v1.step:1/Board.step:1',
  'Base Unit Assembly:1/Base Unit Electronics:1/PV3 Switch PCB Ver1.0_20231026:1/Board3.step:1',
  'Bed Assembly:1/Z Carriage PCB V1.4:1/P1:1/ContactMW.step:1',
  'Bed Assembly:1/Glass Bed:1/LDO Positron Glass Plate PCB:1/Pad.step:1',
  'Base Unit Assembly:1/Front Bumper LED Assembly:1/Front LED PCB:1',
  'Motion Assembly:1/B Drive Assembly:1/LDO-42STH20-1004ASH:1/Stator.step:1',
  'Motion Assembly:1/Z Drive Assembly:1/LDO-36STH17-1004AHG.step:1/LDO Stepper (1).step:1/Component143.step:1',
  'Extruder BETA v1.1:1/Extruder:1/Extruder Hardware:1/LDO-36STH20-1004AHG v1:1',
  'Toolhead Assembly:1/5015 Blower Fan v5.step:1/P-REXZ_v285_turbine v1.step:1',
  'Base Unit Assembly:1/Base Unit Electronics:1/2510 Axial Fan:1/=>[0:1:1:1196]',
  'Toolhead Assembly:1/Hotend Assembly（热端装配体） v8.step:1/Hotend Heatsink (热端散热器)[CNC] v2.step:1',
  'Motion Assembly:1/XY Axis Assembly:1/MGN12C-235:1/MGN12C1R300ZFCM:1',
  'Motion Assembly:1/XY Axis Assembly:1/MGN9C-227:1/MGN9 rail v2.step:1',
  'Z-Axis Assembly:1/Linear Rail MGW9C:1/MGW9C:1',
  'Extruder BETA v1.1:1/Extruder:1/Extruder Hardware:1/ECAS:1/Release clip (9):1',
  'Extruder BETA v1.1:1/Extruder:1/Extruder Hardware:1/Endstop:1/限位开关.step:1',
  'Motion Assembly:1/Z Drive Assembly:1/MF148ZZ Bearing:1/_MR148ZZ Ball (1)_1.step:1',
  'Touchscreen Assembly:1/Display:1'
].map(p => ROOT + p);

const NOT_BOUGHT_IN = [
  'Extruder BETA v1.1:1/Extruder:1/Extruder Printed:1/Extruder Main Body [3DP]:1',
  'Extruder BETA v1.1:1/Extruder:1/Extruder Printed:1/Z_ENDSTOP_Extruder Motor Plate [3DP]:1',
  'Z-Axis Assembly:1/z_endstop_shim:1',
  'Base Unit Assembly:1/Base Plate:1/Base Plate [CNC]:1',
  'Base Unit Assembly:1/switch_pcb_mount:1/=>[0:1:1:1219]',
  'Base Unit Assembly:1/Base Unit Electronics:1/LED Cluster Assembly:1/LED Cluster Retainer [3DP] v6.step:1',
  'Touchscreen Assembly:1/Touch Enclosure Flat Top [3DP]:1',
  'Bed Assembly:1/z_pcb_spacer:1'
].map(p => ROOT + p);

test('screws, inserts, nuts, standoffs, bearings, springs, idlers and gears are hardware', () => {
  assert.deepEqual(HARDWARE.filter(name => !isHardware(name)), []);
});

test('printed parts, machined plates and blocks, the extrusion and the panels are not hardware', () => {
  assert.deepEqual(NOT_HARDWARE.filter(name => isHardware(name)), []);
});

test('circuit boards, motors, fans, the hotend, rails, couplers and switches are bought-in assemblies', () => {
  assert.deepEqual(BOUGHT_IN.filter(path => !isBoughtIn(path)), []);
});

test('a printed or machined part is not a bought-in assembly, whatever its name mentions', () => {
  assert.deepEqual(NOT_BOUGHT_IN.filter(path => isBoughtIn(path)), []);
});
