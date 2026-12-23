// ABOUTME: Says which solids of the Positron CAD are hardware (by the name of the placed solid) and which
// ABOUTME: are part of a bought-in assembly (by the path in the product tree). Both get simplified meshes.

// Screws, inserts, nuts, standoffs, bearings, springs, idlers, pulleys and gears.
const HARDWARE = /Heat ?set|Threaded Insert|SHCS|BHCS|FHCS|Wafer Head|Disc Head|Self-tapping|Thumb ?screw|T-Nut|\bNut\b|Nylock|Washer|Standoff|Dowel|Spring|弹簧|钢珠|Shaft|Idler|Pulley|Gear|\d-?ZZ|Ball Bearing|Silicone Feet/i;
// Printed and machined parts keep their detail, also where their name mentions hardware
// ("Rear Idler Tensioner Block [3DP]", "Z Top Idler Block [CNC]", "bed_spring_retainer_ring").
const SHAPED = /\[3DP\]|Block|Plate\b|retainer/i;
// Assemblies the CAD models down to the component: circuit boards, motors, fans, the hotend,
// linear rails, the bowden coupler, the endstop switch, a bearing drawn with its balls.
const BOUGHT_IN = /PCB|Mainboard|Display|Blower Fan|Axial Fan|Hotend Assembly|ECAS|Endstop|LDO-\d\dSTH|MGN\d|MGW9|MF148ZZ Bearing/;

module.exports = {
  isHardware: name => HARDWARE.test(name) && !SHAPED.test(name),
  isBoughtIn: path => BOUGHT_IN.test(path)
};
