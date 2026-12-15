/* =========================================================
   GOVERNING JUDGEMENT PARTNER PAGES: SHARED SETTINGS
   Used by all six partner folders and by read.html.
   Keep the quote marks. Do not delete the commas.
   ========================================================= */
window.GJ_CONFIG = {

  // 1. Power Automate address of the flow "GJ Launch Leads" (the same address as the main site).
  flowUrl: "https://defaultc6000866469442dca28bbd9015fc78.92.environment.api.powerplatform.com:443/powerautomate/automations/direct/cu/22/workflows/af2be4a2be9e4a628a78592b84b9f162/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=3_i0FtWV82pr7rvKVybrXBMfK6pE9itoDx4SdpEYxHk",
  testMode: true,       // true = the form works but sends nothing. Set to false on launch day.
  sourceTag: "partner",
  mode: "launch",

  // 2. Links and legal details. Leave "" until confirmed: blank items stay hidden.
  privacyUrl: "https://feenix.tech/privacy",
  licenceUrl: "",
  legalEntity: "Built Responsibly Technologies Ltd, trading as Feenix Ltd",

  // 3. The six editions. The dropdown on every partner page is built from this list, in this order.
  //    "pdf" = the file name inside the playbooks folder. Spell it exactly.
  editions: {
    "qsi": { label: "QSi", pdf: "playbooks/Governing-Judgement-Feenix-Playbook-QSi.pdf" },
    "empro": { label: "Empro", pdf: "playbooks/Governing-Judgement-Feenix-Playbook-Empro.pdf" },
    "ce-midlands": { label: "Constructing Excellence Midlands", pdf: "playbooks/Governing-Judgement-Feenix-Playbook-CE-Midlands.pdf" },
    "cices": { label: "CICES", pdf: "playbooks/Governing-Judgement-Feenix-Playbook-CICES.pdf" },
    "befa": { label: "BEFA", pdf: "playbooks/Governing-Judgement-Feenix-Playbook-BEFA.pdf" },
    "built-intelligence": { label: "Built Intelligence", pdf: "playbooks/Governing-Judgement-Feenix-Playbook-Built-Intelligence.pdf" },
    "nocn": { label: "NOCN", pdf: "playbooks/Governing-Judgement-Feenix-Playbook-NOCN.pdf" },
    "bpic": { label: "BPIC", pdf: "playbooks/Governing-Judgement-Feenix-Playbook-BPIC.pdf" },
    "clic": { label: "CLIC", pdf: "playbooks/Governing-Judgement-Feenix-Playbook-CLIC.pdf" }
  },

  // 4. Shared pages
  // Until 4 January the templates page is on the preview site; on 4 January change this one line to:
  //   templatesPage: "https://governing-judgement.feenix.tech/templates.html",
  templatesPage: "https://feenix-limited.github.io/governing-judgement-launch/templates.html",
  unlockKey: "gj_unlocked",

  contributors: [
    { name: "Mark Enzer", role: "Former Head of the National Digital Twin programme", approved: true },
    { name: "Professor Abdullahi Saka", role: "Professor of Sustainable Digital Construction and Enterprise, and Director of RAI4BE Hub", approved: true },
    { name: "Andy Levy", role: "Head of Projects, Estates Division, University of Cambridge", approved: true },
    { name: "Mark Farmer", role: "Founder, Cast, and author of the 2016 Farmer Review, Modernise or Die", approved: true },
    { name: "James Garner", role: "FRICS", approved: true },
    { name: "Gary Horswell", role: "Managing Director of specialist PI broker Ntegrity", approved: true },
    { name: "Darrell Smart", role: "Operations Director, Chartered Institution of Civil Engineering Surveyors", approved: true },
    { name: "Dr Bola Abisogun OBE", role: "Founder and CEO, AI-QS; Founder and President, Digital Twin Skills Academy", approved: true },
    { name: "Scott Druck", role: "Co-founder, Serpin", approved: true },
    { name: "Tom Storey", role: "Senior Specialist, Data & Technology", approved: true }
  ]

};
