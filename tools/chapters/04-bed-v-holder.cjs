// ABOUTME: Chapter 04, Bed V Holder (LDO guide 4): the machined V holder with a sprung standoff under the end of
// ABOUTME: each arm, held by an M3x12 thumbscrew from above. Built on the bench, carried on by the final assembly.

const WIKI = 'https://wiki.positron3d.com/en/Printers/Positron/Assembly/04BedVHolder';

module.exports = {
  chapter: 'Bed V Holder',
  steps: ({pick, add, each, leaveOut, center, dist, meshVolume, auto, move, assemblies}) => {
    const BED = 'Bed Assembly:1/';
    const holder = add('vh-holder', 'Bed V holder', pick(new RegExp(BED + 'V Holder \\[CNC\\]'), 1), 'plate');

    // The CAD draws each retainer ring as two solids of one name: the ring, and the support printed into
    // its opening. The support is by far the smaller of the two, and it is removed before assembly.
    const ringSolids = pick(new RegExp(BED + 'bed_spring_retainer_ring'), 4).sort((a, b) => meshVolume(a) - meshVolume(b));
    leaveOut(ringSolids.slice(0, 2), 'the support printed into the opening of the bed spring retainer ring: removed before assembly');
    const rings = ringSolids.slice(2);

    // One standoff hangs under the end of each arm: the left one is 1, the right one 2.
    // `beside` takes the one of two solids the CAD names alike that sits at a standoff.
    const beside = (list, standoff) => [...list].sort((a, b) => dist(center(a), center(standoff)) - dist(center(b), center(standoff)))[0];
    const discScrews = pick(new RegExp(BED + 'M3x3 Disc Head Screw'), 2);
    const springs = pick(new RegExp(BED + 'Spring 1x8x10'), 2);
    const fromLeft = (a, b) => center(a)[0] - center(b)[0];
    const legs = pick(new RegExp(BED + 'M3x22 Standoff'), 2).sort(fromLeft).map((solid, k) => {
      const n = k + 1;
      const standoff = add(`vh-standoff-${n}`, 'M3x22 standoff', solid, 'standoff');
      return {
        standoff, solid,
        // The disc the standoff stands on. No step of the guide fits it: the standoff comes with it.
        discScrew: add(`vh-disc-screw-${n}`, 'M3x3 disc head screw', beside(discScrews, solid), 'bolt',
          {parent: standoff, note: 'LDO\'s guide shows the standoff supplied with this screw in its lower end. The Positron wiki lists it as an M3x3 wafer head screw.'}),
        ring: add(`vh-ring-${n}`, 'Bed spring retainer ring', beside(rings, solid), 'accent', {parent: standoff}),
        spring: add(`vh-spring-${n}`, '1x8x10 spring', beside(springs, solid), 'spring',
          {parent: standoff, note: 'Named after the CAD. The Positron wiki lists a 0.8x8x10 mm spring.'})
      };
    });
    const standoffs = legs.map(l => l.standoff);
    const thumbscrewSolids = pick(new RegExp(BED + 'Thumbscrew M3x12'), 2).sort(fromLeft);
    const thumbscrews = each('vh-thumbscrew', 'M3x12 thumbscrew', thumbscrewSolids, 'bolt', {parent: holder});

    const roots = [holder, ...standoffs];
    assemblies.vHolder = roots;

    // The standoffs are 205 mm apart under the V holder. On the bench the right one sits 30 mm from the left one.
    const sideBySide = {ids: [standoffs[1]], vec: [Math.round(30 - (center(legs[1].solid)[0] - center(legs[0].solid)[0])), 0, 0]};

    return [
      {
        id: 'vh-standoffs', section: 'Assemble the Standoffs', title: 'Rings and springs', guideSection: 2, guideSteps: [1],
        bench: [...standoffs, ...legs.map(l => l.discScrew)], shift: sideBySide, view: {az: -80, el: 20},
        movers: [...move(legs.map(l => l.ring), [0, 0, 30], 0, 0.15), ...move(legs.map(l => l.spring), [0, 0, 50], 1, 0.15)],
        text: [
          'Unscrew the M3x12 thumbscrew from each of the two standoffs. Keep the thumbscrews for the next step.',
          'Slide a bed spring retainer ring onto each standoff, wide side first.',
          'Slide a spring onto each standoff.'
        ],
        notes: [
          {
            kind: 'tip', title: 'Supplied assembled',
            text: 'LDO\'s guide shows each standoff supplied with a thumbscrew in its upper end and the disc head screw in its lower end. The page starts with the thumbscrews out.'
          },
          {
            kind: 'tip', title: 'Disc head screw',
            text: 'LDO\'s guide leaves the M3x3 disc head screw in the standoff and does not name it. The Positron wiki screws it in before the ring goes on:',
            link: WIKI
          },
          {
            kind: 'tip', title: 'Support not drawn',
            text: 'The CAD holds the support printed into the opening of each retainer ring as a solid of its own. LDO\'s parts list has it removed, so the page leaves it out.'
          }
        ]
      },
      {
        id: 'vh-thumbscrews', section: 'Install the Thumbscrews', title: 'Thumbscrews', guideSection: 2, guideSteps: [2],
        bench: [holder], view: {az: -120, el: 35},
        movers: auto(thumbscrews, 0, 0.15),
        text: ['Put an M3x12 thumbscrew through the hole at the end of each arm of the bed V holder.'],
        notes: [{
          kind: 'check', title: 'Ridges down',
          text: 'The ridged side of the V holder is its underside: the heads of the thumbscrews sit on the other side. In the CAD the ridges are at the corner of the V.'
        }]
      },
      {
        id: 'vh-fasten', section: 'Fasten the Standoffs', title: 'Standoffs', guideSection: 2, guideSteps: [3],
        bench: [holder], view: {az: -120, el: 12},
        movers: move(standoffs, [0, 0, -45], 0, 0.15).map(m => ({...m, again: true})),
        text: [
          'Fit the free end of each assembled standoff into the pocket under a thumbscrew.',
          'Tighten the thumbscrews into the standoffs.'
        ],
        notes: [{kind: 'check', title: 'Openings inward', text: 'The opening of each retainer ring faces the other ring.'}]
      },
      {
        id: 'vh-complete', section: 'Assembly Complete', title: 'Bed V holder', guideSection: 2, guideSteps: [4],
        bench: roots, view: {az: -120, el: 20}, focus: roots,
        movers: [],
        text: ['The bed V holder is assembled.']
      }
    ];
  }
};
