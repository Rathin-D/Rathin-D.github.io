// ============================================================
// EDIT ME — your CV. Each list is newest first.
// For talks, "lat" and "lon" place the dot on the world map.
// ============================================================

window.CV = {
  positions: [
    { what: "Postdoctoral researcher, MIT Center for Theoretical Physics", where: "Massachusetts Institute of Technology, USA · group of Hong Liu", when: "Nov 2025 – present" },
    { what: "Postdoctoral researcher, Theoretical Physics", where: "Julius-Maximilians-Universität Würzburg, Germany · group of Johanna Erdmenger", when: "Nov 2025 – present" },
    { what: "Friend of IAIFI", where: "NSF AI Institute for Artificial Intelligence and Fundamental Interactions, MIT, USA", when: "Sep 2026 – present" },
    { what: "Postdoctoral researcher, Particle Physics and Astrophysics", where: "Weizmann Institute of Science, Israel · group of Micha Berkooz", when: "Sep 2025 – Mar 2026" },
  ],
  skills: [
    { what: "Machine learning for quantum systems", detail: "Learned local decoders for scalable quantum error correction, and quantum state tomography with many cooperating learning agents." },
    { what: "Numerical methods", detail: "Krylov and Lanczos methods, exact diagonalisation and large-scale simulations on computing clusters, in Mathematica and Python." },
    { what: "Quantum information and interacting many-body dynamics", detail: "Quantum chaos, spectral statistics, random matrix theory, out-of-time-order correlators, quantum complexity and quantum learning." },
    { what: "Open and monitored quantum systems", detail: "Measurement-induced and non-Hermitian dynamics, mixed states and purification schemes." },
  ],
  education: [
    { what: "PhD in Theoretical Physics", where: "Universität Würzburg · thesis “Quantum correlations and complexity: from spin chains to holography” · advisor Johanna Erdmenger", when: "2021 – 2025" },
    { what: "MSc in Physics", where: "Indian Institute of Technology Bombay · thesis on entanglement entropy, renormalisation and holography · advisor Urjit Yajnik", when: "2019 – 2021" },
    { what: "BSc in Physics", where: "University of Calcutta · thesis on coherence and path indistinguishability · advisor Sobhan Kumar Sounda", when: "2016 – 2019" },
  ],
  fellowships: [
    { what: "DAAD PRIME Fellowship", detail: "About EUR 145,000 over 18 months for research at the Weizmann Institute and MIT, with reintegration at Würzburg. 12 % success rate across all disciplines.", when: "2025 – 2027" },
    { what: "DAAD Doctoral Fellowship", detail: "Fully funded four-year fellowship for PhD research at Würzburg, about EUR 70,000 in total.", when: "2021 – 2025" },
    { what: "INSPIRE Scholarship for Higher Education", detail: "Department of Science and Technology, India, for ranking in the top 1 % of the higher-secondary examinations. INR 800,000 over five years for bachelor’s and master’s studies.", when: "2016 – 2021" },
  ],
  grants: [
    { what: "ctd.qmat Cluster of Excellence grant", detail: "EUR 2,000 for a research visit to the group of Tadashi Takayanagi, Yukawa Institute, Kyoto.", when: "May 2026" },
    { what: "COST Action short-term scientific mission", detail: "EUR 2,850 for an international research visit coordinated with Saskia Demulder.", when: "Feb 2026" },
    { what: "ct.qmat Cluster of Excellence grant", detail: "EUR 2,000 for a research visit to the group of Tadashi Takayanagi, Yukawa Institute, Kyoto.", when: "Apr 2025" },
  ],
  awards: [
    { what: "Best poster award", detail: "CT.QMAT24 international conference, Dresden, for “Chaos and integrability in triangular billiards”, among 98 posters.", when: "Sep 2024" },
    { what: "Best poster award", detail: "ct.qmat Cluster Retreat, Weimar, for “Krylov space probes of non-Hermitian dynamics”, among 53 posters.", when: "Mar 2024" },
    { what: "Best seminar award", detail: "Ramakrishna Mission Residential College, Narendrapur, first among 23 seminar presentations.", when: "Apr 2019" },
    { what: "Dr. B. R. Ambedkar Medha Puraskar", detail: "Government of West Bengal, for the secondary examination.", when: "2014" },
  ],
  organised: [
    { what: "Chaos, Information, and Gravity: The Next Quantum Frontiers", detail: "One-week COST-funded international conference, University of Ljubljana, Slovenia. Organising team secured EUR 13,000.", when: "2027" },
    { what: "<a href='https://indico.yukawa.kyoto-u.ac.jp/event/86/' target='_blank' rel='noopener'>Quantum Thermalization, Hydrodynamics and Gravity</a>", detail: "Yukawa Institute for Theoretical Physics, Kyoto University, Japan. Organising team secured JPY 2,500,000.", when: "Jun 2026" },
  ],
  // country shown after each talk's venue, by city
  country: { "State College": "USA", "Mainz": "Germany", "Kyoto": "Japan", "Würzburg": "Germany", "Kolkata": "India", "Beer Sheva": "Israel", "Luxembourg": "Luxembourg", "Ljubljana": "Slovenia", "Berlin": "Germany", "Hamburg": "Germany", "Dresden": "Germany", "Kraków": "Poland", "Waterloo": "Canada", "Berkeley": "USA", "Pasadena": "USA", "Cambridge MA": "USA", "Weimar": "Germany", "Porto": "Portugal", "Amherst": "USA", "Netherlands": "Netherlands" },
  // kind: "talk" or "poster"; top: true marks the selected talks shown before "show all"
  talks: [
    { date: "Nov 2026", title: "Complexity beyond unitary evolution", venue: "Open Quantum Universe workshop, Pennsylvania State University", city: "State College", lat: 40.79, lon: -77.86, kind: "talk", top: true },
    { date: "Jun 2026", title: "Entanglement in time, a quasiprobability perspective", venue: "Quantum Chaos and Holography, Mainz Institute for Theoretical Physics", city: "Mainz", lat: 50.0, lon: 8.27, kind: "talk", top: true },
    { date: "May 2026", title: "Entanglement in time, a quasiprobability perspective", venue: "Holography and Quantum Information, Yukawa Institute, Kyoto", city: "Kyoto", lat: 35.03, lon: 135.78, kind: "talk" },
    { date: "Apr 2026", title: "Entanglement in time, a quasiprobability perspective", venue: "Group seminar, Theoretical Physics III, Universität Würzburg", city: "Würzburg", lat: 49.79, lon: 9.95, kind: "talk" },
    { date: "Apr 2026", title: "Entanglement in time, a quasiprobability perspective", venue: "Presidency University", city: "Kolkata", lat: 22.57, lon: 88.36, kind: "talk" },
    { date: "Jan 2026", title: "Timelike entanglement, from spectral chaos to eigenvector ergodicity", venue: "Ben-Gurion University of the Negev", city: "Beer Sheva", lat: 31.26, lon: 34.8, kind: "talk", top: true },
    { date: "May 2025", title: "Spread complexity for the planar limit of holography", venue: "Black Holes, Quantum Chaos, and Quantum Information", country: "Japan", city: "", lat: null, lon: null, kind: "poster" },
    { date: "May 2025", title: "Complexity in Krylov space, qubits, purifications and rotating strings", venue: "Yukawa Institute for Theoretical Physics, Kyoto", city: "Kyoto", lat: 35.03, lon: 135.78, kind: "talk", top: true },
    { date: "Nov 2024", title: "Krylov state complexity in non-Hermitian systems", venue: "University of Luxembourg", city: "Luxembourg", lat: 49.61, lon: 6.13, kind: "talk", top: true },
    { date: "Nov 2024", title: "Quantum chaos and complexity in Krylov space", venue: "University of Ljubljana", city: "Ljubljana", lat: 46.05, lon: 14.51, kind: "talk" },
    { date: "Oct 2024", title: "Complexity in Krylov space", venue: "Technische Universität Berlin", city: "Berlin", lat: 52.52, lon: 13.4, kind: "talk" },
    { date: "Sep 2024", title: "Quantum chaos and complexity in triangular billiard systems", venue: "New Perspectives in Conformal Field Theory and Gravity, DESY", city: "Hamburg", lat: 53.55, lon: 9.99, kind: "talk", top: true },
    { date: "Sep 2024", title: "Chaos and integrability in triangular billiards", venue: "CT.QMAT24 International Conference, Dresden · best poster award", city: "Dresden", lat: 51.05, lon: 13.74, kind: "poster" },
    { date: "Sep 2024", title: "Complexity in Krylov space", venue: "Jagiellonian University", city: "Kraków", lat: 50.06, lon: 19.94, kind: "talk" },
    { date: "May 2024", title: "Holographic butterflies and how to catch them, complexity in the holographic XXZ spin chain", venue: "Group seminar, Universität Würzburg", city: "Würzburg", lat: 49.79, lon: 9.95, kind: "talk" },
    { date: "May 2024", title: "Complexity in Krylov space", venue: "QI and Holography journal club, Perimeter Institute", city: "Waterloo", lat: 43.46, lon: -80.52, kind: "talk" },
    { date: "May 2024", title: "Quantum chaos and complexity in Krylov space", venue: "University of California, Berkeley", city: "Berkeley", lat: 37.87, lon: -122.26, kind: "talk", top: true },
    { date: "Apr 2024", title: "Quantum chaos and complexity in Krylov space", venue: "CMT seminar, California Institute of Technology", city: "Pasadena", lat: 34.14, lon: -118.13, kind: "talk", top: true },
    { date: "Apr 2024", title: "Geometric quantum discord as a probe of factorization", venue: "Massachusetts Institute of Technology", city: "Cambridge MA", lat: 42.36, lon: -71.09, kind: "talk", top: true },
    { date: "Mar 2024", title: "Krylov space probes of non-Hermitian dynamics", venue: "ct.qmat Cluster Retreat, Weimar · best poster award", city: "Weimar", lat: 50.98, lon: 11.33, kind: "poster" },
    { date: "Mar 2024", title: "Quantum chaos and complexity in triangular billiard systems", venue: "DPG Spring Meeting, TU Berlin", city: "Berlin", lat: 52.52, lon: 13.4, kind: "talk" },
    { date: "Jan 2024", title: "Quantum chaos and complexity in triangular billiard systems", venue: "Iberian Strings 2024, University of Porto", city: "Porto", lat: 41.15, lon: -8.61, kind: "talk" },
    { date: "Nov 2023", title: "Krylov state complexity in non-Hermitian systems", venue: "Group seminar, Universität Würzburg", city: "Würzburg", lat: 49.79, lon: 9.95, kind: "talk" },
    { date: "Sep 2023", title: "Probing a hierarchy of quantum chaos through complexity, from donuts to Loch Ness monsters", venue: "YIPQS workshop, Yukawa Institute, Kyoto", city: "Kyoto", lat: 35.03, lon: 135.78, kind: "poster" },
    { date: "Mar 2023", title: "Probing factorisation with geometric quantum discord", venue: "Quantum Information meets Gravity", country: "Germany", city: "", lat: null, lon: null, kind: "poster" },
    { date: "Mar 2023", title: "Probing factorisation with geometric quantum discord", venue: "ct.qmat Cluster Retreat", country: "Germany", city: "", lat: null, lon: null, kind: "poster" },
    { date: "Jan 2023", title: "Geometric quantum discord as a probe of factorization", venue: "Group seminar, Universität Würzburg", city: "Würzburg", lat: 49.79, lon: 9.95, kind: "talk" },
    { date: "Dec 2022", title: "The “complexity” of detecting “quantum chaos”", venue: "Young Physicists' Meet, RKMRC Narendrapur", city: "Kolkata", lat: 22.47, lon: 88.4, kind: "talk" },
    { date: "Aug 2022", title: "Fuchsian groups in discrete holography", venue: "Physical Mathematics of Quantum Field Theory, UMass Amherst", city: "Amherst", lat: 42.39, lon: -72.53, kind: "talk", top: true },
    { date: "May 2022", title: "Holographic duality for hyperbolic tiling", venue: "Strings, Cosmology and Gravity Student Conference, Netherlands", city: "Netherlands", lat: 52.09, lon: 5.12, kind: "poster" },
    { date: "May 2022", title: "Quantum chaos and complexity in triangular billiards", venue: "Group seminar, Universität Würzburg, virtual", city: "Würzburg", lat: 49.79, lon: 9.95, kind: "talk" },
    { date: "Feb 2022", title: "Holographic duality for hyperbolic tilings", venue: "Group seminar, Universität Würzburg", city: "Würzburg", lat: 49.79, lon: 9.95, kind: "talk" },
  ],
  visits: [
    { what: "Yukawa Institute for Theoretical Physics, Kyoto", detail: "Groups of Tadashi Takayanagi and Masaki Tezuka.", when: "May – Jun 2026" },
    { what: "Yukawa Institute for Theoretical Physics, Kyoto", detail: "Group of Tadashi Takayanagi.", when: "May 2025" },
    { what: "University of Luxembourg", detail: "Group of Adolfo del Campo.", when: "Nov 2024" },
    { what: "Perimeter Institute for Theoretical Physics", detail: "Collaboration with Takato Mori.", when: "May 2024" },
    { what: "Yukawa Institute for Theoretical Physics, Kyoto", detail: "Group of Tadashi Takayanagi.", when: "Sep 2023" },
    { what: "Perimeter Institute for Theoretical Physics", detail: "Group of Latham Boyle.", when: "Sep 2022" },
  ],
  teaching: [
    { what: "Teaching assistant, Statistical mechanics and thermodynamics", detail: "BSc, Universität Würzburg.", when: "2022, 2023" },
    { what: "Teaching assistant, General relativity I", detail: "MSc, Universität Würzburg.", when: "2023" },
    { what: "Replacement lectures, Introduction to gauge/gravity duality", detail: "MSc, Universität Würzburg.", when: "2023" },
    { what: "Teaching assistant, Quantum mechanics I", detail: "BSc, Universität Würzburg.", when: "2023" },
    { what: "Mentor, Summer of Science, IIT Bombay", detail: "Mentored 15 students over three summers in quantum field theory, black hole thermodynamics, quantum information, particle physics and relativity.", when: "2021 – 2023" },
  ],
  service: [
    { what: "Student outreach chair, European Club at MIT", detail: "Helping to organise the European Career Fair at MIT.", when: "Sep 2026 – present" },
    { what: "Referee", detail: "Journal of High Energy Physics, Nuclear Physics B, SciPost, APS Open Science.", when: "" },
    { what: "Outreach", detail: "Volunteered with the National Service Scheme at the Ramakrishna Mission Blind Boys Academy, and in the “Build Your Own Solar Lamp” workshop at IIT Bombay.", when: "" },
  ],
};
