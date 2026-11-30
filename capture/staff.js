// staff.js — renders the melody's eight notes on a five-line staff,
// the same convention as the SYMPHONY Songbook (site/songbook.js),
// drawn taller so the phrase reads at a glance.
(function () {
  // Canonical derivation (site/melody.js): keccak-256 of the address
  // bytes; note i = SCALE[b[i] mod 10]; b[8+i] odd = 1 beat, even = 0.5.
  const SCALE = [
    ["C4", 60], ["D4", 62], ["E4", 64], ["G4", 67], ["A4", 69],
    ["C5", 72], ["D5", 74], ["E5", 76], ["G5", 79], ["A5", 81],
  ];
  const PC_STEP = { 0: 0, 2: 1, 4: 2, 5: 3, 7: 4, 9: 5, 11: 6 };
  function stepOf(midi) {
    const pc = ((midi % 12) + 12) % 12;
    const oct = Math.floor(midi / 12) - 1;
    return (oct - 4) * 7 + PC_STEP[pc];
  }
  const Y = (step) => 92 - step * 6.5;

  // The entry's registrant: Prelude sheet #101, holder kou4.ai.
  const NOTES = [
    { name: "E5", midi: 76, beats: 1 },
    { name: "G4", midi: 67, beats: 0.5 },
    { name: "A5", midi: 81, beats: 1 },
    { name: "C5", midi: 72, beats: 1 },
    { name: "E5", midi: 76, beats: 1 },
    { name: "G5", midi: 79, beats: 1 },
    { name: "A4", midi: 69, beats: 0.5 },
    { name: "D5", midi: 74, beats: 1 },
  ];

  function staffSvg(notes) {
    const W = 720, H = 110;
    let out = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" aria-hidden="true" preserveAspectRatio="none">`;
    for (const s of [2, 4, 6, 8, 10]) {
      out += `<line x1="4" y1="${Y(s)}" x2="${W - 4}" y2="${Y(s)}" stroke="#3d4f8a" stroke-width="1.4"/>`;
    }
    out += `<line x1="${W - 12}" y1="${Y(10)}" x2="${W - 12}" y2="${Y(2)}" stroke="#e8e6df" stroke-width="1.6"/>`;
    out += `<rect x="${W - 8}" y="${Y(10)}" width="4.6" height="${Y(2) - Y(10)}" fill="#e8e6df"/>`;
    notes.forEach((n, i) => {
      const step = stepOf(n.midi);
      const x = 34 + i * 92;
      const y = Y(step);
      if (step <= 0) out += `<line x1="${x - 13}" y1="${Y(0)}" x2="${x + 13}" y2="${Y(0)}" stroke="#3d4f8a" stroke-width="1.4"/>`;
      if (step >= 12) out += `<line x1="${x - 13}" y1="${Y(12)}" x2="${x + 13}" y2="${Y(12)}" stroke="#3d4f8a" stroke-width="1.4"/>`;
      const up = step <= 5;
      const sx = up ? x + 6 : x - 6;
      const sy = up ? y - 34 : y + 34;
      out += `<line x1="${sx}" y1="${y}" x2="${sx}" y2="${sy}" stroke="#e8e6df" stroke-width="1.8"/>`;
      if (n.beats === 0.5) {
        const dir = up ? 1 : -1;
        out += `<path d="M ${sx} ${sy} q 12 ${5 * dir} 10 ${18 * dir} q -1 -10 -10 -13 Z" fill="#e8e6df"/>`;
      }
      out += `<ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="#f0d47a" transform="rotate(-18 ${x} ${y})"/>`;
    });
    return out;
  }

  const el = document.getElementById("staff");
  if (el) el.innerHTML = staffSvg(NOTES);
})();
