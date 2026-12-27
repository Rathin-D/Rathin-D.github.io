// ============================================================
// EDIT ME — who you are, your links, research themes and news.
// Text between backticks or quotes can be changed freely.
// ============================================================

window.PROFILE = {
  name: "Rathindra Nath Das",
  tagline: "Quantum dynamics, information and geometry",
  email: "rathin@mit.edu",
  position: "Postdoctoral researcher, MIT Center for Theoretical Physics and University of Würzburg",
  intro: [
    "I am a theoretical physicist working at the interface of quantum many-body physics, quantum information and gravity. My research focuses on quantum systems driven out of equilibrium, how they spread information, become chaotic and approach equilibrium, and on what quantum information reveals about the geometry of spacetime. I pursue these questions in condensed-matter and gravitational systems alike, and increasingly through machine learning, both as a tool for quantum physics and as a subject in its own right.",
    "I am a DAAD PRIME postdoctoral fellow at the MIT Center for Theoretical Physics, a Leinweber Institute, in the group of Hong Liu, jointly with the University of Würzburg and the Würzburg-Dresden Cluster of Excellence ctd.qmat, where I did my PhD with Johanna Erdmenger. I am also a Friend of IAIFI, the NSF AI Institute for Artificial Intelligence and Fundamental Interactions.",
  ],
  links: [
    { label: "MIT Physics", url: "https://physics.mit.edu/faculty/rathindra-das-nath/" },
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=8r2fob0AAAAJ&hl=en" },
    { label: "INSPIRE-HEP", url: "https://inspirehep.net/authors?q=Rathindra%20Nath%20Das" },
    { label: "ORCID", url: "https://orcid.org/0000-0002-4766-7705" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/rathindra-nath-das-phd-1a403a184/" },
    { label: "GitHub", url: "https://github.com/Rathin-D" },
    { label: "Email", url: "mailto:rathin@mit.edu" },
  ],
  // Your GoatCounter name, e.g. "rathin-d" for rathin-d.goatcounter.com. Empty means no counting.
  // Papers on INSPIRE that should never be listed here (arXiv numbers or exact titles).
  hiddenPapers: ["2008.03280", "2004.13058"],
  inspireQuery: "a Das, Rathindra Nath",
  goatcounter: "rathin",
  // Set to true to show the Photography and travel page in the menu.
  showPhotography: false,
  // Put your CV as a PDF at this path. The download button appears only when the file exists.
  cvPdf: "assets/Rathindra_Nath_Das_CV.pdf",
};

// Comments under thoughts use giscus, which stores them in GitHub Discussions.
// Fill in repoId and categoryId from https://giscus.app once the site is on GitHub.
window.COMMENTS = {
  repo: "Rathin-D/Rathin-D.github.io",
  repoId: "R_kgDOWPKmXQ",
  category: "Announcements",
  categoryId: "DIC_kwDOWPKmXc4DNOaq",
};

// The five lenses. "id" is used to tag papers in papers.js.
window.THEMES = [
  {
    id: "chaos",
    num: "01",
    title: "Schrödinger's Butterfly",
    sub: "quantum chaos",
    short: "How do we recognise chaos when a quantum particle has no trajectory to follow?",
    text: "Think of a ball on a billiard table. On some tables, a tiny change in how you hit the ball sends it along a completely different path. This extreme sensitivity is what physicists call chaos. It is often described as the butterfly effect, the idea that the flap of a butterfly's wings could, in principle, change the weather on the other side of the world. A quantum particle, however, is not a little ball but a spreading wave, and it has no single path we could follow. Its motion is governed by Schrödinger's equation, so the question becomes what the butterfly looks like in Schrödinger's world. How can we tell whether a quantum system is chaotic? It turns out that chaos leaves subtler fingerprints, for example in the way the allowed energies of the system keep their distance from one another, and in how quickly a state spreads out. I look for these fingerprints in very different places, from waves bouncing inside triangles to models of many interacting particles and spinning strings.",
  },
  {
    id: "complexity",
    num: "02",
    title: "Complexity as a Step Counter",
    sub: "krylov and spread complexity",
    short: "Build a staircase out of the directions the dynamics can reach, then count the steps a quantum state climbs.",
    text: "Picture a quantum state as a walker at the bottom of a staircase. As time passes, the rules of the system nudge the walker upwards, and each new step stands for a pattern the state has never shown before. If the walker stays near the bottom, the motion is simple and keeps coming back to where it started. If it climbs high and spreads over many steps, the system keeps creating new structure, which is a hallmark of chaos. The average step on which the walker stands is called spread complexity, and it works like a step counter for quantum motion. I use this step counter to study systems that are being watched or are losing energy, mixtures of quantum states, and even strings and black holes.",
  },
  {
    id: "time",
    num: "03",
    title: "Entanglement Across Time",
    sub: "timelike entanglement",
    short: "Entanglement usually links places. What does it mean for it to link moments?",
    text: "We usually think of entanglement as a link between two places, two particles far apart that still behave as a single object. Quantum mechanics also allows surprisingly strong links between two moments in the life of one system, stronger than any ordinary record of the past could explain. I study how to describe these links between moments in the same language we use for links between places. They turn out to reveal how a system treats its own past, for instance whether it quickly forgets where it started, as chaotic systems do, or keeps remembering it.",
  },
  {
    id: "geometry",
    num: "04",
    title: "Geometry from Qubits",
    sub: "gravity and geometry through quantum information",
    short: "Holography suggests that space itself is woven from quantum information.",
    text: "One of the most striking ideas in modern physics is holography. It suggests that a world with gravity can be described completely by a quantum system without gravity that lives on its boundary, a little like a flat hologram that stores a three-dimensional image. If this is right, then space itself is somehow built out of quantum information. I use quantities from quantum information, such as complexity, to ask how much of this geometry they capture, from patterns of tiles in curved space to black holes. I have also worked with experimentalists who imitate curved spacetime using light travelling through an array of coupled waveguides.",
  },
  {
    id: "learning",
    num: "05",
    title: "Teaching Machines Quantum Physics",
    sub: "learning quantum systems",
    short: "Can simple local learners reconstruct and protect large quantum devices?",
    text: "Today's quantum devices contain hundreds of qubits. Working out which state such a device is in, or keeping its information safe from errors, quickly becomes too much for one central computer. I explore a different strategy in which many small learners each look at only a small neighbourhood of the device, much like termites that build a mound without any blueprint. Working together, they can reconstruct the full quantum state or correct errors as they appear, and the same simple rule keeps working as the device grows larger.",
  },
];

// News on the home page. Newest first. Keep each item to one or two lines.
window.NEWS = [
  { date: "Feb 2027", until: "2027-03-01", img: "assets/img/ecf-2027-poster-thumb.webp", imgFull: "assets/img/ecf-2027-poster.webp", imgAlt: "Poster of the 31st European Career Fair at MIT", text: "<b>European Career Fair at MIT, February 25–28, 2027.</b> Student registration is now open, and everyone interested is welcome to join. As student outreach chair of the European Club at MIT, I am helping to organise it. <a href='https://euro-career.typeform.com/to/D8onCWEb?utm_source=personal_website#source=personal_website' target='_blank' rel='noopener'>Register here →</a>" },
  { date: "Dec 2026", text: "Two new papers under review, on <a href='paper-sqst.html'>stigmergic quantum state tomography</a> and on <a href='paper-qec.html'>quantum error correction with a learned local rule</a>." },
  { date: "Nov 2026", text: "Talk “Complexity beyond unitary evolution” at the <i>Open Quantum Universe</i> workshop at Penn State." },
  { date: "Oct 2026", text: "New paper on <a href='paper-lg.html'>exact operator bounds on Leggett–Garg violations</a>." },
  { date: "Aug 2026", text: "My journal club piece <a href='paper-nrp.html'>Complexity from minimal state spreading</a> appeared in Nature Reviews Physics." },
  { date: "Jun 2026", text: "Co-organised <a href='https://indico.yukawa.kyoto-u.ac.jp/event/86/' target='_blank' rel='noopener'><i>Quantum Thermalization, Hydrodynamics and Gravity</i></a> at the Yukawa Institute, Kyoto University." },
  { date: "Jun 2026", text: "Our photonic experiment <a href='paper-hyperbolic-exp.html'>observing hyperbolic spacetime dynamics</a> is on arXiv." },
  { date: "Jan 2026", text: "<a href='paper-purification.html'>Krylov complexity of purification</a> published in Physical Review Letters." },
  { date: "Nov 2025", text: "Started as a DAAD PRIME postdoctoral fellow at MIT and the University of Würzburg." },
  { date: "Aug 2025", text: "Completed my PhD at the University of Würzburg." },
];
