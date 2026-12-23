// ABOUTME: LDO's ten Positron V3.2 assembly guides as read on 2026-12-23: number, title, address,
// ABOUTME: and the sections of each with their number of steps. A chapter of the manual is one guide.
//
// A step of the manual cites a section of its chapter's guide by number (the first section is 1,
// which is also the page's anchor #section-1) and step numbers within that section. Section
// titles are as LDO prints them.
const guide = (number, title, slug, ...sections) => ({number, title, url: `https://ldomotion.com/guides/${slug}`, sections: sections.map(([title, steps]) => ({title, steps}))});

module.exports = [
  guide(1, 'Extruder', '1---positron-v32---extruder', ['Parts to Print', 2], ['Installation', 9]),
  guide(2, 'Z Column', '2---positron-v32---z-column', ['Parts to Print', 2], ['Installation', 14]),
  guide(3, 'Z Drive', '3---positron-v32---z-drive', ['Parts to Print', 2], ['Installation', 8]),
  guide(4, 'Bed V Holder', '4---positron-v32---bed-v-holder', ['Parts to print', 1], ['Installation', 4]),
  guide(5, 'Touch Panel', '5---positron-v32---touch-panel', ['Parts to Print', 2], ['Installation', 5]),
  guide(6, 'Toolhead', '6---positron-v32---toolhead', ['Parts to Print', 2], ['Installation', 4]),
  guide(7, 'Spool Holder', '7---positron-v32---spool-holder', ['Parts to Print', 1], ['Installation', 2]),
  guide(8, 'Base Plate', '8---positron-v32---base-plate', ['Parts to Print', 1], ['Installation', 28]),
  guide(9, 'Final Assembly', '9---positron-v32---final-assembly', ['Parts to Print', 2], ['Installation', 16]),
  guide(10, 'Folding', '10---positron-v32---folding', ['Instructions', 11])
];
