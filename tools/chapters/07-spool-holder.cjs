// ABOUTME: Chapter 07, Spool Holder (LDO guide 7): two portable spool holders, each an arm (part B) with a
// ABOUTME: 605ZZ bearing at either end, held by part A and part C. Built on the bench, beside the printer.

module.exports = {
  chapter: 'Spool Holder',
  steps: ({pick, add, each, meshVolume, move, assemblies}) => {
    // The CAD names the three printed bodies of a holder alike. Their volumes tell them apart:
    // part A is the small cap, part C the cap with the tail, part B the arm.
    const holder = (n, re, outward) => {
      const [a, c, b] = pick(new RegExp(re + '/PV3 Portable Spool Holder \\[3DP\\]'), 3).sort((p, q) => meshVolume(p) - meshVolume(q));
      const arm = add(`spool-b-${n}`, 'Spool holder part B', b, 'primary');
      return {
        arm, outward,
        bearings: each(`spool-bearing-${n}`, '605ZZ bearing', pick(new RegExp(re + '/605-ZZ'), 2), 'bearing', {parent: arm}),
        caps: [add(`spool-a-${n}`, 'Spool holder part A', a, 'accent', {parent: arm}), add(`spool-c-${n}`, 'Spool holder part C', c, 'accent', {parent: arm})]
      };
    };
    // The caps of the two holders face away from each other, along y.
    const holders = [
      holder(1, 'Spool Holders:1/PV3 Portable Spool Holder \\[3DP\\] v2 \\(1\\)\\.step\\(Mirror\\):1', -1),
      holder(2, 'Spool Holders:1/PV3 Portable Spool Holder \\[3DP\\] v2\\.step:1', 1)
    ];
    const arms = holders.map(h => h.arm);
    assemblies.spoolHolders = arms;
    const FROM_ABOVE = {az: -65, el: 55};

    return [
      {
        id: 'spool-bearings', section: 'Assemble the Spool Holder', title: 'Bearings', guideSection: 2, guideSteps: [1],
        bench: arms, view: FROM_ABOVE,
        movers: holders.flatMap(h => move(h.bearings, [0, 30 * h.outward, 0], 0, 0.15)),
        text: ['Set a 605ZZ bearing on the pin at each end of spool holder part B.', 'Prepare two spool holders.']
      },
      {
        id: 'spool-caps', section: 'Assemble the Spool Holder', title: 'Parts A and C', guideSection: 2, guideSteps: [1],
        bench: arms, view: FROM_ABOVE,
        movers: holders.flatMap(h => move(h.caps, [0, 45 * h.outward, 0], 0, 0.15)),
        text: ['Fit part A over one bearing and part C over the other.', 'Fasten each with an M3x10 FHCS.'],
        notes: [{kind: 'tip', title: 'Screws not drawn', text: 'The CAD has no screws in the spool holders. LDO\'s guide fastens part A and part C with one M3x10 FHCS each.'}],
        extras: [{name: 'M3x10 FHCS', qty: 4, kind: 'bolt'}]
      },
      {
        id: 'spool-complete', section: 'Assembly Complete', title: 'Two spool holders', guideSection: 2, guideSteps: [2],
        bench: arms, view: FROM_ABOVE, focus: arms,
        movers: [],
        text: ['Both spool holders are assembled.']
      }
    ];
  }
};
