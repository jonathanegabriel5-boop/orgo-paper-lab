const VALENCE = { C: 4, N: 3, O: 2, H: 1, F: 1, Cl: 1, Br: 1, I: 1, B: 3, S: 6, Na: 0, Li: 0, K: 0, Mg: 0, Cu: 0 };
const BOND_ORDER = { single: 1, double: 2, triple: 3 };
const PREFIX = ["", "meth", "eth", "prop", "but", "pent", "hex", "hept", "oct", "non", "dec"];
const DIRECTIONS = {
  auto: [0, 0],
  right: [72, 0],
  left: [-72, 0],
  up: [0, -58],
  down: [0, 58],
  "up-right": [58, -42],
  "up-left": [-58, -42],
  "down-right": [58, 42],
  "down-left": [-58, 42]
};
const WORKUP_REAGENTS = new Set(["h3o"]);
const ACID_REAGENTS = new Set(["h2so4", "tsoh", "h3o", "hcl", "hbr"]);
const CONDITION_ACID_REAGENTS = new Set(["h2so4", "tsoh", "h3o"]);
const ACETAL_RING_SIZES = [5, 6, 7, 8, 9];

let startingMaterials = generateInitialStartingMaterials();

const reagents = [
  makeReagent("hbr", "Hydrobromic acid", "HBr", "hydrohalic acid", [["hbr"]]),
  makeReagent("hcl", "Hydrochloric acid", "HCl", "hydrohalic acid", [["hcl"]]),
  makeReagent("h3o", "Hydronium workup", "H3O+", "acidic workup", [["h3o"]]),
  makeReagent("h2so4", "Sulfuric acid", "H2SO4", "strong acid", [["h2so4"]]),
  makeReagent("tsoh", "p-Toluenesulfonic acid (TsOH)", "TsOH", "organic acid", [["tsoh"]]),
  makeReagent("mcpba", "m-Chloroperbenzoic acid (mCPBA)", "mCPBA", "peroxyacid", [["mcpba"]]),
  makeReagent("socl2", "Thionyl chloride", "SOCl2", "chlorinating agent", [["socl2"]]),
  makeReagent("pbr3", "Phosphorus tribromide", "PBr3", "brominating agent", [["pbr3"]]),
  makeReagent("h2o", "Water", "H2O", "oxygen nucleophile", [["h2o"]]),
  makeReagent("meoh", "Methanol", "CH3OH", "alcohol nucleophile", [["meoh"]]),
  makeReagent("etoh", "Ethanol", "CH3CH2OH", "alcohol nucleophile", [["etoh"]]),
  makeReagent("nh3", "Ammonia", "NH3", "nitrogen nucleophile", [["nh3"]]),
  makeReagent("meNH2", "Methylamine", "CH3NH2", "primary amine nucleophile", [["meNH2"]]),
  makeReagent("h2o-h2so4", "Acid-catalyzed hydration", "H2O; H2SO4", "acid-catalyzed hydration", [["h2o", "h2so4"]]),
  makeReagent("br2", "Bromine", "Br2", "halogenation", [["br2"]]),
  makeReagent("naoh", "Sodium hydroxide", "NaOH", "strong base", [["naoh"]]),
  makeReagent("et3n", "Triethylamine", "Et3N", "weak non-nucleophilic base", [["et3n"]]),
  makeReagent("pyridine", "Pyridine", "C5H5N", "weak aromatic base", [["pyridine"]]),
  makeReagent("nah", "Sodium hydride", "NaH", "strong base", [["nah"]]),
  makeReagent("lda", "Lithium diisopropylamide (LDA)", "LiN(i-Pr)2", "strong non-nucleophilic base", [["lda"]]),
  makeReagent("meli", "Methyl lithium", "CH3Li", "organolithium reagent", [["meli"]]),
  makeReagent("memgbr", "Methylmagnesium bromide", "CH3MgBr", "Grignard reagent", [["memgbr"]]),
  makeReagent("me2culi", "Lithium dimethylcuprate", "(CH3)2CuLi", "organocuprate reagent", [["me2culi"]]),
  makeReagent("naoet", "Sodium ethoxide", "NaOEt", "alkoxide base", [["naoet"]]),
  makeReagent("kotbu", "Potassium tert-butoxide", "KOtBu", "bulky strong base", [["kotbu"]]),
  makeReagent("nabh4", "Sodium borohydride", "NaBH4", "hydride reducing agent", [["nabh4"]]),
  makeReagent("lialh4", "Lithium aluminum hydride", "LiAlH4", "strong hydride reducing agent", [["lialh4"]]),
  makeReagent("pcc", "Pyridinium chlorochromate", "[C5H5NH]+[CrO3Cl]-", "oxidizing agent", [["pyridineH", "chromateCl"]]),
  makeReagent("jones", "Jones oxidation", "CrO3; H2SO4; H2O", "Jones oxidation", [["jones"], ["h2o", "h2so4"]]),
  makeReagent("mesylate", "Mesyl chloride", "MsCl", "sulfonyl chloride", [["mesylate"]]),
  makeReagent("tosylate", "Tosyl chloride", "TsCl", "sulfonyl chloride", [["tosylate"]]),
  makeReagent("acetic-anhydride", "Acetic anhydride", "(CH3CO)2O", "acid anhydride", [["aceticAnhydride"]]),
  makeReagent("swern", "Swern oxidation", "(COCl)2; DMSO; Et3N", "Swern oxidation", [["oxalylChloride", "dmso"], ["et3n"]]),
  makeReagent("bh3-h2o2", "Hydroboration-oxidation", "BH3; H2O2; OH-", "hydroboration-oxidation", [["bh3"], ["h2o2", "hydroxide"]]),
  makeReagent("o3-zn", "Reductive ozonolysis", "O3; Zn", "reductive ozonolysis", [["o3"], ["zn"]]),
  makeReagent("o3-h2o2", "Oxidative ozonolysis", "O3; H2O2", "oxidative ozonolysis", [["o3"], ["h2o2"]]),
  makeReagent("lindlar", "Poisoned-catalyst hydrogenation", "H2; Pd/CaCO3, PbO", "partial alkyne hydrogenation", [["h2", "lindlar"]]),
  makeReagent("na-nh3", "Dissolving metal reduction", "Na; NH3", "dissolving metal reduction", [["na"], ["nh3Text"]]),
  makeReagent("h2-pd", "Catalytic hydrogenation", "H2; Pd/C", "hydrogenation system", [["h2", "pdc"]])
];

const reagentCategories = [
  { id: "alkenes", label: "Alkenes + Alkynes", reagentIds: ["mcpba", "hbr", "hcl", "h2o-h2so4", "br2", "bh3-h2o2", "h2-pd", "lindlar", "na-nh3", "o3-zn", "o3-h2o2"] },
  { id: "acids", label: "Acids", reagentIds: ["h2so4", "tsoh", "h3o", "hcl", "hbr"] },
  { id: "bases", label: "Bases", reagentIds: ["naoh", "et3n", "pyridine", "nah", "lda", "naoet", "kotbu"] },
  { id: "organometallics", label: "Organometallics", reagentIds: ["meli", "memgbr", "me2culi"] },
  { id: "acyl", label: "Alcohol + Acyl", reagentIds: ["socl2", "pbr3", "mesylate", "tosylate", "acetic-anhydride", "h3o", "h2o", "meoh", "etoh", "nh3", "meNH2"] },
  { id: "oxidations", label: "Oxidations", reagentIds: ["pcc", "swern", "jones"] }
];

const baseReagents = {
  naoh: { name: "sodium hydroxide", counterIon: "Na", conjugateAcidPka: 15.7, note: "Sodium hydroxide deprotonates acids whose conjugate bases are favored over hydroxide." },
  et3n: { name: "triethylamine", counterIon: "Na", conjugateAcidPka: 10.7, note: "Triethylamine can deprotonate sufficiently acidic groups; the product is shown as the conjugate base." },
  pyridine: { name: "pyridine", counterIon: "Na", conjugateAcidPka: 5.2, note: "Pyridine can act as a mild base for sufficiently acidic substrates; the product is shown as the conjugate base." },
  nah: { name: "sodium hydride", counterIon: "Na", conjugateAcidPka: 35, note: "Sodium hydride deprotonates the most acidic available proton first under the one-equivalent rule." },
  lda: { name: "LDA", counterIon: "Li", conjugateAcidPka: 36, note: "LDA deprotonates the most acidic available proton first under the one-equivalent rule." },
  meli: { name: "methyl lithium", counterIon: "Li", conjugateAcidPka: 50, note: "Organolithium reagents are quenched by acidic protons before they can act as carbon nucleophiles." },
  memgbr: { name: "methylmagnesium bromide", counterIon: "Mg", conjugateAcidPka: 50, note: "Grignard reagents are quenched by acidic protons before they can act as carbon nucleophiles." },
  naoet: { name: "sodium ethoxide", counterIon: "Na", conjugateAcidPka: 16, note: "Sodium ethoxide deprotonates sufficiently acidic groups to form the conjugate base." },
  kotbu: { name: "potassium tert-butoxide", counterIon: "K", conjugateAcidPka: 18, note: "Potassium tert-butoxide is a bulky strong base; it deprotonates sufficiently acidic sites." }
};

const organometallicReagents = {
  meli: { name: "methyl lithium", kind: "organolithium", methylLabel: "methyl", counterIon: "Li", hardNucleophile: true },
  memgbr: { name: "methylmagnesium bromide", kind: "Grignard", methylLabel: "methyl", counterIon: "Mg", hardNucleophile: true },
  me2culi: { name: "lithium dimethylcuprate", kind: "organocuprate", methylLabel: "methyl", counterIon: "Li", cuprate: true }
};

const searchAliases = {
  lda: ["LDA"],
  meli: ["MeLi", "organolithium", "methyl lithium", "methyllithium"],
  memgbr: ["MeMgBr", "Grignard", "methylmagnesium bromide"],
  me2culi: ["Me2CuLi", "Gilman", "organocuprate", "lithium dimethylcuprate"],
  h2so4: ["sulfuric acid"],
  tsoh: ["TsOH", "tosic acid", "p-toluenesulfonic acid"],
  mcpba: ["mCPBA", "peroxyacid", "peracid", "epoxidation"],
  nabh4: ["NaBH4"],
  lialh4: ["LiAlH4", "LAH"],
  pcc: ["PCC"],
  jones: ["Jones", "chromic acid", "CrO3"],
  mesylate: ["MsCl", "methanesulfonyl chloride", "mesyl chloride"],
  tosylate: ["TsCl", "p-toluenesulfonyl chloride", "tosyl chloride"],
  swern: ["Swern"],
  naoet: ["NaOEt", "sodium ethoxide"],
  kotbu: ["KOtBu", "potassium tert-butoxide"],
  nah: ["NaH"],
  socl2: ["SOCl2", "thionyl chloride"],
  pbr3: ["PBr3"],
  h2o_h2so4: ["acid catalyzed hydration"],
  "h2o-h2so4": ["acid catalyzed hydration"],
  "bh3-h2o2": ["hydroboration oxidation"],
  "o3-zn": ["ozonolysis", "reductive ozonolysis"],
  "o3-h2o2": ["ozonolysis", "oxidative ozonolysis"],
  lindlar: ["Lindlar", "poisoned catalyst", "Pd CaCO3 PbO", "Z alkene", "cis alkene"],
  "na-nh3": ["sodium ammonia", "dissolving metal", "E alkene", "trans alkene"],
  "h2-pd": ["hydrogenation"]
};

const reactions = [
  reaction("cyclohexene", ["hbr"], makePreset("bromocyclohexane", "Bromocyclohexane", "C6H11Br", "alkyl bromide", "bromide", "BrC1CCCCC1"), "Hydrohalogenation: HBr adds across the alkene to form an alkyl bromide."),
  reaction("cyclohexene", ["h2-pd"], makePreset("cyclohexane", "Cyclohexane", "C6H12", "alkane", "cyclohexane", "C1CCCCC1"), "Catalytic hydrogenation reduces the alkene to an alkane."),
  reaction("1-methylcyclohexene", ["bh3-h2o2"], makePreset("2-methylcyclohexanol", "2-Methylcyclohexanol", "C7H14O", "anti-Markovnikov alcohol", "alcohol", "CC1CCCCC1O"), "Hydroboration-oxidation places OH on the less substituted alkene carbon with syn addition."),
  reaction("2-butanol", ["pcc"], makePreset("2-butanone", "Butan-2-one", "C4H8O", "ketone", "ketone", "CC(=O)CC"), "PCC oxidizes a secondary alcohol to a ketone."),
  reaction("acetone", ["nabh4"], makePreset("2-propanol", "Propan-2-ol", "C3H8O", "secondary alcohol", "alcohol", "CC(O)C"), "NaBH4 reduces ketones to secondary alcohols."),
  reaction("1-bromobutane", ["naoh"], makePreset("1-butanol", "Butan-1-ol", "C4H10O", "primary alcohol", "alcohol", "CCCCO"), "Hydroxide can substitute a primary alkyl bromide to form an alcohol.")
];

function generateInitialStartingMaterials() {
  const pools = [
    [
      { n: 3, group: "alcohol", loc: 1 },
      { n: 3, group: "alcohol", loc: 2 },
      { n: 4, group: "alcohol", loc: 1 },
      { n: 4, group: "alcohol", loc: 2 },
      { n: 5, group: "alcohol", loc: 2 },
      { n: 5, group: "alcohol", loc: 3 }
    ],
    [
      { n: 3, group: "ketone", loc: 2 },
      { n: 4, group: "ketone", loc: 2 },
      { n: 5, group: "ketone", loc: 2 },
      { n: 5, group: "ketone", loc: 3 },
      { n: 6, group: "ketone", loc: 2 },
      { n: 6, group: "ketone", loc: 3 }
    ],
    [
      { n: 2, group: "aldehyde" },
      { n: 3, group: "aldehyde" },
      { n: 4, group: "aldehyde" }
    ],
    [
      { n: 3, group: "alkene", loc: 1 },
      { n: 4, group: "alkene", loc: 1 },
      { n: 4, group: "alkene", loc: 2 },
      { n: 5, group: "alkene", loc: 1 },
      { n: 5, group: "alkene", loc: 2 },
      { n: 6, group: "alkene", loc: 2 }
    ],
    [
      { n: 2, group: "carboxylic acid" },
      { n: 3, group: "carboxylic acid" },
      { n: 4, group: "carboxylic acid" },
      { n: 5, group: "carboxylic acid" },
      { n: 6, group: "carboxylic acid" }
    ],
    [
      { n: 3, group: "alkyne", loc: 1 },
      { n: 4, group: "alkyne", loc: 1 },
      { n: 4, group: "alkyne", loc: 2 },
      { n: 5, group: "alkyne", loc: 1 },
      { n: 5, group: "alkyne", loc: 2 },
      { n: 6, group: "alkyne", loc: 2 }
    ]
  ];
  return pools.map((pool) => moleculeFromSpec(pool[Math.floor(Math.random() * pool.length)]));
}

function moleculeFromSpec(spec) {
  const graph = graphFromSpec(spec);
  const inferred = inferMolecule(graph);
  return annotateMolecule({
    id: createId(),
    name: inferred.name,
    formula: inferred.formula,
    functionalClass: inferred.functionalClass,
    svg: "custom",
    graph
  });
}

const state = {
  molecules: [],
  starting: null,
  arrowReagents: [],
  arrowHover: false,
  arrowStepHover: null,
  startingHover: false,
  builder: createDefaultGraph(),
  jsmeApplet: null,
  snapshotApplet: null,
  structureSvgCache: {},
  snapshotRendering: false,
  audioContext: null,
  lastRunKey: "",
  librarySearch: "",
  assumeExcess: false,
  showCompatibleReagents: false,
  stepwiseMode: false,
  stepwiseReagents: { top: [], bottom: [] },
  secondary: {
    starting: null,
    arrowReagents: [],
    stepwiseReagents: { top: [], bottom: [] },
    arrowHover: false,
    arrowStepHover: null,
    startingHover: false,
    lastRunKey: ""
  }
};

const workspace = document.querySelector("#workspace");
const dropHint = document.querySelector(".drop-hint");
const reactionOutput = document.querySelector("#reactionOutput");
const switchReactionButton = document.querySelector("#switchReaction");
const checkReactionButton = document.querySelector("#checkReaction");
const assumeExcessInput = document.querySelector("#assumeExcess");
const showCompatibleReagentsInput = document.querySelector("#showCompatibleReagents");
const stepwiseModeInput = document.querySelector("#stepwiseMode");
const library = document.querySelector(".library");
const themeToggle = document.querySelector("#themeToggle");
const librarySearch = document.querySelector("#librarySearch");
const searchSection = document.querySelector("#searchSection");
const searchResults = document.querySelector("#searchResults");
const startingList = document.querySelector("#startingMaterials");
const reagentList = document.querySelector("#reagents");
const builderOverlay = document.querySelector("#builderOverlay");
const builderPreview = document.querySelector("#builderPreview");
const jsmeLoading = document.querySelector("#jsmeLoading");
const snapshotContainer = document.querySelector("#snapshotContainer");
const selectedAtomLabel = document.querySelector("#selectedAtomLabel");
const valenceStatus = document.querySelector("#valenceStatus");
const inferredName = document.querySelector("#inferredName");
const inferredFormula = document.querySelector("#inferredFormula");
const inferredClass = document.querySelector("#inferredClass");
const nameInput = document.querySelector("#nameInput");

function createJSMEEditor() {
  if (builderOverlay.hidden) return;
  if (state.jsmeApplet || !window.JSApplet?.JSME) return;
  valenceStatus.textContent = "Starting JSME sketcher...";
  jsmeLoading.textContent = "Starting JSME sketcher...";
  state.jsmeApplet = new JSApplet.JSME("jsmeContainer", "760px", "500px", {
    options: "newlook,stereo,autoEZ,hydrogens,valenceState,fgmenu"
  });
  if (typeof state.jsmeApplet.setCallBack === "function") {
    state.jsmeApplet.setCallBack("AfterStructureModified", updateSketcherSummary);
  }
  jsmeLoading.hidden = true;
  updateSketcherSummary();
  renderLibrary();
  renderWorkspace();
}

function waitForJSMEEditor(attempt = 0) {
  if (state.jsmeApplet) return;
  if (window.JSApplet?.JSME) {
    createJSMEEditor();
    if (state.jsmeApplet) return;
  }
  valenceStatus.textContent = attempt > 20
    ? "JSME did not finish loading. Try refreshing this localhost page."
    : "Waiting for JSME runtime...";
  jsmeLoading.textContent = valenceStatus.textContent;
  if (attempt <= 20) {
    window.setTimeout(() => waitForJSMEEditor(attempt + 1), 250);
  }
}

function getSketcherSmiles() {
  if (!state.jsmeApplet) return "";
  try {
    return state.jsmeApplet.smiles() || "";
  } catch {
    return "";
  }
}

function getSketcherMolfile() {
  if (!state.jsmeApplet) return "";
  try {
    return state.jsmeApplet.molFile(false) || "";
  } catch {
    return "";
  }
}

function getSketcherJme() {
  if (!state.jsmeApplet) return "";
  try {
    return state.jsmeApplet.jmeFile() || "";
  } catch {
    return "";
  }
}

function getSketcherSvg() {
  if (!state.jsmeApplet) return "";
  try {
    return cleanStructureSvg(state.jsmeApplet.getMolecularAreaGraphicsString() || "");
  } catch {
    return "";
  }
}

function parseMolfileToGraph(molfile) {
  if (!molfile) return null;
  const lines = molfile.replace(/\r/g, "").split("\n");
  const countsIndex = lines.findIndex((line) => /\bV2000\b/.test(line) && Number.isFinite(Number.parseInt(line.slice(0, 3), 10)));
  if (countsIndex < 0) return null;
  const countsLine = lines[countsIndex];
  const atomCount = Number.parseInt(countsLine.slice(0, 3), 10);
  const bondCount = Number.parseInt(countsLine.slice(3, 6), 10);
  if (!atomCount || Number.isNaN(bondCount)) return null;

  const rawAtoms = [];
  for (let index = 0; index < atomCount; index += 1) {
    const line = lines[countsIndex + 1 + index];
    if (!line) return null;
    const parts = line.trim().split(/\s+/);
    const x = Number.parseFloat(parts[0]);
    const y = Number.parseFloat(parts[1]);
    const element = parts[3];
    if (!Number.isFinite(x) || !Number.isFinite(y) || !element) return null;
    rawAtoms.push({ id: `m${index + 1}`, element, rawX: x, rawY: y });
  }

  const minX = Math.min(...rawAtoms.map((atom) => atom.rawX));
  const maxX = Math.max(...rawAtoms.map((atom) => atom.rawX));
  const minY = Math.min(...rawAtoms.map((atom) => atom.rawY));
  const maxY = Math.max(...rawAtoms.map((atom) => atom.rawY));
  const spanX = Math.max(1, maxX - minX);
  const spanY = Math.max(1, maxY - minY);
  const scale = 54;
  const atoms = rawAtoms.map((atom) => ({
    id: atom.id,
    element: atom.element,
    x: (atom.rawX - minX - spanX / 2) * scale,
    y: -(atom.rawY - minY - spanY / 2) * scale
  }));

  const bonds = [];
  for (let index = 0; index < bondCount; index += 1) {
    const line = lines[countsIndex + 1 + atomCount + index];
    if (!line) continue;
    const fromIndex = Number.parseInt(line.slice(0, 3), 10);
    const toIndex = Number.parseInt(line.slice(3, 6), 10);
    const orderValue = Number.parseInt(line.slice(6, 9), 10);
    const stereoValue = Number.parseInt(line.slice(9, 12), 10);
    if (!fromIndex || !toIndex) continue;
    const order = orderValue === 2 ? "double" : orderValue === 3 ? "triple" : "single";
    const stereo = stereoValue === 1 ? "wedge" : stereoValue === 6 ? "dash" : "";
    bonds.push({ id: `mb${index + 1}`, from: `m${fromIndex}`, to: `m${toIndex}`, order, stereo });
  }

  if (!atoms.length) return null;
  return { atoms, bonds, selectedAtomId: atoms[0].id, history: [] };
}

function createSnapshotApplet() {
  if (state.snapshotApplet || !window.JSApplet?.JSME) return Boolean(state.snapshotApplet);
  try {
    state.snapshotApplet = new JSApplet.JSME("snapshotContainer", "260px", "180px", {
      options: "depict,useopenchemlib"
    });
    return true;
  } catch {
    return false;
  }
}

function snapshotSmiles(smiles) {
  if (!smiles) return "";
  if (state.structureSvgCache[smiles]) return state.structureSvgCache[smiles];
  if (!createSnapshotApplet()) return "";
  try {
    state.snapshotApplet.readGenericMolecularInput(smiles);
    const svg = cleanStructureSvg(state.snapshotApplet.getMolecularAreaGraphicsString() || "");
    if (svg) state.structureSvgCache[smiles] = svg;
    return svg;
  } catch {
    return "";
  }
}

function cleanStructureSvg(svg) {
  if (!svg) return "";
  const start = svg.indexOf("<svg");
  if (start > 0) svg = svg.slice(start);
  return svg
    .replace(/<rect[^>]*(?:fill=["'](?:white|#fff|#ffffff)["']|style=["'][^"']*background[^"']*)[^>]*>/gi, "")
    .replace(/background(?:-color)?:\s*(?:white|#fff|#ffffff);?/gi, "background: transparent;")
    .replace(/fill:\s*(?:white|#fff|#ffffff);?/gi, "fill: none;")
    .replace(/\s(width|height)=["'][^"']*["']/gi, "")
    .replace("<svg", "<svg preserveAspectRatio=\"xMidYMid meet\"");
}

function updateSketcherSummary() {
  const smiles = getSketcherSmiles();
  inferredName.textContent = "Resolved when saved";
  inferredFormula.textContent = smiles || "Draw or paste a structure";
  inferredClass.textContent = state.jsmeApplet ? "JSME drawing export" : "Loading JSME";
  selectedAtomLabel.textContent = state.jsmeApplet ? "JSME sketcher ready" : "JSME sketcher";
  valenceStatus.textContent = state.jsmeApplet ? "Rings, stereochemistry, bond editing, and templates enabled" : "Loading molecule editor";
}

function makePreset(id, name, formula, functionalClass, svg, smiles = "") {
  return annotateMolecule({ id, name, formula, functionalClass, svg, smiles, structureSvg: defaultStructureSvg(id), graph: presetGraph(id) });
}

function makeReagent(id, name, formula, functionalClass, steps) {
  const pKaSites = reagentPkaSites(id);
  const graph = reagentGraph(id);
  const reagent = {
    id,
    name,
    formula,
    functionalClass,
    steps,
    tags: [functionalClass, ...pKaSites.map((site) => `pKa ${site.label}: ${site.value}`)],
    pKaSites
  };
  if (graph) {
    reagent.graph = graph;
    reagent.svg = "custom";
    return annotateMolecule(reagent);
  }
  return reagent;
}

function reaction(starting, reagentsForReaction, product, note) {
  return { starting, reagents: reagentsForReaction, product, note };
}

function presetGraph(id) {
  const builders = {
    cyclohexene: () => ringGraph([
      ["c1", 56, 10], ["c2", 88, 28], ["c3", 88, 64], ["c4", 56, 82], ["c5", 24, 64], ["c6", 24, 28]
    ], [["c1", "c2", "double"], ["c2", "c3"], ["c3", "c4"], ["c4", "c5"], ["c5", "c6"], ["c6", "c1"]]),
    "1-methylcyclohexene": () => {
      const graph = ringGraph([
        ["c1", 50, 12], ["c2", 82, 30], ["c3", 82, 66], ["c4", 50, 84], ["c5", 18, 66], ["c6", 18, 30]
      ], [["c1", "c2", "double"], ["c2", "c3"], ["c3", "c4"], ["c4", "c5"], ["c5", "c6"], ["c6", "c1"]]);
      graph.atoms.push({ id: "c7", element: "C", x: 109, y: 15 });
      graph.bonds.push({ id: "b7", from: "c2", to: "c7", order: "single" });
      return graph;
    },
    "2-butanol": () => chainGraph(["C", "C", "C", "C"], [["a2", "O", 0, -58, "single"]]),
    "1-bromobutane": () => chainGraph(["C", "C", "C", "C"], [["a4", "Br", 50, -30, "single"]]),
    acetone: () => ketoneGraph(["C", "C", "C"], 2),
    "acetic-acid": () => carboxylicAcidGraph(),
    bromocyclohexane: () => {
      const graph = ringGraph([
        ["c1", 52, 10], ["c2", 84, 28], ["c3", 84, 64], ["c4", 52, 82], ["c5", 20, 64], ["c6", 20, 28]
      ], [["c1", "c2"], ["c2", "c3"], ["c3", "c4"], ["c4", "c5"], ["c5", "c6"], ["c6", "c1"]]);
      graph.atoms.push({ id: "br1", element: "Br", x: 126, y: 5 });
      graph.bonds.push({ id: "b7", from: "c2", to: "br1", order: "single" });
      return graph;
    },
    cyclohexane: () => ringGraph([
      ["c1", 56, 10], ["c2", 88, 28], ["c3", 88, 64], ["c4", 56, 82], ["c5", 24, 64], ["c6", 24, 28]
    ], [["c1", "c2"], ["c2", "c3"], ["c3", "c4"], ["c4", "c5"], ["c5", "c6"], ["c6", "c1"]]),
    "2-methylcyclohexanol": () => {
      const graph = builders.cyclohexane();
      graph.atoms.push({ id: "o1", element: "O", x: 103, y: 18 }, { id: "c7", element: "C", x: 107, y: 80 });
      graph.bonds.push({ id: "b7", from: "c2", to: "o1", order: "single" }, { id: "b8", from: "c3", to: "c7", order: "single" });
      return graph;
    },
    "2-butanone": () => ketoneGraph(["C", "C", "C", "C"], 2),
    "2-propanol": () => ketoneGraph(["C", "C", "C"], 2, "single"),
    "1-butanol": () => chainGraph(["C", "C", "C", "C"], [["a4", "O", 50, -30, "single"]])
  };
  return builders[id]?.() || null;
}

function reagentGraph(id) {
  const builders = {
    h2o: () => singleCentralAtomGraph("O"),
    meoh: () => graphFromSpec({ n: 1, group: "alcohol", loc: 1 }),
    etoh: () => graphFromSpec({ n: 2, group: "alcohol", loc: 1 }),
    nh3: () => singleCentralAtomGraph("N"),
    meNH2: () => {
      const graph = chainGraph(["C"]);
      addAttachedAtom(graph.atoms, graph.bonds, "a1", "N", 50, -30, "single");
      return graph;
    },
    pyridine: () => {
      const graph = ringGraph([
        ["n1", 58, 16], ["c2", 91, 35], ["c3", 91, 73], ["c4", 58, 92], ["c5", 25, 73], ["c6", 25, 35]
      ], [["n1", "c2"], ["c2", "c3", "double"], ["c3", "c4"], ["c4", "c5", "double"], ["c5", "c6"], ["c6", "n1", "double"]]);
      graph.atoms[0].element = "N";
      return graph;
    },
    naoh: () => ionicOxygenGraph("O", "Na", 1),
    naoet: () => alkoxideGraph(2, "Na"),
    kotbu: () => tertButoxideGraph("K"),
    "acetic-anhydride": () => aceticAnhydrideGraph(),
    nah: () => ({ atoms: [{ id: "h1", element: "H", charge: -1, x: 0, y: 0 }, { id: "na1", element: "Na", charge: 1, x: 52, y: -26 }], bonds: [], selectedAtomId: "h1", history: [] })
  };
  return builders[id]?.() || null;
}

function aceticAnhydrideGraph() {
  return {
    atoms: [
      { id: "c1", element: "C", x: -116, y: 0 },
      { id: "c2", element: "C", x: -58, y: 0 },
      { id: "o1", element: "O", x: -58, y: -58 },
      { id: "o2", element: "O", x: 0, y: 34 },
      { id: "c3", element: "C", x: 58, y: 0 },
      { id: "o3", element: "O", x: 58, y: -58 },
      { id: "c4", element: "C", x: 116, y: 0 }
    ],
    bonds: [
      { id: "b1", from: "c1", to: "c2", order: "single" },
      { id: "b2", from: "c2", to: "o1", order: "double" },
      { id: "b3", from: "c2", to: "o2", order: "single" },
      { id: "b4", from: "o2", to: "c3", order: "single" },
      { id: "b5", from: "c3", to: "o3", order: "double" },
      { id: "b6", from: "c3", to: "c4", order: "single" }
    ],
    selectedAtomId: "o2",
    history: []
  };
}

function singleCentralAtomGraph(element) {
  return { atoms: [{ id: "a1", element, x: 0, y: 0 }], bonds: [], selectedAtomId: "a1", history: [] };
}

function ionicOxygenGraph(element, counterIon, bondHydrogenCount = 0) {
  const graph = { atoms: [{ id: "o1", element, charge: -1, x: 0, y: 0 }, { id: `${counterIon.toLowerCase()}1`, element: counterIon, charge: 1, x: 52, y: -28 }], bonds: [], selectedAtomId: "o1", history: [] };
  if (bondHydrogenCount) {
    graph.atoms.push({ id: "h1", element: "H", x: 42, y: 24 });
    graph.bonds.push({ id: "b1", from: "o1", to: "h1", order: "single" });
  }
  return graph;
}

function alkoxideGraph(carbonCount, counterIon) {
  const graph = graphFromSpec({ n: carbonCount, group: "alcohol", loc: 1 });
  const oxygen = graph.atoms.find((atom) => atom.element === "O");
  oxygen.charge = -1;
  addCounterIon(graph, oxygen, counterIon);
  return graph;
}

function tertButoxideGraph(counterIon) {
  const graph = {
    atoms: [
      { id: "o1", element: "O", charge: -1, x: 0, y: 0 },
      { id: "c1", element: "C", x: 58, y: 0 },
      { id: "c2", element: "C", x: 92, y: -42 },
      { id: "c3", element: "C", x: 92, y: 42 },
      { id: "c4", element: "C", x: 58, y: 58 }
    ],
    bonds: [
      { id: "b1", from: "o1", to: "c1", order: "single" },
      { id: "b2", from: "c1", to: "c2", order: "single" },
      { id: "b3", from: "c1", to: "c3", order: "single" },
      { id: "b4", from: "c1", to: "c4", order: "single" }
    ],
    selectedAtomId: "o1",
    history: []
  };
  addCounterIon(graph, graph.atoms[0], counterIon);
  return graph;
}

function chainGraph(elements, attachments = []) {
  const atoms = elements.map((element, index) => ({ id: `a${index + 1}`, element, x: index * 58, y: index % 2 ? 42 : 0 }));
  const bonds = atoms.slice(1).map((atom, index) => ({ id: `b${index + 1}`, from: `a${index + 1}`, to: atom.id, order: "single" }));
  attachments.forEach(([parentId, element, dx, dy, order]) => {
    const parent = atoms.find((atom) => atom.id === parentId);
    const id = `${element.toLowerCase()}${atoms.length + 1}`;
    atoms.push({ id, element, x: parent.x + dx, y: parent.y + dy });
    bonds.push({ id: `b${bonds.length + 1}`, from: parentId, to: id, order });
  });
  return { atoms, bonds, selectedAtomId: atoms[0].id, history: [] };
}

function ketoneGraph(elements, carbonylIndex, oxygenBond = "double") {
  const carbonylAtomIndex = carbonylIndex - 1;
  const atoms = elements.map((element, index) => {
    const y = index === carbonylAtomIndex ? 20 : Math.abs(index - carbonylAtomIndex) % 2 ? 58 : 20;
    return { id: `a${index + 1}`, element, x: index * 58, y };
  });
  const bonds = atoms.slice(1).map((atom, index) => ({ id: `b${index + 1}`, from: `a${index + 1}`, to: atom.id, order: "single" }));
  const parent = atoms[carbonylAtomIndex];
  const oxygen = { id: `o${atoms.length + 1}`, element: "O", x: parent.x, y: parent.y - 58 };
  atoms.push(oxygen);
  bonds.push({ id: `b${bonds.length + 1}`, from: parent.id, to: oxygen.id, order: oxygenBond });
  return { atoms, bonds, selectedAtomId: atoms[0].id, history: [] };
}

function carboxylicAcidGraph() {
  return {
    atoms: [
      { id: "a1", element: "C", x: 8, y: 71 },
      { id: "a2", element: "C", x: 58, y: 42 },
      { id: "o3", element: "O", x: 58, y: -16 },
      { id: "o4", element: "O", x: 108, y: 71 }
    ],
    bonds: [
      { id: "b1", from: "a1", to: "a2", order: "single" },
      { id: "b2", from: "a2", to: "o3", order: "double" },
      { id: "b3", from: "a2", to: "o4", order: "single" }
    ],
    selectedAtomId: "a1",
    history: []
  };
}

function ringGraph(points, bondSpecs) {
  const atoms = points.map(([id, x, y]) => ({ id, element: "C", x, y }));
  const bonds = bondSpecs.map(([from, to, order = "single"], index) => ({ id: `b${index + 1}`, from, to, order }));
  return { atoms, bonds, selectedAtomId: atoms[0].id, history: [] };
}

function annotateMolecule(item) {
  const analysis = item.graph ? analyzeGraph(item.graph) : presetAnalysis(item);
  return {
    ...item,
    tags: analysis.tags,
    functionalGroups: analysis.functionalGroups,
    pKaSites: analysis.pKaSites
  };
}

function presetAnalysis(item) {
  const byId = {
    cyclohexene: [["alkene"]],
    "1-methylcyclohexene": [["alkene"]],
    "2-butanol": [["secondary alcohol"]],
    "1-bromobutane": [[]],
    acetone: [["ketone"]],
    "acetic-acid": [["carboxylic acid"]],
    bromocyclohexane: [[]],
    cyclohexane: [[]],
    "2-methylcyclohexanol": [["secondary alcohol"]],
    "2-butanone": [["ketone"]],
    "2-propanol": [["secondary alcohol"]],
    "1-butanol": [["primary alcohol"]]
  };
  const functionalGroups = byId[item.id]?.[0] || inferTagsFromClass(item.functionalClass);
  return buildAnalysis(functionalGroups);
}

function inferTagsFromClass(functionalClass = "") {
  const textValue = functionalClass.toLowerCase();
  return ["primary alcohol", "secondary alcohol", "tertiary alcohol", "ketone", "aldehyde", "carboxylic acid", "carboxylate", "acid chloride", "acid anhydride", "ester", "ether", "acetal", "ketal", "hemiacetal", "hemiketal", "thioacetal", "thioketal", "hemithioacetal", "hemithioketal", "hemiaminal", "imine", "amide", "amine", "ammonium", "thiol", "thiolate", "enolate", "epoxide", "alkene", "alkyne"]
    .filter((tag) => textValue.includes(tag));
}

function analyzeGraph(graph) {
  const groups = new Set();
  const enolate = findEnolate(graph);
  graph.bonds.forEach((bond) => {
    const a = atomById(graph, bond.from);
    const b = atomById(graph, bond.to);
    if (!a || !b) return;
    if (bond.order === "double" && a.element === "C" && b.element === "C" && !enolate?.alphaBonds?.has(bond) && !isAromaticLikeBond(graph, bond)) groups.add("alkene");
    if (bond.order === "triple" && a.element === "C" && b.element === "C") groups.add("alkyne");
  });

  if (enolate) groups.add("enolate");
  if (findEpoxide(graph)) groups.add("epoxide");
  detectAcetalFamily(graph).forEach((group) => groups.add(group));
  if (findImine(graph)) groups.add("imine");

  graph.atoms.filter((atom) => atom.element === "O").forEach((oxygen) => {
    const bonds = bondsForAtom(graph, oxygen.id);
    const singleCarbonBonds = bonds.filter((bond) => bond.order === "single" && otherAtom(graph, bond, oxygen.id)?.element === "C");
    if (!oxygen.charge && bonds.length === 2 && singleCarbonBonds.length === 2) {
      groups.add("ether");
      return;
    }
    if (bonds.length !== 1 || bonds[0].order !== "single") return;
    const carbon = otherAtom(graph, bonds[0], oxygen.id);
    if (!carbon || carbon.element !== "C") return;
    if (carbonylOxygen(graph, carbon.id)) return;
    if (oxygen.charge < 0) {
      groups.add("alkoxide");
      return;
    }
    const carbonNeighbors = carbonNeighborCount(graph, carbon.id);
    groups.add(carbonNeighbors >= 3 ? "tertiary alcohol" : carbonNeighbors === 2 ? "secondary alcohol" : "primary alcohol");
  });

  graph.atoms.filter((atom) => atom.element === "S").forEach((sulfur) => {
    const bonds = bondsForAtom(graph, sulfur.id);
    const carbonBonds = bonds.filter((bond) => bond.order === "single" && otherAtom(graph, bond, sulfur.id)?.element === "C");
    if (!sulfur.charge && carbonBonds.length === 1 && explicitBondCount(graph, sulfur.id) <= 1) groups.add("thiol");
    if (sulfur.charge < 0 && carbonBonds.length === 1) groups.add("thiolate");
  });

  graph.atoms.filter((atom) => atom.element === "N").forEach((nitrogen) => {
    if (isAmideNitrogen(graph, nitrogen.id)) return;
    if (nitrogen.charge > 0) {
      groups.add("ammonium");
      return;
    }
    if (bondsForAtom(graph, nitrogen.id).some((bond) => bond.order === "single" && otherAtom(graph, bond, nitrogen.id)?.element === "C")) {
      groups.add("amine");
    }
  });

  graph.atoms.filter((atom) => atom.element === "C").forEach((carbon) => {
    if (!carbonylOxygen(graph, carbon.id)) return;
    if (singleBondHalogen(graph, carbon.id, "Cl")) {
      groups.add("acid chloride");
      return;
    }
    if (singleBondNitrogen(graph, carbon.id)) {
      groups.add("amide");
      return;
    }
    if (findAcidAnhydrideAtCarbon(graph, carbon.id)) {
      groups.add("acid anhydride");
      return;
    }
    if (singleBondOxygen(graph, carbon.id, { charged: false, carbonAttached: true })) {
      groups.add("ester");
      return;
    }
    if (singleBondOxygen(graph, carbon.id, { charged: false })) {
      groups.add("carboxylic acid");
      return;
    }
    if (singleBondOxygen(graph, carbon.id, { charged: true })) {
      groups.add("carboxylate");
      return;
    }
    const carbonNeighbors = carbonNeighborCount(graph, carbon.id);
    groups.add(carbonNeighbors >= 2 ? "ketone" : "aldehyde");
  });

  return buildAnalysis([...groups]);
}

function buildAnalysis(functionalGroups) {
  const cleanGroups = [...new Set(functionalGroups)].filter(Boolean);
  const pKaSites = pKaSitesForGroups(cleanGroups);
  return {
    functionalGroups: cleanGroups,
    tags: [...cleanGroups, ...pKaSites.map((site) => `pKa ${site.label}: ${site.value}`)],
    pKaSites
  };
}

function pKaSitesForGroups(groups) {
  const sites = [];
  if (groups.includes("carboxylic acid")) sites.push({ label: "carboxylic acid", value: "~4.8" });
  if (groups.includes("thiol")) sites.push({ label: "thiol", value: "~10" });
  if (groups.includes("thiolate")) sites.push({ label: "conjugate acid thiol", value: "~10" });
  if (groups.includes("amine")) sites.push({ label: "ammonium conjugate acid", value: "~9-11" });
  if (groups.includes("ammonium")) sites.push({ label: "ammonium N-H", value: "~9-11" });
  if (groups.includes("imine")) sites.push({ label: "iminium conjugate acid", value: "~6-8" });
  if (groups.includes("hemiaminal")) sites.push({ label: "hemiaminal N-H/O-H", value: "~10-16" });
  if (groups.includes("hemithioacetal") || groups.includes("hemithioketal")) sites.push({ label: "hemithioacetal O-H/S-H", value: "~10-16" });
  if (groups.some((group) => group.includes("alcohol"))) sites.push({ label: "alcohol", value: "~16" });
  if (groups.includes("aldehyde")) sites.push({ label: "aldehyde alpha-H", value: "~17-20" });
  if (groups.includes("ketone")) sites.push({ label: "ketone alpha-H", value: "~20" });
  if (groups.includes("enolate")) sites.push({ label: "conjugate acid alpha-H", value: "~20" });
  if (groups.includes("alkoxide")) sites.push({ label: "conjugate acid alcohol", value: "~16-18" });
  if (groups.includes("alkyne")) sites.push({ label: "terminal alkyne", value: "~25" });
  if (groups.includes("alkene")) sites.push({ label: "alkene C-H", value: "~45" });
  return sites;
}

function reagentPkaSites(id) {
  const values = {
    hbr: [{ label: "hydrobromic acid", value: "<0" }],
    hcl: [{ label: "hydrochloric acid", value: "<0" }],
    h3o: [{ label: "hydronium", value: "~ -1.7" }],
    h2so4: [{ label: "sulfuric acid", value: "<0" }],
    tsoh: [{ label: "p-toluenesulfonic acid", value: "~ -2.8" }],
    mcpba: [{ label: "peroxyacid", value: "alkene -> epoxide" }],
    socl2: [{ label: "chlorinating reagent", value: "OH -> Cl" }],
    pbr3: [{ label: "brominating reagent", value: "alcohol OH -> Br" }],
    h2o: [{ label: "water", value: "~15.7" }],
    meoh: [{ label: "methanol", value: "~15.5" }],
    etoh: [{ label: "ethanol", value: "~16" }],
    nh3: [{ label: "ammonium conjugate acid", value: "~9.3" }],
    meNH2: [{ label: "methylammonium conjugate acid", value: "~10.6" }],
    "h2o-h2so4": [{ label: "sulfuric acid", value: "<0" }, { label: "water", value: "~15.7" }],
    naoh: [{ label: "water conjugate acid", value: "~15.7" }],
    et3n: [{ label: "triethylammonium conjugate acid", value: "~10.7" }],
    pyridine: [{ label: "pyridinium conjugate acid", value: "~5.2" }],
    nah: [{ label: "hydrogen conjugate acid", value: "~35" }],
    lda: [{ label: "diisopropylamine conjugate acid", value: "~36" }],
    naoet: [{ label: "ethanol conjugate acid", value: "~16" }],
    kotbu: [{ label: "tert-butanol conjugate acid", value: "~18" }],
    nabh4: [{ label: "hydride reagent", value: "basic/reducing" }],
    lialh4: [{ label: "hydride reagent", value: "strongly basic/reducing" }],
    pcc: [{ label: "pyridinium", value: "~5" }],
    "bh3-h2o2": [{ label: "hydrogen peroxide", value: "~11.6" }, { label: "water", value: "~15.7" }]
  };
  return values[id] || [];
}

function atomById(graph, id) {
  return graph.atoms.find((atom) => atom.id === id);
}

function bondsForAtom(graph, atomId) {
  return graph.bonds.filter((bond) => bond.from === atomId || bond.to === atomId);
}

function otherAtom(graph, bond, atomId) {
  return atomById(graph, bond.from === atomId ? bond.to : bond.from);
}

function bothElements(graph, bond, first, second) {
  const a = atomById(graph, bond.from);
  const b = atomById(graph, bond.to);
  return Boolean(a && b && ((a.element === first && b.element === second) || (a.element === second && b.element === first)));
}

function carbonylOxygen(graph, carbonId) {
  return bondsForAtom(graph, carbonId).some((bond) => {
    const other = otherAtom(graph, bond, carbonId);
    return bond.order === "double" && other?.element === "O";
  });
}

function singleBondOxygen(graph, carbonId, options = {}) {
  return bondsForAtom(graph, carbonId).some((bond) => {
    const other = otherAtom(graph, bond, carbonId);
    if (options.charged === true && !other?.charge) return false;
    if (options.charged === false && other?.charge) return false;
    if (options.carbonAttached === true && !attachedAtoms(graph, other?.id).some((atom) => atom.element === "C" && atom.id !== carbonId)) return false;
    return bond.order === "single" && other?.element === "O";
  });
}

function singleBondNitrogen(graph, carbonId) {
  return bondsForAtom(graph, carbonId).some((bond) => {
    const other = otherAtom(graph, bond, carbonId);
    return bond.order === "single" && other?.element === "N";
  });
}

function isAmideNitrogen(graph, nitrogenId) {
  return bondsForAtom(graph, nitrogenId).some((bond) => {
    const carbon = otherAtom(graph, bond, nitrogenId);
    return bond.order === "single" && carbon?.element === "C" && carbonylOxygen(graph, carbon.id);
  });
}

function singleBondHalogen(graph, carbonId, element = "") {
  return bondsForAtom(graph, carbonId).some((bond) => {
    const other = otherAtom(graph, bond, carbonId);
    if (bond.order !== "single") return false;
    if (!["F", "Cl", "Br", "I"].includes(other?.element)) return false;
    return !element || other.element === element;
  });
}

function detectAcetalFamily(graph) {
  const groups = [];
  graph.atoms.filter((atom) => atom.element === "C").forEach((carbon) => {
    if (carbonylOxygen(graph, carbon.id)) return;
    const heteroBonds = bondsForAtom(graph, carbon.id)
      .filter((bond) => bond.order === "single")
      .map((bond) => ({ bond, atom: otherAtom(graph, bond, carbon.id) }))
      .filter((item) => ["O", "S", "N"].includes(item.atom?.element));
    const oxygenItems = heteroBonds.filter((item) => item.atom.element === "O");
    const sulfurItems = heteroBonds.filter((item) => item.atom.element === "S");
    const nitrogenItems = heteroBonds.filter((item) => item.atom.element === "N");
    const alkoxyCount = oxygenItems.filter((item) => oxygenHasCarbonSubstituent(graph, item.atom.id, carbon.id)).length;
    const hydroxyCount = oxygenItems.filter((item) => !item.atom.charge && implicitHydrogenCount(graph, item.atom.id) > 0).length;
    const thioalkylCount = sulfurItems.filter((item) => sulfurHasCarbonSubstituent(graph, item.atom.id, carbon.id)).length;
    const thiolCount = sulfurItems.filter((item) => !item.atom.charge && implicitHydrogenCount(graph, item.atom.id) > 0).length;
    const carbonNeighbors = carbonNeighborCount(graph, carbon.id);
    if (alkoxyCount >= 2) groups.push(carbonNeighbors >= 2 ? "ketal" : "acetal");
    if (alkoxyCount >= 1 && hydroxyCount >= 1) groups.push(carbonNeighbors >= 2 ? "hemiketal" : "hemiacetal");
    if (thioalkylCount >= 2) groups.push(carbonNeighbors >= 2 ? "thioketal" : "thioacetal");
    if (thioalkylCount >= 1 && hydroxyCount + thiolCount >= 1) groups.push(carbonNeighbors >= 2 ? "hemithioketal" : "hemithioacetal");
    if (nitrogenItems.length >= 1 && hydroxyCount >= 1) groups.push("hemiaminal");
  });
  return [...new Set(groups)];
}

function oxygenHasCarbonSubstituent(graph, oxygenId, carbonylCarbonId = "") {
  return bondsForAtom(graph, oxygenId).some((bond) => {
    const atom = otherAtom(graph, bond, oxygenId);
    return bond.order === "single" && atom?.element === "C" && atom.id !== carbonylCarbonId;
  });
}

function sulfurHasCarbonSubstituent(graph, sulfurId, carbonylCarbonId = "") {
  return bondsForAtom(graph, sulfurId).some((bond) => {
    const atom = otherAtom(graph, bond, sulfurId);
    return bond.order === "single" && atom?.element === "C" && atom.id !== carbonylCarbonId;
  });
}

function findImine(graph) {
  for (const bond of graph.bonds) {
    if (bond.order !== "double" || !bothElements(graph, bond, "C", "N")) continue;
    const carbon = atomById(graph, bond.from)?.element === "C" ? atomById(graph, bond.from) : atomById(graph, bond.to);
    const nitrogen = atomById(graph, bond.from)?.element === "N" ? atomById(graph, bond.from) : atomById(graph, bond.to);
    if (carbon && nitrogen && !isAmideNitrogen(graph, nitrogen.id)) return { bond, carbon, nitrogen };
  }
  return null;
}

function carbonNeighborCount(graph, carbonId) {
  return bondsForAtom(graph, carbonId)
    .map((bond) => otherAtom(graph, bond, carbonId))
    .filter((atom) => atom?.element === "C").length;
}

function tooltipText(item) {
  const tags = item.tags?.length ? item.tags.join("\n") : "No tagged functional groups";
  return `${item.name}\n${tags}`;
}

function defaultStructureSvg(id) {
  const stroke = `stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"`;
  const thin = `stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;
  const hetero = `fill="var(--atom-oxygen)" font-size="16" font-weight="800"`;
  const heteroAtom = `fill="var(--atom-oxygen)" font-size="16" font-weight="800" text-anchor="middle"`;
  const halogen = `fill="var(--atom-halogen)" font-size="16" font-weight="800"`;
  const svgs = {
    cyclohexene: `<svg class="molecule-svg" viewBox="0 0 112 92" aria-hidden="true">
      <polyline points="56,10 88,28 88,64 56,82 24,64 24,28" fill="none" ${stroke}/>
      <line x1="24" y1="28" x2="56" y2="10" ${thin}/>
      <line x1="29" y1="36" x2="56" y2="21" ${thin}/>
    </svg>`,
    "1-methylcyclohexene": `<svg class="molecule-svg" viewBox="0 0 126 94" aria-hidden="true">
      <polyline points="50,12 82,30 82,66 50,84 18,66 18,30" fill="none" ${stroke}/>
      <line x1="18" y1="30" x2="50" y2="12" ${thin}/>
      <line x1="24" y1="38" x2="50" y2="24" ${thin}/>
      <line x1="82" y1="30" x2="109" y2="15" ${stroke}/>
    </svg>`,
    "2-butanol": `<svg class="molecule-svg" viewBox="0 0 126 86" aria-hidden="true">
      <polyline points="14,56 42,36 70,56 98,36" fill="none" ${stroke}/>
      <line x1="42" y1="36" x2="42" y2="24" ${stroke}/>
      <text x="42" y="19" ${heteroAtom}>O</text>
      <text x="49" y="19" ${hetero}>H</text>
    </svg>`,
    "1-bromobutane": `<svg class="molecule-svg" viewBox="0 0 132 86" aria-hidden="true">
      <polyline points="14,56 42,36 70,56 98,36" fill="none" ${stroke}/>
      <line x1="98" y1="36" x2="105" y2="31" ${stroke}/>
      <text x="110" y="29" ${halogen}>Br</text>
    </svg>`,
    acetone: `<svg class="molecule-svg" viewBox="0 0 116 86" aria-hidden="true">
      <line x1="22" y1="54" x2="52" y2="36" ${stroke}/>
      <line x1="52" y1="36" x2="82" y2="54" ${stroke}/>
      <line x1="49" y1="34" x2="49" y2="23" ${thin}/>
      <line x1="55" y1="34" x2="55" y2="23" ${thin}/>
      <text x="52" y="18" ${heteroAtom}>O</text>
    </svg>`,
    "acetic-acid": `<svg class="molecule-svg" viewBox="0 0 132 88" aria-hidden="true">
      <line x1="18" y1="54" x2="54" y2="38" ${stroke}/>
      <line x1="51" y1="36" x2="51" y2="24" ${thin}/>
      <line x1="57" y1="36" x2="57" y2="24" ${thin}/>
      <text x="54" y="19" ${heteroAtom}>O</text>
      <line x1="54" y1="38" x2="76" y2="51" ${stroke}/>
      <text x="83" y="60" ${heteroAtom}>O</text>
      <text x="90" y="60" ${hetero}>H</text>
    </svg>`,
    bromocyclohexane: `<svg class="molecule-svg" viewBox="0 0 140 100" aria-hidden="true">
      <polygon points="52,10 84,28 84,64 52,82 20,64 20,28" fill="none" ${stroke}/>
      <line x1="84" y1="28" x2="109" y2="14" ${stroke}/>
      <text x="115" y="14" ${halogen}>Br</text>
    </svg>`,
    cyclohexane: `<svg class="molecule-svg" viewBox="0 0 112 92" aria-hidden="true">
      <polygon points="56,10 88,28 88,64 56,82 24,64 24,28" fill="none" ${stroke}/>
    </svg>`,
    "2-methylcyclohexanol": `<svg class="molecule-svg" viewBox="0 0 126 98" aria-hidden="true">
      <polygon points="50,12 82,30 82,66 50,84 18,66 18,30" fill="none" ${stroke}/>
      <line x1="82" y1="66" x2="107" y2="80" ${stroke}/>
      <line x1="82" y1="30" x2="92" y2="24" ${stroke}/>
      <text x="99" y="22" ${heteroAtom}>O</text>
      <text x="106" y="22" ${hetero}>H</text>
    </svg>`,
    "2-butanone": `<svg class="molecule-svg" viewBox="0 0 126 86" aria-hidden="true">
      <polyline points="14,56 42,36 70,56 98,36" fill="none" ${stroke}/>
      <line x1="39" y1="34" x2="39" y2="23" ${thin}/>
      <line x1="45" y1="34" x2="45" y2="23" ${thin}/>
      <text x="42" y="18" ${heteroAtom}>O</text>
    </svg>`,
    "2-propanol": `<svg class="molecule-svg" viewBox="0 0 110 86" aria-hidden="true">
      <line x1="16" y1="56" x2="54" y2="36" ${stroke}/>
      <line x1="54" y1="36" x2="92" y2="56" ${stroke}/>
      <line x1="54" y1="36" x2="54" y2="24" ${stroke}/>
      <text x="54" y="19" ${heteroAtom}>O</text>
      <text x="61" y="19" ${hetero}>H</text>
    </svg>`,
    "1-butanol": `<svg class="molecule-svg" viewBox="0 0 132 86" aria-hidden="true">
      <polyline points="14,56 42,36 70,56 98,36" fill="none" ${stroke}/>
      <line x1="98" y1="36" x2="105" y2="32" ${stroke}/>
      <text x="112" y="30" ${heteroAtom}>O</text>
      <text x="119" y="30" ${hetero}>H</text>
    </svg>`
  };
  return svgs[id] || "";
}

function createId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `lab-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function createDefaultGraph() {
  return {
    atoms: [{ id: "a1", element: "C", x: 0, y: 0 }],
    bonds: [],
    selectedAtomId: "a1",
    selectedElement: "C",
    nextBond: "single",
    direction: "auto",
    history: []
  };
}

function cloneGraph(graph) {
  return {
    ...graph,
    atoms: graph.atoms.map((atom) => ({ ...atom })),
    bonds: graph.bonds.map((bond) => ({ ...bond })),
    history: [...(graph.history || [])]
  };
}

function saveBuilderHistory() {
  const snapshot = cloneGraph(state.builder);
  snapshot.history = [];
  state.builder.history.push(snapshot);
  if (state.builder.history.length > 30) state.builder.history.shift();
}

function explicitBondCount(graph, atomId) {
  return graph.bonds
    .filter((bond) => bond.from === atomId || bond.to === atomId)
    .reduce((sum, bond) => sum + BOND_ORDER[bond.order], 0);
}

function canTakeBond(graph, atomId, bondOrder) {
  const atom = graph.atoms.find((item) => item.id === atomId);
  if (!atom) return false;
  return explicitBondCount(graph, atomId) + bondOrder <= VALENCE[atom.element];
}

function graphIsValid(graph) {
  return graph.atoms.every((atom) => explicitBondCount(graph, atom.id) <= VALENCE[atom.element]);
}

function validateProductGraph(graph) {
  const errors = [];
  if (!graph || !Array.isArray(graph.atoms) || !Array.isArray(graph.bonds)) return ["Missing molecule graph."];
  const ids = new Set();
  graph.atoms.forEach((atom) => {
    if (!atom.id) errors.push("Atom is missing an id.");
    if (ids.has(atom.id)) errors.push(`Duplicate atom id ${atom.id}.`);
    ids.add(atom.id);
    if (!(atom.element in VALENCE)) errors.push(`Unknown element ${atom.element}.`);
  });
  const bondKeys = new Set();
  graph.bonds.forEach((bond) => {
    if (!ids.has(bond.from) || !ids.has(bond.to)) errors.push("Bond references a missing atom.");
    if (!BOND_ORDER[bond.order]) errors.push(`Unsupported bond order ${bond.order}.`);
    const key = [bond.from, bond.to].sort().join("-");
    if (bondKeys.has(key)) errors.push("Duplicate bond between the same atoms.");
    bondKeys.add(key);
  });
  graph.atoms.forEach((atom) => {
    if (explicitBondCount(graph, atom.id) > (VALENCE[atom.element] ?? 0)) errors.push(`${atom.element} exceeds normal valence.`);
  });
  graph.bonds.forEach((bond) => {
    const a = atomById(graph, bond.from);
    const b = atomById(graph, bond.to);
    if (!a || !b) return;
    if (["Na", "Li", "K", "Mg", "Cu"].includes(a.element) || ["Na", "Li", "K", "Mg", "Cu"].includes(b.element)) errors.push("Counterions should be close to charged atoms, not covalently bonded.");
    if ((a.element === "H" || b.element === "H") && bond.order !== "single") errors.push("Hydrogen can only have a single bond.");
  });
  return errors;
}

function graphIsChemicallyRenderable(graph) {
  return validateProductGraph(graph).length === 0;
}

function atomLabel(atom, graph) {
  const sameElements = graph.atoms.filter((item) => item.element === atom.element);
  return `${atom.element}${sameElements.findIndex((item) => item.id === atom.id) + 1}`;
}

function addAtomToBuilder(element = state.builder.selectedElement) {
  const selected = state.builder.atoms.find((atom) => atom.id === state.builder.selectedAtomId);
  if (!selected) return;
  const orderValue = BOND_ORDER[state.builder.nextBond];
  if (!canTakeBond(state.builder, selected.id, orderValue) || orderValue > VALENCE[element]) {
    setOutput("That bond would exceed normal valence for the selected atoms.", "warning");
    return;
  }

  saveBuilderHistory();
  const [dx, dy] = chooseNewAtomOffset(state.builder, selected);
  const newAtom = {
    id: createId(),
    element,
    x: selected.x + dx,
    y: selected.y + dy
  };
  state.builder.atoms.push(newAtom);
  state.builder.bonds.push({ from: selected.id, to: newAtom.id, order: state.builder.nextBond });
  state.builder.selectedAtomId = newAtom.id;
  renderBuilder();
}

function setBuilderElement(element) {
  state.builder.selectedElement = element;
  document.querySelectorAll(".atom-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.atom === element);
  });
}

function setBuilderBond(bond) {
  state.builder.nextBond = bond;
  document.querySelectorAll(".bond-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.bond === bond);
  });
}

function setBuilderDirection(direction) {
  state.builder.direction = direction;
  document.querySelectorAll(".direction-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.direction === direction);
  });
}

function chooseNewAtomOffset(graph, selected) {
  if (graph.direction !== "auto") return DIRECTIONS[graph.direction];

  const neighbors = graph.bonds
    .filter((bond) => bond.from === selected.id || bond.to === selected.id)
    .map((bond) => graph.atoms.find((atom) => atom.id === (bond.from === selected.id ? bond.to : bond.from)))
    .filter(Boolean);

  if (!neighbors.length) return DIRECTIONS["down-right"];

  if (neighbors.length === 1) {
    const neighbor = neighbors[0];
    const movingRight = selected.x >= neighbor.x;
    const dx = movingRight ? 62 : -62;
    const dy = selected.y <= neighbor.y ? 42 : -42;
    return [dx, dy];
  }

  const candidates = [
    DIRECTIONS["up-right"],
    DIRECTIONS["down-right"],
    DIRECTIONS["up-left"],
    DIRECTIONS["down-left"],
    DIRECTIONS.up,
    DIRECTIONS.down,
    DIRECTIONS.right,
    DIRECTIONS.left
  ];
  return candidates.find(([dx, dy]) => {
    const x = selected.x + dx;
    const y = selected.y + dy;
    return !graph.atoms.some((atom) => Math.hypot(atom.x - x, atom.y - y) < 42);
  }) || DIRECTIONS["up-right"];
}

function deleteSelectedAtom() {
  if (state.builder.atoms.length <= 1) return;
  saveBuilderHistory();
  const selectedId = state.builder.selectedAtomId;
  state.builder.atoms = state.builder.atoms.filter((atom) => atom.id !== selectedId);
  state.builder.bonds = state.builder.bonds.filter((bond) => bond.from !== selectedId && bond.to !== selectedId);
  state.builder.selectedAtomId = state.builder.atoms[0].id;
  renderBuilder();
}

function undoBuilder() {
  const previous = state.builder.history.pop();
  if (!previous) return;
  const history = state.builder.history;
  state.builder = previous;
  state.builder.history = history;
  renderBuilder();
}

function clearBuilder() {
  if (state.jsmeApplet) {
    state.jsmeApplet.clear();
    updateSketcherSummary();
    return;
  }
  state.builder = createDefaultGraph();
  setBuilderElement("C");
  setBuilderBond("single");
  setBuilderDirection("auto");
  renderBuilder();
}

function buildFromName() {
  if (state.jsmeApplet) {
    const value = nameInput.value.trim();
    if (!value) return;
    try {
      state.jsmeApplet.readGenericMolecularInput(value);
      updateSketcherSummary();
    } catch {
      setOutput("JSME could not load that input. Try a SMILES string or molfile.", "warning");
    }
    return;
  }
  const parsed = parseSimpleName(nameInput.value.trim());
  if (!parsed) {
    setOutput("I can build common unbranched alkanes, alkenes, alkynes, alcohols, ketones, aldehydes, carboxylic acids, and simple haloalkanes for now.", "warning");
    return;
  }
  saveBuilderHistory();
  state.builder = parsed;
  state.builder.history = [];
  renderBuilder();
}

function parseSimpleName(rawName) {
  const name = rawName.toLowerCase().replaceAll("-", "").replaceAll(" ", "");
  const common = {
    formicacid: { n: 1, group: "carboxylic acid" },
    aceticacid: { n: 2, group: "carboxylic acid" },
    acetone: { n: 3, group: "ketone", loc: 2 },
    isopropanol: { n: 3, group: "alcohol", loc: 2 }
  };
  if (common[name]) return graphFromSpec(common[name]);

  const prefixMatch = PREFIX.map((prefix, index) => ({ prefix, index }))
    .filter((item) => item.prefix)
    .sort((a, b) => b.prefix.length - a.prefix.length)
    .find((item) => name.includes(item.prefix));
  if (!prefixMatch) return null;

  const locMatch = rawName.match(/(\d+)/);
  const loc = locMatch ? Number(locMatch[1]) : 1;
  const halogen = ["bromo", "chloro", "fluoro", "iodo"].find((item) => name.includes(item));
  const group = name.includes("oicacid") || name.includes("carboxylicacid") ? "carboxylic acid"
    : name.includes("al") ? "aldehyde"
    : name.includes("one") ? "ketone"
    : name.includes("ol") ? "alcohol"
    : name.includes("yne") ? "alkyne"
    : name.includes("ene") ? "alkene"
    : halogen ? "haloalkane"
    : "alkane";

  return graphFromSpec({
    n: prefixMatch.index,
    group,
    loc,
    halogen: { fluoro: "F", chloro: "Cl", bromo: "Br", iodo: "I" }[halogen] || null
  });
}

function graphFromSpec(spec) {
  const atoms = [];
  const bonds = [];
  for (let i = 0; i < spec.n; i += 1) {
    atoms.push({ id: `a${i + 1}`, element: "C", x: i * 62, y: i % 2 ? 42 : 0 });
    if (i > 0) bonds.push({ from: `a${i}`, to: `a${i + 1}`, order: "single" });
  }

  if (spec.group === "alkene" && spec.n > 1) bonds[Math.max(0, Math.min(spec.loc - 1, bonds.length - 1))].order = "double";
  if (spec.group === "alkyne" && spec.n > 1) bonds[Math.max(0, Math.min(spec.loc - 1, bonds.length - 1))].order = "triple";

  const attachTo = Math.max(1, Math.min(spec.loc || 1, spec.n));
  if (spec.group === "alcohol") {
    const alcoholBond = addAttachedAtomAtBestAngle({ atoms, bonds }, `a${attachTo}`, "O", "single");
    if (createsLikelyStereocenter({ atoms, bonds }, `a${attachTo}`)) alcoholBond.stereo = randomStereo();
  }
  if (spec.group === "haloalkane") addAttachedAtom(atoms, bonds, `a${attachTo}`, spec.halogen || "Br", 0, -58, "single");
  if (spec.group === "ketone") addAttachedAtomAtBestAngle({ atoms, bonds }, `a${Math.max(2, Math.min(attachTo, spec.n - 1))}`, "O", "double");
  if (spec.group === "aldehyde") {
    addAttachedAtomAtBestAngle({ atoms, bonds }, "a1", "O", "double");
    addAldehydeHydrogen({ atoms, bonds }, "a1");
  }
  if (spec.group === "carboxylic acid") {
    addAttachedAtom(atoms, bonds, "a1", "O", 0, -58, "double");
    addAttachedAtom(atoms, bonds, "a1", "O", -44, 44, "single");
  }

  return { atoms, bonds, selectedAtomId: atoms[0].id, selectedElement: "C", nextBond: "single", direction: "auto", history: [] };
}

function addAttachedAtom(atoms, bonds, parentId, element, dx, dy, order) {
  const parent = atoms.find((atom) => atom.id === parentId);
  const id = `a${atoms.length + 1}`;
  const bond = { from: parentId, to: id, order };
  atoms.push({ id, element, x: parent.x + dx, y: parent.y + dy });
  bonds.push(bond);
  return bond;
}

function addAttachedAtomAtBestAngle(graph, parentId, element, order) {
  const parent = graph.atoms.find((atom) => atom.id === parentId);
  const position = trigonalSubstituentPosition(graph, parent);
  const id = `a${graph.atoms.length + 1}`;
  const bond = { from: parentId, to: id, order };
  graph.atoms.push({ id, element, x: position.x, y: position.y });
  graph.bonds.push(bond);
  return bond;
}

function randomStereo() {
  return Math.random() < 0.5 ? "wedge" : "dash";
}

function addAldehydeHydrogen(graph, carbonId) {
  const carbon = graph.atoms.find((atom) => atom.id === carbonId);
  const existing = graph.bonds
    .filter((bond) => bond.from === carbonId || bond.to === carbonId)
    .map((bond) => graph.atoms.find((atom) => atom.id === (bond.from === carbonId ? bond.to : bond.from)))
    .filter(Boolean);
  const oxygen = existing.find((atom) => atom.element === "O");
  const carbonNeighbor = existing.find((atom) => atom.element === "C");
  if (!carbonNeighbor && oxygen) {
    const oxygenAngle = Math.atan2(oxygen.y - carbon.y, oxygen.x - carbon.x);
    [oxygenAngle + (120 * Math.PI / 180), oxygenAngle - (120 * Math.PI / 180)].forEach((angle) => {
      const id = `a${graph.atoms.length + 1}`;
      graph.atoms.push({ id, element: "H", x: carbon.x + Math.cos(angle) * 46, y: carbon.y + Math.sin(angle) * 46 });
      graph.bonds.push({ from: carbonId, to: id, order: "single" });
    });
    return;
  }
  const reference = carbonNeighbor || oxygen;
  const referenceAngle = Math.atan2(reference.y - carbon.y, reference.x - carbon.x);
  const oxygenAngle = oxygen ? Math.atan2(oxygen.y - carbon.y, oxygen.x - carbon.x) : referenceAngle - (120 * Math.PI / 180);
  const candidates = [referenceAngle - (120 * Math.PI / 180), referenceAngle + (120 * Math.PI / 180)];
  const angle = angleDistance(candidates[0], oxygenAngle) > angleDistance(candidates[1], oxygenAngle) ? candidates[0] : candidates[1];
  const id = `a${graph.atoms.length + 1}`;
  graph.atoms.push({ id, element: "H", x: carbon.x + Math.cos(angle) * 46, y: carbon.y + Math.sin(angle) * 46 });
  graph.bonds.push({ from: carbonId, to: id, order: "single" });
}

function inferMolecule(graph) {
  const formula = inferFormula(graph);
  const functionalClass = inferFunctionalClass(graph);
  const name = inferName(graph, functionalClass);
  return { name, formula, functionalClass };
}

function inferFormula(graph) {
  const counts = {};
  graph.atoms.forEach((atom) => {
    counts[atom.element] = (counts[atom.element] || 0) + 1;
    const hydrogens = implicitHydrogenCount(graph, atom.id);
    if (hydrogens) counts.H = (counts.H || 0) + hydrogens;
  });
  const order = ["C", "H", "N", "O", "F", "Cl", "Br", "I", "B", "S", "Na", "Li", "K", "Mg", "Cu"];
  return order
    .filter((element) => counts[element])
    .map((element) => `${element}${counts[element] > 1 ? counts[element] : ""}`)
    .join("");
}

function inferFunctionalClass(graph) {
  const hasTripleCC = graph.bonds.some((bond) => bond.order === "triple" && bothElements(graph, bond, "C", "C"));
  const hasDoubleCC = graph.bonds.some((bond) => bond.order === "double" && bothElements(graph, bond, "C", "C") && !isAromaticLikeBond(graph, bond));
  const carbonylBonds = graph.bonds.filter((bond) => bond.order === "double" && bothElements(graph, bond, "C", "O"));
  const hasCO = carbonylBonds.length > 0;
  const acetalFamily = detectAcetalFamily(graph);
  const hasOH = graph.atoms.some((atom) => atom.element === "O" && !atom.charge && bondsForAtom(graph, atom.id).length === 1 && bondsForAtom(graph, atom.id)[0].order === "single");
  const hasEther = graph.atoms.some((atom) => atom.element === "O" && !atom.charge && bondsForAtom(graph, atom.id).length === 2 && bondsForAtom(graph, atom.id).every((bond) => bond.order === "single" && otherAtom(graph, bond, atom.id)?.element === "C"));
  const hasThioether = graph.atoms.some((atom) => atom.element === "S" && !atom.charge && bondsForAtom(graph, atom.id).length === 2 && bondsForAtom(graph, atom.id).every((bond) => bond.order === "single" && otherAtom(graph, bond, atom.id)?.element === "C"));
  const hasThiol = graph.atoms.some((atom) => atom.element === "S" && !atom.charge && bondsForAtom(graph, atom.id).some((bond) => bond.order === "single" && otherAtom(graph, bond, atom.id)?.element === "C") && implicitHydrogenCount(graph, atom.id) > 0);
  const hasAmine = graph.atoms.some((atom) => atom.element === "N" && !atom.charge && !isAmideNitrogen(graph, atom.id) && bondsForAtom(graph, atom.id).some((bond) => bond.order === "single" && otherAtom(graph, bond, atom.id)?.element === "C"));
  const hasThiolate = graph.atoms.some((atom) => atom.element === "S" && atom.charge < 0);
  const hasAmmonium = graph.atoms.some((atom) => atom.element === "N" && atom.charge > 0);
  const hasHalogen = graph.atoms.some((atom) => ["F", "Cl", "Br", "I"].includes(atom.element));
  if (findEnolate(graph)) return "enolate";
  if (hasAmmonium) return "ammonium";
  if (hasThiolate) return "thiolate";
  if (findEpoxide(graph)) return "epoxide";
  if (findImine(graph)) return "imine";
  if (acetalFamily.includes("ketal")) return "ketal";
  if (acetalFamily.includes("acetal")) return "acetal";
  if (acetalFamily.includes("hemiketal")) return "hemiketal";
  if (acetalFamily.includes("hemiacetal")) return "hemiacetal";
  if (acetalFamily.includes("thioketal")) return "thioketal";
  if (acetalFamily.includes("thioacetal")) return "thioacetal";
  if (acetalFamily.includes("hemithioketal")) return "hemithioketal";
  if (acetalFamily.includes("hemithioacetal")) return "hemithioacetal";
  if (acetalFamily.includes("hemiaminal")) return "hemiaminal";
  const hasAcidChloride = graph.atoms.some((atom) => atom.element === "C" && carbonylOxygen(graph, atom.id) && singleBondHalogen(graph, atom.id, "Cl"));
  const hasAmide = graph.atoms.some((atom) => atom.element === "C" && carbonylOxygen(graph, atom.id) && singleBondNitrogen(graph, atom.id));
  const hasEster = graph.atoms.some((atom) => atom.element === "C" && carbonylOxygen(graph, atom.id) && singleBondOxygen(graph, atom.id, { charged: false, carbonAttached: true }));
  if (hasAcidChloride) return "acid chloride";
  if (hasAmide) return "amide";
  if (hasEster) return "ester";
  if (hasEther) return "ether";
  if (hasThioether) return "thioether";
  if (hasAmine) return "amine";
  if (hasThiol) return "thiol";
  if (hasCO && hasOH) return "carboxylic acid";
  if (hasCO) {
    const hasTerminalCarbonyl = carbonylBonds.some((bond) => {
      const carbonylCarbon = graph.atoms.find((atom) => {
        return (atom.id === bond.from || atom.id === bond.to) && atom.element === "C";
      });
      if (!carbonylCarbon) return false;
      return graph.bonds.filter((candidate) => candidate.from === carbonylCarbon.id || candidate.to === carbonylCarbon.id)
        .map((candidate) => graph.atoms.find((atom) => atom.id === (candidate.from === carbonylCarbon.id ? candidate.to : candidate.from)))
        .filter((atom) => atom?.element === "C").length <= 1;
    });
    return hasTerminalCarbonyl ? "aldehyde" : "ketone";
  }
  if (hasOH) return "alcohol";
  if (hasTripleCC) return "alkyne";
  if (hasDoubleCC) return "alkene";
  if (hasHalogen) return "alkyl halide";
  return "alkane";
}

function bothElements(graph, bond, a, b) {
  const from = graph.atoms.find((atom) => atom.id === bond.from)?.element;
  const to = graph.atoms.find((atom) => atom.id === bond.to)?.element;
  return (from === a && to === b) || (from === b && to === a);
}

function inferName(graph, functionalClass) {
  const commonFormula = inferFormula(graph);
  const commonName = commonNameFor(commonFormula, functionalClass);
  if (commonName) return commonName;
  const nameParts = analyzeGraphName(graph, functionalClass);
  if (!nameParts) return "unsupported structure";
  return buildIupacName(nameParts, functionalClass);
}

function commonNameFor(formula, functionalClass) {
  const key = `${formula}|${functionalClass}`;
  const names = {
    "CH4O|alcohol": "methanol",
    "C2H6O|alcohol": "ethanol",
    "CH2O|aldehyde": "methanal (formaldehyde)",
    "C2H4O|aldehyde": "ethanal (acetaldehyde)",
    "CH2O2|carboxylic acid": "methanoic acid (formic acid)",
    "C2H4O2|carboxylic acid": "ethanoic acid (acetic acid)",
    "CHOCl|acid chloride": "methanoyl chloride (formyl chloride)",
    "C2H3OCl|acid chloride": "ethanoyl chloride (acetyl chloride)",
    "C3H6O|ketone": "propan-2-one (acetone)"
  };
  return names[key] || "";
}

function analyzeGraphName(graph, functionalClass) {
  const chain = longestCarbonChain(graph);
  if (!chain.length) return null;
  const orientations = [chain, [...chain].reverse()].map((oriented) => scoreChainOrientation(graph, oriented, functionalClass));
  orientations.sort((a, b) => compareScores(a.score, b.score));
  return orientations[0];
}

function longestCarbonChain(graph) {
  const carbons = graph.atoms.filter((atom) => atom.element === "C").map((atom) => atom.id);
  let best = [];
  const visit = (current, path) => {
    if (path.length > best.length) best = [...path];
    carbonNeighbors(graph, current).forEach((next) => {
      if (!path.includes(next)) visit(next, [...path, next]);
    });
  };
  carbons.forEach((id) => visit(id, [id]));
  return best;
}

function carbonNeighbors(graph, atomId) {
  return graph.bonds
    .filter((bond) => bond.from === atomId || bond.to === atomId)
    .map((bond) => graph.atoms.find((atom) => atom.id === (bond.from === atomId ? bond.to : bond.from)))
    .filter((atom) => atom?.element === "C")
    .map((atom) => atom.id);
}

function scoreChainOrientation(graph, chain, functionalClass) {
  const locants = {
    suffix: [],
    multiple: [],
    substituent: []
  };
  const substituents = [];

  graph.bonds.forEach((bond) => {
    const fromIndex = chain.indexOf(bond.from);
    const toIndex = chain.indexOf(bond.to);
    if (fromIndex >= 0 && toIndex >= 0 && fromIndex + 1 === toIndex) {
      if (bond.order === "double") locants.multiple.push(fromIndex + 1);
      if (bond.order === "triple") locants.multiple.push(fromIndex + 1);
    }
  });

  chain.forEach((atomId, index) => {
    const atomLocant = index + 1;
    attachedAtoms(graph, atomId).forEach((attached) => {
      if (chain.includes(attached.id)) return;
      const bond = graph.bonds.find((item) => {
        return (item.from === atomId && item.to === attached.id) || (item.to === atomId && item.from === attached.id);
      });
      if (attached.element === "O" && bond?.order === "single" && functionalClass === "alcohol") locants.suffix.push(atomLocant);
      if (attached.element === "O" && bond?.order === "double" && functionalClass === "ketone") locants.suffix.push(atomLocant);
      if (["F", "Cl", "Br", "I"].includes(attached.element)) {
        locants.substituent.push(atomLocant);
        substituents.push({ locant: atomLocant, name: { F: "fluoro", Cl: "chloro", Br: "bromo", I: "iodo" }[attached.element] });
      }
      if (attached.element === "C") {
        locants.substituent.push(atomLocant);
        substituents.push({ locant: atomLocant, name: "methyl" });
      }
    });
  });

  const terminalCarbonyl = graph.bonds.find((bond) => {
    return bond.order === "double"
      && bothElements(graph, bond, "C", "O")
      && chain.includes(bond.from) !== chain.includes(bond.to);
  });
  if (terminalCarbonyl && ["aldehyde", "carboxylic acid", "acid chloride"].includes(functionalClass)) {
    const carbonId = chain.includes(terminalCarbonyl.from) ? terminalCarbonyl.from : terminalCarbonyl.to;
    locants.suffix.push(chain.indexOf(carbonId) + 1);
  }

  return {
    chain,
    score: [
      ...normalizeScore(locants.suffix),
      ...normalizeScore(locants.multiple),
      ...normalizeScore(locants.substituent)
    ],
    suffixLocants: locants.suffix.sort((a, b) => a - b),
    multipleLocants: locants.multiple.sort((a, b) => a - b),
    substituents: substituents.sort((a, b) => a.name.localeCompare(b.name) || a.locant - b.locant)
  };
}

function attachedAtoms(graph, atomId) {
  return graph.bonds
    .filter((bond) => bond.from === atomId || bond.to === atomId)
    .map((bond) => graph.atoms.find((atom) => atom.id === (bond.from === atomId ? bond.to : bond.from)))
    .filter(Boolean);
}

function normalizeScore(values) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted.length ? sorted : [99];
}

function compareScores(a, b) {
  const length = Math.max(a.length, b.length);
  for (let i = 0; i < length; i += 1) {
    const delta = (a[i] ?? 99) - (b[i] ?? 99);
    if (delta !== 0) return delta;
  }
  return 0;
}

function buildIupacName(parts, functionalClass) {
  const n = parts.chain.length;
  const base = PREFIX[Math.min(n, PREFIX.length - 1)] || `${n}-carbon`;
  const substituentPrefix = parts.substituents.length
    ? `${parts.substituents.map((item) => `${item.locant}-${item.name}`).join("-")}-`
    : "";
  const multipleLocant = parts.multipleLocants[0];
  const suffixLocant = parts.suffixLocants[0];

  if (functionalClass === "carboxylic acid") return `${substituentPrefix}${base}anoic acid`;
  if (functionalClass === "acid chloride") return `${substituentPrefix}${base}anoyl chloride`;
  if (functionalClass === "aldehyde") return `${substituentPrefix}${base}anal`;
  if (functionalClass === "ketone") return `${substituentPrefix}${base}an-${suffixLocant || 2}-one`;
  if (functionalClass === "alcohol") return `${substituentPrefix}${base}an-${suffixLocant || 1}-ol`;
  if (functionalClass === "alkyne") return `${substituentPrefix}${multipleBondParent(base, n, multipleLocant, "yne")}`;
  if (functionalClass === "alkene") return `${substituentPrefix}${multipleBondParent(base, n, multipleLocant, "ene")}`;
  if (functionalClass === "alkyl halide" && parts.substituents.length) return `${substituentPrefix}${base}ane`;
  return `${substituentPrefix}${base}ane`;
}

function multipleBondParent(base, carbonCount, locant = 1, suffix) {
  if (carbonCount === 2) return `${base}${suffix}`;
  return `${base}-${locant}-${suffix}`;
}

function renderBuilder() {
  if (state.jsmeApplet) {
    updateSketcherSummary();
    return;
  }
  const inferred = inferMolecule(state.builder);
  inferredName.textContent = inferred.name;
  inferredFormula.textContent = inferred.formula;
  inferredClass.textContent = inferred.functionalClass;
  if (document.activeElement !== nameInput) nameInput.value = inferred.name;
  const selected = state.builder.atoms.find((atom) => atom.id === state.builder.selectedAtomId);
  selectedAtomLabel.textContent = `Selected: ${selected ? atomLabel(selected, state.builder) : "none"}`;
  const valid = graphIsValid(state.builder);
  valenceStatus.textContent = valid ? "Valence OK" : "Valence warning";
  valenceStatus.className = valid ? "" : "warning";
  builderPreview.innerHTML = graphSvg(state.builder, { interactive: true });
  builderPreview.querySelectorAll("[data-atom-id]").forEach((node) => {
    node.addEventListener("click", () => {
      state.builder.selectedAtomId = node.dataset.atomId;
      renderBuilder();
    });
  });
}

function graphSvg(graph, options = {}) {
  graph = options.interactive ? graph : layoutGraphForRendering(graph);
  if (!graph?.atoms?.length) return `<svg class="molecule-svg graph-svg" viewBox="0 0 220 160" aria-hidden="true"></svg>`;
  const padding = 70;
  const minX = Math.min(...graph.atoms.map((atom) => atom.x));
  const maxX = Math.max(...graph.atoms.map((atom) => atom.x));
  const minY = Math.min(...graph.atoms.map((atom) => atom.y));
  const maxY = Math.max(...graph.atoms.map((atom) => atom.y));
  const width = Math.max(220, maxX - minX + padding * 2);
  const height = Math.max(160, maxY - minY + padding * 2);
  const cx = (atom) => atom.x - minX + padding;
  const cy = (atom) => atom.y - minY + padding;
  const bonds = graph.bonds.map((bond) => {
    const a = graph.atoms.find((atom) => atom.id === bond.from);
    const b = graph.atoms.find((atom) => atom.id === bond.to);
    if (!a || !b) return "";
    return bondLines(cx(a), cy(a), cx(b), cy(b), bond.order, atomTrimRadius(a, graph, options), atomTrimRadius(b, graph, options), bond.stereo);
  }).join("");
  const atoms = graph.atoms.map((atom) => {
    const selected = options.interactive && atom.id === graph.selectedAtomId ? " selected" : "";
    const label = atom.label || (atom.element === "C" && graph.atoms.length > 1 ? "" : atom.element);
    const charge = atom.charge ? graphChargeSvg(cx(atom) + 13, cy(atom) - 14, atom.charge) : "";
    const implicitH = implicitHydrogenSvg(graph, atom, cx(atom), cy(atom));
    return `<g class="drawn-atom${selected}" data-atom-id="${atom.id}"><circle cx="${cx(atom)}" cy="${cy(atom)}" r="${options.interactive ? 15 : 2}" fill="${options.interactive ? "rgba(22,111,104,0.08)" : "transparent"}"/><text x="${cx(atom)}" y="${cy(atom) + 6}" text-anchor="middle" font-size="18" font-weight="800" fill="${atomColor(atom.element)}">${label}</text>${charge}${implicitH}</g>`;
  }).join("");
  return `<svg class="molecule-svg graph-svg" viewBox="0 0 ${width} ${height}" aria-hidden="true">${bonds}${atoms}</svg>`;
}

function layoutGraphForRendering(graph) {
  const layout = cloneGraph(graph);
  layout.bonds.forEach((bond) => {
    if (!bond.id) bond.id = createId();
  });
  layout.atoms.forEach((atom) => {
    atom.x = Number.isFinite(atom.x) ? atom.x : 0;
    atom.y = Number.isFinite(atom.y) ? atom.y : 0;
  });
  const errors = validateProductGraph(layout);
  if (errors.length) {
    layout.layoutErrors = errors;
    return layout;
  }
  layoutAcyclicTextbookComponents(layout);
  normalizeAcetalBranchPairs(layout);
  normalizeAcetalRings(layout);
  enforceCarbonylTrigonalGeometry(layout);
  enforceBentOxygenGeometry(layout);
  enforceCarbonChainZigzags(layout);
  enforceHeteroAttachedChainZigzags(layout);
  enforceTerminalHeteroAngles(layout);
  normalizeExplicitAldehydeHydrogenPositions(layout);
  normalizeAcetalRings(layout);
  normalizeOpenAcetalSideChains(layout);
  placeCounterions(layout);
  relaxCloseLabels(layout);
  return layout;
}

function normalizeExplicitAldehydeHydrogenPositions(graph) {
  graph.atoms
    .filter((atom) => atom.element === "C")
    .forEach((carbon) => {
      const carbonyl = bondsForAtom(graph, carbon.id)
        .map((bond) => ({ bond, atom: otherAtom(graph, bond, carbon.id) }))
        .find((item) => item.bond.order === "double" && item.atom?.element === "O");
      if (!carbonyl) return;
      const carbonNeighbor = bondsForAtom(graph, carbon.id)
        .map((bond) => otherAtom(graph, bond, carbon.id))
        .find((atom) => atom?.element === "C");
      const hydrogens = bondsForAtom(graph, carbon.id)
        .map((bond) => otherAtom(graph, bond, carbon.id))
        .filter((atom) => atom?.element === "H");
      if (!hydrogens.length) return;
      const oxygenAngle = Math.atan2(carbonyl.atom.y - carbon.y, carbonyl.atom.x - carbon.x);
      if (!carbonNeighbor) {
        const angles = [oxygenAngle + (120 * Math.PI / 180), oxygenAngle - (120 * Math.PI / 180)];
        hydrogens.slice(0, 2).forEach((hydrogen, index) => placeAtomAtAngle(hydrogen, carbon, angles[index] || angles[0], 46));
        return;
      }
      const carbonAngle = Math.atan2(carbonNeighbor.y - carbon.y, carbonNeighbor.x - carbon.x);
      const preferred = oppositeTrigonalAngle(oxygenAngle, carbonAngle);
      const candidates = [
        preferred,
        oxygenAngle + (120 * Math.PI / 180),
        oxygenAngle - (120 * Math.PI / 180),
        carbonAngle + (120 * Math.PI / 180),
        carbonAngle - (120 * Math.PI / 180)
      ];
      const best = candidates
        .map((angle) => {
          const x = carbon.x + Math.cos(angle) * 46;
          const y = carbon.y + Math.sin(angle) * 46;
          const minDistance = minOrDefault(graph.atoms
            .filter((atom) => atom.id !== carbon.id && !hydrogens.some((hydrogen) => hydrogen.id === atom.id))
            .map((atom) => Math.hypot(x - atom.x, y - atom.y)), 999);
          const anglePenalty = angleDistance(angle, preferred) * 6;
          return { angle, score: minDistance - anglePenalty };
        })
        .sort((a, b) => b.score - a.score)[0];
      hydrogens.forEach((hydrogen) => placeAtomAtAngle(hydrogen, carbon, best.angle, 46));
    });
}

function layoutAcyclicTextbookComponents(graph) {
  const components = covalentHeavyComponents(graph);
  let offsetX = 0;
  components.forEach((component) => {
    if (component.length === 1) {
      const atom = atomById(graph, component[0]);
      atom.x = offsetX;
      atom.y = 0;
      offsetX += 116;
      return;
    }
    if (componentHasCycle(graph, component)) {
      offsetX += componentWidth(graph, component) + 110;
      return;
    }
    layoutAcyclicComponent(graph, component, offsetX);
    offsetX += componentWidth(graph, component) + 110;
  });
}

function covalentHeavyComponents(graph) {
  const atoms = graph.atoms.filter((atom) => isLayoutHeavyAtom(atom));
  const atomIds = new Set(atoms.map((atom) => atom.id));
  const seen = new Set();
  const components = [];
  atoms.forEach((atom) => {
    if (seen.has(atom.id)) return;
    const stack = [atom.id];
    const ids = [];
    seen.add(atom.id);
    while (stack.length) {
      const id = stack.pop();
      ids.push(id);
      bondsForAtom(graph, id).forEach((bond) => {
        const other = otherAtom(graph, bond, id);
        if (!other || !atomIds.has(other.id) || seen.has(other.id)) return;
        seen.add(other.id);
        stack.push(other.id);
      });
    }
    components.push(ids);
  });
  return components;
}

function isLayoutHeavyAtom(atom) {
  return atom && atom.element !== "H" && !["Na", "Li", "K", "Mg", "Cu"].includes(atom.element);
}

function componentHasCycle(graph, component) {
  const ids = new Set(component);
  const edgeCount = graph.bonds.filter((bond) => ids.has(bond.from) && ids.has(bond.to)).length;
  return edgeCount >= component.length;
}

function normalizeComponentBondLengths(graph, component) {
  const ids = new Set(component);
  graph.bonds
    .filter((bond) => ids.has(bond.from) && ids.has(bond.to))
    .forEach((bond) => {
      const a = atomById(graph, bond.from);
      const b = atomById(graph, bond.to);
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const length = Math.hypot(dx, dy) || 1;
      if (length < 42 || length > 74) {
        b.x = a.x + (dx / length) * 58;
        b.y = a.y + (dy / length) * 58;
      }
    });
}

function componentWidth(graph, component) {
  const xs = component.map((id) => atomById(graph, id)?.x || 0);
  return Math.max(80, Math.max(...xs) - Math.min(...xs));
}

function layoutAcyclicComponent(graph, component, offsetX = 0) {
  const path = preferredTextbookPath(graph, component);
  const placed = new Set();
  const linearZone = alkyneLinearPathZone(graph, path);
  path.forEach((id, index) => {
    const atom = atomById(graph, id);
    atom.x = offsetX + index * 58;
    atom.y = pathYForTextbookLayout(index, linearZone);
    placed.add(id);
  });
  applyAlkeneStereoPathGeometry(graph, path);
  path.forEach((id) => {
    layoutBranchesFromAtom(graph, id, placed);
  });
}

function applyAlkeneStereoPathGeometry(graph, path) {
  for (let index = 0; index < path.length - 1; index += 1) {
    const bond = graph.bonds.find((item) => sameBond(item, path[index], path[index + 1]));
    if (bond?.order !== "double" || !["E", "Z"].includes(bond.stereo)) continue;
    for (let leftIndex = index; leftIndex >= 0; leftIndex -= 1) {
      const distance = index - leftIndex;
      const atom = atomById(graph, path[leftIndex]);
      atom.y = distance % 2 === 0 ? 0 : (bond.stereo === "Z" ? 34 : -34);
    }
    for (let rightIndex = index + 1; rightIndex < path.length; rightIndex += 1) {
      const distance = rightIndex - (index + 1);
      const atom = atomById(graph, path[rightIndex]);
      atom.y = distance % 2 === 0 ? 0 : 34;
    }
  }
}

function alkyneLinearPathZone(graph, path) {
  for (let index = 0; index < path.length - 1; index += 1) {
    const bond = graph.bonds.find((item) => sameBond(item, path[index], path[index + 1]));
    if (bond?.order === "triple") {
      return { start: Math.max(0, index - 1), end: Math.min(path.length - 1, index + 2) };
    }
  }
  return null;
}

function pathYForTextbookLayout(index, linearZone) {
  if (!linearZone) return index % 2 ? 34 : 0;
  if (index >= linearZone.start && index <= linearZone.end) return 0;
  if (index < linearZone.start) return (linearZone.start - index) % 2 ? -34 : 0;
  return (index - linearZone.end) % 2 ? 34 : 0;
}

function preferredTextbookPath(graph, component) {
  if (component.length <= 1) return component;
  let best = [component[0]];
  component.forEach((start) => {
    component.forEach((end) => {
      if (start === end) return;
      const path = pathBetweenAtoms(graph, start, end, component);
      if (!path.length) return;
      if (textbookPathScore(graph, path) > textbookPathScore(graph, best)) best = path;
    });
  });
  return best;
}

function pathBetweenAtoms(graph, startId, endId, component) {
  const allowed = new Set(component);
  const queue = [[startId]];
  const seen = new Set([startId]);
  while (queue.length) {
    const path = queue.shift();
    const current = path[path.length - 1];
    if (current === endId) return path;
    bondsForAtom(graph, current).forEach((bond) => {
      const other = otherAtom(graph, bond, current);
      if (!other || !allowed.has(other.id) || seen.has(other.id)) return;
      seen.add(other.id);
      queue.push([...path, other.id]);
    });
  }
  return [];
}

function textbookPathScore(graph, path) {
  return path.reduce((score, id, index) => {
    const atom = atomById(graph, id);
    const degree = bondsForAtom(graph, id).filter((bond) => isLayoutHeavyAtom(otherAtom(graph, bond, id))).length;
    const carbonBonus = atom.element === "C" ? 8 : 0;
    const acetalHeteroPenalty = isAcetalSubstituentHetero(graph, id) ? -120 : 0;
    const bridgeHeteroBonus = atom.element !== "C" && degree >= 2 && !acetalHeteroPenalty ? 5 : 0;
    const terminalHeteroPenalty = atom.element !== "C" && degree <= 1 && (index === 0 || index === path.length - 1) ? -18 : 0;
    return score + 20 + carbonBonus + bridgeHeteroBonus + terminalHeteroPenalty + acetalHeteroPenalty;
  }, path.length * 20);
}

function isAcetalSubstituentHetero(graph, atomId) {
  const atom = atomById(graph, atomId);
  if (!["O", "S"].includes(atom?.element)) return false;
  return bondsForAtom(graph, atomId).some((bond) => {
    const carbon = otherAtom(graph, bond, atomId);
    if (carbon?.element !== "C" || bond.order !== "single" || carbonylOxygen(graph, carbon.id)) return false;
    const heteroNeighbors = bondsForAtom(graph, carbon.id)
      .filter((candidate) => candidate.order === "single")
      .map((candidate) => otherAtom(graph, candidate, carbon.id))
      .filter((neighbor) => ["O", "S"].includes(neighbor?.element));
    return heteroNeighbors.length >= 2;
  });
}

function layoutBranchesFromAtom(graph, atomId, placed) {
  const atom = atomById(graph, atomId);
  bondsForAtom(graph, atomId)
    .map((bond) => ({ bond, atom: otherAtom(graph, bond, atomId) }))
    .filter((item) => item.atom && !placed.has(item.atom.id) && !["Na", "Li", "K", "Mg", "Cu"].includes(item.atom.element))
    .sort((a, b) => branchPriority(b) - branchPriority(a))
    .forEach((item) => {
      const angle = bestBranchAngle(graph, atom, item.atom, item.bond, placed);
      placeBranch(graph, atom, item.atom, angle, placed);
    });
}

function branchPriority(item) {
  if (item.bond.order === "double") return 4;
  if (item.atom.element !== "C") return 3;
  return 1;
}

function bestBranchAngle(graph, anchor, branchAtom, bond, placed) {
  const placedHeavyNeighbors = bondsForAtom(graph, anchor.id)
    .map((candidate) => otherAtom(graph, candidate, anchor.id))
    .filter((atom) => atom && placed.has(atom.id) && isLayoutHeavyAtom(atom));
  if (anchor.element === "S" && bondsForAtom(graph, anchor.id).length >= 4) {
    return bestSulfonylBranchAngle(graph, anchor, branchAtom, bond, placedHeavyNeighbors);
  }
  if (branchAtom.element !== "C" && placedHeavyNeighbors.length >= 2) {
    const vectors = placedHeavyNeighbors.slice(0, 2).map((atom) => {
      const dx = atom.x - anchor.x;
      const dy = atom.y - anchor.y;
      const length = Math.hypot(dx, dy) || 1;
      return { x: dx / length, y: dy / length };
    });
    const sx = vectors[0].x + vectors[1].x;
    const sy = vectors[0].y + vectors[1].y;
    if (Math.hypot(sx, sy) > 0.2) return Math.atan2(-sy, -sx);
  }
  const neighborAngles = bondsForAtom(graph, anchor.id)
    .map((candidate) => otherAtom(graph, candidate, anchor.id))
    .filter((atom) => atom && placed.has(atom.id))
    .map((atom) => Math.atan2(atom.y - anchor.y, atom.x - anchor.x));
  const base = neighborAngles.length
    ? neighborAngles.flatMap((angle) => [angle + (120 * Math.PI / 180), angle - (120 * Math.PI / 180)])
    : [-60, 60, -120, 120].map((angle) => angle * Math.PI / 180);
  const candidates = [...base, -90, 90, 150, -150, 30, -30].map((angle) => typeof angle === "number" ? angle : angle);
  const seen = new Set();
  return candidates
    .filter((angle) => {
      const key = Math.round(angle * 100);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map((angle) => {
      const length = branchAtom.element === "H" ? 44 : 58;
      const x = anchor.x + Math.cos(angle) * length;
      const y = anchor.y + Math.sin(angle) * length;
      const distances = graph.atoms
        .filter((atom) => atom.id !== branchAtom.id && atom.id !== anchor.id)
        .map((atom) => Math.hypot(x - atom.x, y - atom.y));
      const minDistance = minOrDefault(distances, 999);
      const collisionPenalty = minDistance < 36 ? 600 : minDistance < 54 ? 220 : 0;
      const usedAnglePenalty = neighborAngles.some((neighborAngle) => angleDistance(angle, neighborAngle) < 0.55) ? 350 : 0;
      const carbonylBonus = bond.order === "double" && branchAtom.element === "O" && y < anchor.y ? 40 : 0;
      return { angle, score: minDistance * 2 + Math.abs(y - anchor.y) + carbonylBonus - collisionPenalty - usedAnglePenalty };
    })
    .sort((a, b) => b.score - a.score)[0].angle;
}

function bestSulfonylBranchAngle(graph, sulfur, branchAtom, bond, placedHeavyNeighbors) {
  const occupied = placedHeavyNeighbors.map((atom) => Math.atan2(atom.y - sulfur.y, atom.x - sulfur.x));
  const candidateDegrees = [-150, -105, -60, -15, 30, 75, 120, 165, -180, 0];
  const candidates = candidateDegrees.map((degrees) => degrees * Math.PI / 180);
  const scored = candidates.map((angle) => {
    const length = branchAtom.element === "C" ? 68 : 58;
    const x = sulfur.x + Math.cos(angle) * length;
    const y = sulfur.y + Math.sin(angle) * length;
    const minDistance = minOrDefault(graph.atoms
      .filter((atom) => atom.id !== branchAtom.id && atom.id !== sulfur.id)
      .map((atom) => Math.hypot(x - atom.x, y - atom.y)), 999);
    const nearestAngle = occupied.length ? Math.min(...occupied.map((used) => angleDistance(angle, used))) : Math.PI;
    const anglePenalty = nearestAngle < 1.15 ? 900 : nearestAngle < 1.45 ? 260 : 0;
    const oxygenVerticalBonus = bond.order === "double" && branchAtom.element === "O" ? Math.abs(Math.sin(angle)) * 90 : 0;
    const carbonOppositeBonus = branchAtom.element === "C" && occupied.length ? Math.max(...occupied.map((used) => angleDistance(angle, used))) * 25 : 0;
    return { angle, score: minDistance * 2 + oxygenVerticalBonus + carbonOppositeBonus - anglePenalty };
  }).sort((a, b) => b.score - a.score);
  return scored[0].angle;
}

function placeBranch(graph, anchor, branchAtom, angle, placed) {
  const length = anchor.element === "S" && branchAtom.element === "C" ? 68 : branchAtom.element === "H" ? 44 : 58;
  branchAtom.x = anchor.x + Math.cos(angle) * length;
  branchAtom.y = anchor.y + Math.sin(angle) * length;
  placed.add(branchAtom.id);
  layoutBranchesFromAtom(graph, branchAtom.id, placed);
}

function normalizeAcetalBranchPairs(graph) {
  graph.atoms
    .filter((atom) => atom.element === "C" && !carbonylOxygen(graph, atom.id))
    .forEach((carbon) => {
      const heteros = bondsForAtom(graph, carbon.id)
        .filter((bond) => bond.order === "single")
        .map((bond) => otherAtom(graph, bond, carbon.id))
        .filter((atom) => ["O", "S"].includes(atom?.element));
      if (heteros.length < 2) return;
      normalizePairedAcetalHeteroGeometry(graph, carbon, heteros[0], heteros[1]);
    });
}

function enforceCarbonylTrigonalGeometry(graph) {
  graph.bonds
    .filter((bond) => bond.order === "double" && bothElements(graph, bond, "C", "O"))
    .forEach((bond) => {
      const carbon = atomById(graph, bond.from)?.element === "C" ? atomById(graph, bond.from) : atomById(graph, bond.to);
      const oxygen = atomById(graph, bond.from)?.element === "O" ? atomById(graph, bond.from) : atomById(graph, bond.to);
      normalizeCarbonylGeometryFromVisibleNeighbors(graph, carbon, oxygen);
    });
}

function enforceBentOxygenGeometry(graph) {
  graph.atoms
    .filter((atom) => atom.element === "O")
    .forEach((oxygen) => {
      const bonds = bondsForAtom(graph, oxygen.id).filter((bond) => bond.order === "single");
      if (bonds.length !== 2) return;
      const neighbors = bonds.map((bond) => otherAtom(graph, bond, oxygen.id)).filter((atom) => atom && !["Na", "Li", "K", "Mg", "Cu"].includes(atom.element));
      if (neighbors.length !== 2) return;
      const firstAngle = Math.atan2(neighbors[0].y - oxygen.y, neighbors[0].x - oxygen.x);
      const secondAngle = Math.atan2(neighbors[1].y - oxygen.y, neighbors[1].x - oxygen.x);
      const currentAngle = angleDistance(firstAngle, secondAngle);
      if (currentAngle < 2.55) return;
      const movableIndex = movableOxygenNeighborIndex(graph, oxygen, neighbors);
      const fixed = neighbors[movableIndex === 0 ? 1 : 0];
      const movable = neighbors[movableIndex];
      const fixedAngle = Math.atan2(fixed.y - oxygen.y, fixed.x - oxygen.x);
      const candidateAngles = [fixedAngle + (112 * Math.PI / 180), fixedAngle - (112 * Math.PI / 180)];
      const subtree = collectCovalentSubtree(graph, movable.id, oxygen.id);
      const best = candidateAngles
        .map((angle) => {
          const x = oxygen.x + Math.cos(angle) * 58;
          const y = oxygen.y + Math.sin(angle) * 58;
          const minDistance = minOrDefault(graph.atoms
            .filter((atom) => !subtree.has(atom.id) && atom.id !== oxygen.id)
            .map((atom) => Math.hypot(x - atom.x, y - atom.y)), 999);
          return { angle, score: minDistance };
        })
        .sort((a, b) => b.score - a.score)[0];
      rotateSubtreeToAngle(graph, oxygen, movable, subtree, best.angle);
    });
}

function enforceCarbonChainZigzags(graph) {
  const cyclicIds = new Set(covalentHeavyComponents(graph)
    .filter((component) => componentHasCycle(graph, component))
    .flat());
  graph.bonds
    .filter((bond) => bond.order === "single" && bothElements(graph, bond, "C", "C"))
    .forEach((bond) => {
      const a = atomById(graph, bond.from);
      const b = atomById(graph, bond.to);
      if (!a || !b || cyclicIds.has(a.id) || cyclicIds.has(b.id)) return;
      if (bondAdjacentToMultipleBond(graph, bond)) return;
      const angle = Math.atan2(b.y - a.y, b.x - a.x);
      const nearVertical = Math.abs(Math.cos(angle)) < 0.28;
      if (!nearVertical) return;
      const aSubtree = collectCovalentSubtree(graph, a.id, b.id);
      const bSubtree = collectCovalentSubtree(graph, b.id, a.id);
      if (aSubtree.size === bSubtree.size) return;
      const anchor = aSubtree.size > bSubtree.size ? a : b;
      const movable = anchor.id === a.id ? b : a;
      const subtree = anchor.id === a.id ? bSubtree : aSubtree;
      rotateCarbonSubtreeToSkeletalAngle(graph, anchor, movable, subtree);
    });

  graph.atoms
    .filter((atom) => atom.element === "C" && !cyclicIds.has(atom.id))
    .forEach((carbon) => {
      const carbonNeighbors = bondsForAtom(graph, carbon.id)
        .filter((bond) => bond.order === "single" && !bondAdjacentToMultipleBond(graph, bond))
        .map((bond) => ({ bond, atom: otherAtom(graph, bond, carbon.id) }))
        .filter((item) => item.atom?.element === "C" && !cyclicIds.has(item.atom.id));
      if (carbonNeighbors.length < 2) return;
      for (let firstIndex = 0; firstIndex < carbonNeighbors.length - 1; firstIndex += 1) {
        for (let secondIndex = firstIndex + 1; secondIndex < carbonNeighbors.length; secondIndex += 1) {
          const first = carbonNeighbors[firstIndex].atom;
          const second = carbonNeighbors[secondIndex].atom;
          const firstAngle = Math.atan2(first.y - carbon.y, first.x - carbon.x);
          const secondAngle = Math.atan2(second.y - carbon.y, second.x - carbon.x);
          if (angleDistance(firstAngle, secondAngle) < 2.75) continue;
          const subtrees = [first, second].map((neighbor) => collectCovalentSubtree(graph, neighbor.id, carbon.id));
          const moveIndex = subtrees[0].size <= subtrees[1].size ? 0 : 1;
          rotateCarbonSubtreeToSkeletalAngle(graph, carbon, moveIndex === 0 ? first : second, subtrees[moveIndex]);
          return;
        }
      }
    });
}

function enforceHeteroAttachedChainZigzags(graph) {
  const cyclicIds = new Set(covalentHeavyComponents(graph)
    .filter((component) => componentHasCycle(graph, component))
    .flat());
  graph.atoms
    .filter((atom) => ["O", "S", "N"].includes(atom.element))
    .forEach((hetero) => {
      bondsForAtom(graph, hetero.id)
        .filter((bond) => bond.order === "single")
        .map((bond) => otherAtom(graph, bond, hetero.id))
        .filter((atom) => atom?.element === "C" && !cyclicIds.has(atom.id))
        .forEach((rootCarbon) => {
          const carbonNeighbors = bondsForAtom(graph, rootCarbon.id)
            .filter((bond) => bond.order === "single")
            .map((bond) => otherAtom(graph, bond, rootCarbon.id))
            .filter((atom) => atom?.element === "C" && !cyclicIds.has(atom.id));
          if (carbonNeighbors.length !== 1) return;
          carbonNeighbors.forEach((nextCarbon) => {
            const heteroAngle = Math.atan2(hetero.y - rootCarbon.y, hetero.x - rootCarbon.x);
            const chainAngle = Math.atan2(nextCarbon.y - rootCarbon.y, nextCarbon.x - rootCarbon.x);
            const currentAngle = angleDistance(heteroAngle, chainAngle);
            const currentLength = Math.hypot(nextCarbon.x - rootCarbon.x, nextCarbon.y - rootCarbon.y);
            if (currentAngle > 1.65 && currentAngle < 2.45 && currentLength <= 68) return;
            const subtree = collectCovalentSubtree(graph, nextCarbon.id, rootCarbon.id);
            const candidates = [heteroAngle + (120 * Math.PI / 180), heteroAngle - (120 * Math.PI / 180)];
            const best = candidates
              .map((angle) => {
                const x = rootCarbon.x + Math.cos(angle) * 58;
                const y = rootCarbon.y + Math.sin(angle) * 58;
                const minDistance = minOrDefault(graph.atoms
                  .filter((atom) => !subtree.has(atom.id) && atom.id !== rootCarbon.id)
                  .map((atom) => Math.hypot(x - atom.x, y - atom.y)), 999);
                const verticalPenalty = Math.abs(Math.cos(angle)) < 0.18 ? 80 : 0;
                return { angle, score: minDistance - verticalPenalty };
              })
              .sort((a, b) => b.score - a.score)[0];
            if (best) moveSubtreeAtomToAngle(graph, nextCarbon, rootCarbon, best.angle, 58);
          });
        });
    });
}

function enforceTerminalHeteroAngles(graph) {
  const cyclicIds = new Set(covalentHeavyComponents(graph)
    .filter((component) => componentHasCycle(graph, component))
    .flat());
  graph.atoms
    .filter((atom) => ["O", "S", "N"].includes(atom.element))
    .forEach((hetero) => {
      const heteroBonds = bondsForAtom(graph, hetero.id).filter((bond) => bond.order === "single");
      if (heteroBonds.length !== 1) return;
      const rootCarbon = otherAtom(graph, heteroBonds[0], hetero.id);
      if (!rootCarbon || rootCarbon.element !== "C" || cyclicIds.has(rootCarbon.id) || carbonylOxygen(graph, rootCarbon.id)) return;
      const carbonNeighbors = bondsForAtom(graph, rootCarbon.id)
        .filter((bond) => bond.order === "single")
        .map((bond) => otherAtom(graph, bond, rootCarbon.id))
        .filter((atom) => atom?.element === "C" && !cyclicIds.has(atom.id));
      if (carbonNeighbors.length !== 1) return;
      const carbonAngle = Math.atan2(carbonNeighbors[0].y - rootCarbon.y, carbonNeighbors[0].x - rootCarbon.x);
      const heteroAngle = Math.atan2(hetero.y - rootCarbon.y, hetero.x - rootCarbon.x);
      const currentAngle = angleDistance(carbonAngle, heteroAngle);
      const currentLength = Math.hypot(hetero.x - rootCarbon.x, hetero.y - rootCarbon.y);
      if (currentAngle > 1.65 && currentAngle < 2.45 && currentLength <= 68) return;
      const candidates = [carbonAngle + (120 * Math.PI / 180), carbonAngle - (120 * Math.PI / 180)];
      const best = candidates
        .map((angle) => {
          const x = rootCarbon.x + Math.cos(angle) * 58;
          const y = rootCarbon.y + Math.sin(angle) * 58;
          const minDistance = minOrDefault(graph.atoms
            .filter((atom) => atom.id !== hetero.id && atom.id !== rootCarbon.id)
            .map((atom) => Math.hypot(x - atom.x, y - atom.y)), 999);
          return { angle, score: minDistance };
        })
        .sort((a, b) => b.score - a.score)[0];
      if (best) moveSubtreeAtomToAngle(graph, hetero, rootCarbon, best.angle, 58);
    });
}

function normalizeOpenAcetalSideChains(graph) {
  const ringIds = new Set(findAcetalRings(graph, ACETAL_RING_SIZES).flat());
  graph.atoms
    .filter((atom) => atom.element === "C" && !carbonylOxygen(graph, atom.id))
    .forEach((center) => {
      if (ringIds.has(center.id)) return;
      const heteros = bondsForAtom(graph, center.id)
        .filter((bond) => bond.order === "single")
        .map((bond) => otherAtom(graph, bond, center.id))
        .filter((atom) => ["O", "S"].includes(atom?.element));
      if (heteros.length < 2) return;
      heteros.forEach((hetero) => {
        if (ringIds.has(hetero.id)) return;
        const root = bondsForAtom(graph, hetero.id)
          .map((bond) => otherAtom(graph, bond, hetero.id))
          .find((atom) => atom?.element === "C" && atom.id !== center.id);
        if (!root) return;
        if (ringIds.has(root.id)) return;
        const next = bondsForAtom(graph, root.id)
          .map((bond) => otherAtom(graph, bond, root.id))
          .find((atom) => atom?.element === "C" && atom.id !== hetero.id);
        if (!next) return;
        if (ringIds.has(next.id)) return;
        const heteroAngle = Math.atan2(hetero.y - root.y, hetero.x - root.x);
        const candidates = [heteroAngle + (120 * Math.PI / 180), heteroAngle - (120 * Math.PI / 180)];
        const nextSubtree = collectCovalentSubtree(graph, next.id, root.id);
        const bestNext = candidates
          .map((angle) => {
            const x = root.x + Math.cos(angle) * 58;
            const y = root.y + Math.sin(angle) * 58;
            const minDistance = minOrDefault(graph.atoms
              .filter((atom) => !nextSubtree.has(atom.id) && atom.id !== root.id)
              .map((atom) => Math.hypot(x - atom.x, y - atom.y)), 999);
            return { angle, score: minDistance };
          })
          .sort((a, b) => b.score - a.score)[0];
        if (bestNext) moveSubtreeAtomToAngle(graph, next, root, bestNext.angle, 58);
        const terminalHeteros = bondsForAtom(graph, next.id)
          .map((bond) => otherAtom(graph, bond, next.id))
          .filter((atom) => ["O", "S", "N"].includes(atom?.element));
        terminalHeteros.forEach((terminal) => {
          const chainAngle = Math.atan2(root.y - next.y, root.x - next.x);
          const terminalCandidates = [chainAngle + (120 * Math.PI / 180), chainAngle - (120 * Math.PI / 180)];
          const bestTerminal = terminalCandidates
            .map((angle) => {
              const x = next.x + Math.cos(angle) * 58;
              const y = next.y + Math.sin(angle) * 58;
              const minDistance = minOrDefault(graph.atoms
                .filter((atom) => atom.id !== terminal.id && atom.id !== next.id)
                .map((atom) => Math.hypot(x - atom.x, y - atom.y)), 999);
              return { angle, score: minDistance };
            })
            .sort((a, b) => b.score - a.score)[0];
          if (bestTerminal) moveSubtreeAtomToAngle(graph, terminal, next, bestTerminal.angle, 58);
        });
      });
    });
}

function bondAdjacentToMultipleBond(graph, bond) {
  return [bond.from, bond.to].some((atomId) => bondsForAtom(graph, atomId).some((candidate) => candidate.id !== bond.id && ["double", "triple"].includes(candidate.order) && bothElements(graph, candidate, "C", "C")));
}

function rotateCarbonSubtreeToSkeletalAngle(graph, anchor, movable, subtree) {
  const currentLength = Math.hypot(movable.x - anchor.x, movable.y - anchor.y) || 58;
  const occupiedAngles = bondsForAtom(graph, anchor.id)
    .map((bond) => otherAtom(graph, bond, anchor.id))
    .filter((atom) => atom && atom.id !== movable.id)
    .map((atom) => Math.atan2(atom.y - anchor.y, atom.x - anchor.x));
  const baseCandidates = occupiedAngles.length
    ? occupiedAngles.flatMap((angle) => [angle + (120 * Math.PI / 180), angle - (120 * Math.PI / 180)])
    : [-60, 60, -120, 120].map((degrees) => degrees * Math.PI / 180);
  const fallbackCandidates = [-60, 60, -120, 120].map((degrees) => degrees * Math.PI / 180);
  const candidates = [...baseCandidates, ...fallbackCandidates];
  const best = candidates
    .map((angle) => {
      const x = anchor.x + Math.cos(angle) * currentLength;
      const y = anchor.y + Math.sin(angle) * currentLength;
      const minDistance = minOrDefault(graph.atoms
        .filter((atom) => !subtree.has(atom.id) && atom.id !== anchor.id)
        .map((atom) => Math.hypot(x - atom.x, y - atom.y)), 999);
      const anglePenalty = occupiedAngles.some((used) => angleDistance(angle, used) < 0.75) ? 600 : 0;
      const verticalPenalty = Math.abs(Math.cos(angle)) < 0.28 ? 400 : 0;
      return { angle, score: minDistance - anglePenalty - verticalPenalty };
    })
    .sort((a, b) => b.score - a.score)[0];
  rotateSubtreeToAngle(graph, anchor, movable, subtree, best.angle);
}

function movableOxygenNeighborIndex(graph, oxygen, neighbors) {
  const sizes = neighbors.map((neighbor) => collectCovalentSubtree(graph, neighbor.id, oxygen.id).size);
  if (sizes[0] !== sizes[1]) return sizes[0] < sizes[1] ? 0 : 1;
  const carbonCounts = neighbors.map((neighbor) => collectCovalentSubtree(graph, neighbor.id, oxygen.id, true));
  if (carbonCounts[0] !== carbonCounts[1]) return carbonCounts[0] < carbonCounts[1] ? 0 : 1;
  return 1;
}

function collectCovalentSubtree(graph, rootId, blockedId, countCarbonsOnly = false) {
  const seen = new Set([blockedId]);
  const stack = [rootId];
  const ids = new Set();
  let carbonCount = 0;
  while (stack.length) {
    const id = stack.pop();
    if (seen.has(id)) continue;
    seen.add(id);
    const atom = atomById(graph, id);
    if (!atom || ["Na", "Li", "K", "Mg", "Cu"].includes(atom.element)) continue;
    ids.add(id);
    if (atom.element === "C") carbonCount += 1;
    bondsForAtom(graph, id).forEach((bond) => {
      const other = otherAtom(graph, bond, id);
      if (other && !seen.has(other.id) && !["Na", "Li", "K", "Mg", "Cu"].includes(other.element)) stack.push(other.id);
    });
  }
  return countCarbonsOnly ? carbonCount : ids;
}

function rotateSubtreeToAngle(graph, pivot, movable, subtree, targetAngle) {
  const currentAngle = Math.atan2(movable.y - pivot.y, movable.x - pivot.x);
  const rotation = targetAngle - currentAngle;
  subtree.forEach((id) => {
    const atom = atomById(graph, id);
    const rotated = rotatePoint(atom.x, atom.y, pivot.x, pivot.y, rotation);
    atom.x = rotated.x;
    atom.y = rotated.y;
  });
}

function placeCounterions(graph) {
  graph.atoms
    .filter((atom) => ["Na", "Li", "K", "Mg", "Cu"].includes(atom.element) && atom.charge > 0)
    .forEach((ion) => {
      const charged = graph.atoms.find((atom) => atom.charge < 0 && !["Na", "Li", "K", "Mg", "Cu"].includes(atom.element));
      if (!charged) return;
      const offsets = [[36, -28], [36, 28], [-36, -28], [-36, 28], [0, -46], [0, 46], [54, 0], [-54, 0]];
      const best = offsets
        .map(([dx, dy]) => {
          const x = charged.x + dx;
          const y = charged.y + dy;
          const minDistance = minOrDefault(graph.atoms.filter((atom) => atom.id !== ion.id && atom.id !== charged.id).map((atom) => Math.hypot(x - atom.x, y - atom.y)), 999);
          return { x, y, score: minDistance - Math.hypot(dx, dy) * 0.08 };
        })
        .sort((a, b) => b.score - a.score)[0];
      ion.x = best.x;
      ion.y = best.y;
    });
}

function relaxCloseLabels(graph) {
  for (let pass = 0; pass < 3; pass += 1) {
    graph.atoms.forEach((atom) => {
      const crowded = graph.atoms.find((other) => other.id !== atom.id && Math.hypot(atom.x - other.x, atom.y - other.y) < 24);
      if (!crowded) return;
      const dx = atom.x - crowded.x || 1;
      const dy = atom.y - crowded.y || 1;
      const length = Math.hypot(dx, dy) || 1;
      atom.x += (dx / length) * 8;
      atom.y += (dy / length) * 8;
    });
  }
}

function graphChargeSvg(x, y, charge) {
  const sign = charge > 0 ? "+" : "-";
  return `<circle cx="${x}" cy="${y}" r="8" fill="none" stroke="currentColor" stroke-width="1.7"/><text x="${x}" y="${y + 4}" font-size="13" font-weight="900" text-anchor="middle" fill="currentColor">${sign}</text>`;
}

function implicitHydrogenSvg(graph, atom, x, y) {
  if (atom.element === "N" && !atom.charge) {
    const hydrogens = Math.max(0, VALENCE.N - explicitBondCount(graph, atom.id));
    if (!hydrogens) return "";
    const neighbor = bondsForAtom(graph, atom.id).map((bond) => otherAtom(graph, bond, atom.id)).find(Boolean);
    const hOnLeft = neighbor && neighbor.x > atom.x;
    const hx = hOnLeft ? x - 10 : x + 8;
    const anchor = hOnLeft ? "end" : "start";
    const text = hydrogens === 2 ? `H<tspan baseline-shift="sub" font-size="11">2</tspan>` : "H";
    return `<text x="${hx}" y="${y + 6}" text-anchor="${anchor}" font-size="18" font-weight="800" fill="var(--atom-nitrogen)">${text}</text>`;
  }
  if (atom.element === "S" && !atom.charge && implicitHydrogenCount(graph, atom.id) > 0) {
    const neighbor = bondsForAtom(graph, atom.id).map((bond) => otherAtom(graph, bond, atom.id)).find(Boolean);
    const hOnLeft = neighbor && neighbor.x > atom.x;
    const hx = hOnLeft ? x - 10 : x + 8;
    const anchor = hOnLeft ? "end" : "start";
    return `<text x="${hx}" y="${y + 6}" text-anchor="${anchor}" font-size="18" font-weight="800" fill="var(--atom-sulfur)">H</text>`;
  }
  if (atom.element !== "O" || atom.charge) return "";
  const bonds = bondsForAtom(graph, atom.id);
  if (bonds.length === 0) {
    return `<text x="${x - 22}" y="${y + 6}" text-anchor="end" font-size="18" font-weight="800" fill="var(--atom-oxygen)">H</text><text x="${x + 10}" y="${y + 6}" font-size="18" font-weight="800" fill="var(--atom-oxygen)">H</text>`;
  }
  if (bonds.length !== 1) return "";
  const bond = bonds[0];
  if (bond?.order !== "single") return "";
  const neighbor = otherAtom(graph, bond, atom.id);
  const hOnLeft = neighbor && neighbor.x > atom.x;
  const hx = hOnLeft ? x - 10 : x + 8;
  const anchor = hOnLeft ? "end" : "start";
  return `<text x="${hx}" y="${y + 6}" text-anchor="${anchor}" font-size="18" font-weight="800" fill="var(--atom-oxygen)">H</text>`;
}

function bondLines(x1, y1, x2, y2, order, trimStart = 0, trimEnd = 0, stereo = "") {
  const dxFull = x2 - x1;
  const dyFull = y2 - y1;
  const fullLength = Math.hypot(dxFull, dyFull) || 1;
  x1 += (dxFull / fullLength) * trimStart;
  y1 += (dyFull / fullLength) * trimStart;
  x2 -= (dxFull / fullLength) * trimEnd;
  y2 -= (dyFull / fullLength) * trimEnd;

  if (stereo === "wedge" || stereo === "dash") return stereoBond(x1, y1, x2, y2, stereo);

  if (order === "double" || order === "triple") {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const length = Math.hypot(dx, dy) || 1;
    const ox = (-dy / length) * 5;
    const oy = (dx / length) * 5;
    const double = `<line x1="${x1 + ox}" y1="${y1 + oy}" x2="${x2 + ox}" y2="${y2 + oy}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><line x1="${x1 - ox}" y1="${y1 - oy}" x2="${x2 - ox}" y2="${y2 - oy}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`;
    if (order === "double") {
      return double;
    }
    return `${double}<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`;
  }
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`;
}

function stereoBond(x1, y1, x2, y2, stereo) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.hypot(dx, dy) || 1;
  const ox = (-dy / length) * 8;
  const oy = (dx / length) * 8;
  if (stereo === "wedge") {
    return `<polygon points="${x1},${y1} ${x2 + ox},${y2 + oy} ${x2 - ox},${y2 - oy}" fill="currentColor"/>`;
  }
  const pieces = [];
  for (let index = 0; index < 6; index += 1) {
    const t = (index + 1) / 7;
    const cxLine = x1 + dx * t;
    const cyLine = y1 + dy * t;
    const width = 2 + 8 * t;
    const sx = (-dy / length) * width;
    const sy = (dx / length) * width;
    pieces.push(`<line x1="${cxLine + sx}" y1="${cyLine + sy}" x2="${cxLine - sx}" y2="${cyLine - sy}" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`);
  }
  return pieces.join("");
}

function atomTrimRadius(atom, graph, options) {
  const labelVisible = atom.label || atom.element !== "C" || graph.atoms.length === 1;
  if (labelVisible) return atom.element === "N" ? 17 : atom.element.length > 1 ? 18 : 13;
  if (options.interactive && atom.id === graph.selectedAtomId) return 0;
  return 0;
}

function atomColor(element) {
  if (element === "O") return "var(--atom-oxygen)";
  if (["F", "Cl", "Br", "I"].includes(element)) return "var(--atom-halogen)";
  if (element === "N") return "var(--atom-nitrogen)";
  if (["S"].includes(element)) return "var(--atom-sulfur)";
  if (["Na", "Li", "K", "Mg", "Cu"].includes(element)) return "var(--atom-metal)";
  if (["B", "Al"].includes(element)) return "var(--atom-boron)";
  if (element === "Cr") return "var(--atom-chromium)";
  if (element === "Pd") return "var(--atom-palladium)";
  return "currentColor";
}

function moleculeSvg(kind, graph) {
  if (kind === "custom") return graphSvg(graph);
  const stroke = `stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"`;
  const thin = `stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;
  const hetero = `fill="var(--atom-oxygen)" font-size="16" font-weight="800"`;
  const heteroAtom = `fill="var(--atom-oxygen)" font-size="16" font-weight="800" text-anchor="middle"`;
  const halogen = `fill="var(--atom-halogen)" font-size="16" font-weight="800"`;
  const svgs = {
    alkene: `<svg class="molecule-svg" viewBox="0 0 112 92" aria-hidden="true">
      <polyline points="56,10 88,28 88,64 56,82 24,64 24,28" fill="none" ${stroke}/>
      <line x1="24" y1="28" x2="56" y2="10" ${thin}/>
      <line x1="29" y1="36" x2="56" y2="21" ${thin}/>
    </svg>`,
    methylAlkene: `<svg class="molecule-svg" viewBox="0 0 126 94" aria-hidden="true">
      <polyline points="50,12 82,30 82,66 50,84 18,66 18,30" fill="none" ${stroke}/>
      <line x1="18" y1="30" x2="50" y2="12" ${thin}/>
      <line x1="24" y1="38" x2="50" y2="24" ${thin}/>
      <line x1="82" y1="30" x2="109" y2="15" ${stroke}/>
    </svg>`,
    alcohol: `<svg class="molecule-svg" viewBox="0 0 126 86" aria-hidden="true">
      <polyline points="14,56 42,36 70,56 98,36" fill="none" ${stroke}/>
      <line x1="42" y1="36" x2="42" y2="24" ${stroke}/>
      <text x="42" y="19" ${heteroAtom}>O</text>
      <text x="49" y="19" ${hetero}>H</text>
    </svg>`,
    butylBromide: `<svg class="molecule-svg" viewBox="0 0 132 86" aria-hidden="true">
      <polyline points="14,56 42,36 70,56 98,36" fill="none" ${stroke}/>
      <line x1="98" y1="36" x2="105" y2="31" ${stroke}/>
      <text x="110" y="29" ${halogen}>Br</text>
    </svg>`,
    bromide: `<svg class="molecule-svg" viewBox="0 0 140 100" aria-hidden="true">
      <polygon points="52,10 84,28 84,64 52,82 20,64 20,28" fill="none" ${stroke}/>
      <line x1="84" y1="28" x2="109" y2="14" ${stroke}/>
      <text x="115" y="14" ${halogen}>Br</text>
    </svg>`,
    ketone: `<svg class="molecule-svg" viewBox="0 0 126 86" aria-hidden="true">
      <polyline points="14,56 42,36 70,56 98,36" fill="none" ${stroke}/>
      <line x1="39" y1="34" x2="39" y2="23" ${thin}/>
      <line x1="45" y1="34" x2="45" y2="23" ${thin}/>
      <text x="42" y="18" ${heteroAtom}>O</text>
    </svg>`,
    carboxylicAcid: `<svg class="molecule-svg" viewBox="0 0 132 88" aria-hidden="true">
      <line x1="18" y1="54" x2="54" y2="38" ${stroke}/>
      <line x1="51" y1="36" x2="51" y2="24" ${thin}/>
      <line x1="57" y1="36" x2="57" y2="24" ${thin}/>
      <text x="54" y="19" ${heteroAtom}>O</text>
      <line x1="54" y1="38" x2="76" y2="51" ${stroke}/>
      <text x="83" y="60" ${heteroAtom}>O</text>
      <text x="90" y="60" ${hetero}>H</text>
    </svg>`,
    cyclohexane: `<svg class="molecule-svg" viewBox="0 0 112 92" aria-hidden="true">
      <polygon points="56,10 88,28 88,64 56,82 24,64 24,28" fill="none" ${stroke}/>
    </svg>`
  };
  return svgs[kind] || svgs.alkene;
}

function reagentSvg(kind) {
  const examFormula = examFormulaText(kind);
  if (examFormula) return formulaSvg(examFormula);
  const stroke = `stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;
  const thin = `stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"`;
  const text = `font-size="16" font-weight="800" fill="currentColor"`;
  const small = `font-size="12" font-weight="800" fill="currentColor"`;
  const oxygen = `font-size="16" font-weight="800" fill="var(--atom-oxygen)" text-anchor="middle"`;
  const sulfur = `font-size="16" font-weight="800" fill="var(--atom-sulfur)" text-anchor="middle"`;
  const halogen = `font-size="16" font-weight="800" fill="var(--atom-halogen)" text-anchor="middle"`;
  const metal = `font-size="15" font-weight="800" fill="var(--atom-metal)"`;
  const charge = (x, y, sign) => `<circle cx="${x}" cy="${y}" r="8" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="${x}" y="${y + 4}" font-size="13" font-weight="900" text-anchor="middle" fill="currentColor">${sign}</text>`;
  const svgs = {
    hbr: simpleDiatomic("H", "Br"),
    hcl: simpleDiatomic("H", "Cl"),
    br2: formulaSvg("Br2"),
    meli: formulaSvg("CH3Li"),
    memgbr: `<svg class="molecule-svg formula-svg" viewBox="0 0 104 56" aria-hidden="true">
      <text x="8" y="34" font-size="18" font-weight="850" fill="currentColor">CH</text>
      <text x="36" y="39" font-size="11" font-weight="800" fill="currentColor">3</text>
      <text x="47" y="34" font-size="18" font-weight="850" fill="currentColor">Mg</text>
      <text x="82" y="34" font-size="18" font-weight="850" fill="var(--atom-halogen)">Br</text>
    </svg>`,
    me2culi: formulaSvg("(CH3)2CuLi"),
    h2: simpleDiatomic("H", "H"),
    h2o: `<svg class="molecule-svg reagent-svg" viewBox="0 0 96 64" aria-hidden="true">
      <text x="48" y="28" ${oxygen}>O</text>
      <line x1="40" y1="35" x2="27" y2="48" ${stroke}/>
      <line x1="56" y1="35" x2="69" y2="48" ${stroke}/>
      <text x="11" y="58" ${text}>H</text>
      <text x="73" y="58" ${text}>H</text>
    </svg>`,
    h3o: `<svg class="molecule-svg reagent-svg" viewBox="0 0 108 84" aria-hidden="true">
      <text x="54" y="42" ${oxygen}>O</text>${charge(68, 22, "+")}
      <line x1="45" y1="45" x2="29" y2="58" ${stroke}/>
      <line x1="63" y1="45" x2="79" y2="58" ${stroke}/>
      <line x1="54" y1="31" x2="54" y2="15" ${stroke}/>
      <text x="15" y="72" ${text}>H</text>
      <text x="84" y="72" ${text}>H</text>
      <text x="49" y="13" ${text}>H</text>
    </svg>`,
    mcpba: `<svg class="molecule-svg reagent-svg wide-reagent" viewBox="0 -10 220 128" aria-hidden="true">
      <polygon points="58,22 91,41 91,79 58,98 25,79 25,41" fill="none" ${stroke}/>
      <line x1="36" y1="47" x2="56" y2="35" ${thin}/>
      <line x1="81" y1="47" x2="81" y2="73" ${thin}/>
      <line x1="56" y1="86" x2="35" y2="74" ${thin}/>
      <line x1="91" y1="41" x2="122" y2="23" ${stroke}/>
      <line x1="119" y1="20" x2="119" y2="0" ${thin}/>
      <line x1="126" y1="24" x2="126" y2="0" ${thin}/>
      <text x="123" y="0" ${oxygen}>O</text>
      <line x1="122" y1="23" x2="151" y2="40" ${stroke}/>
      <text x="158" y="49" ${oxygen}>O</text>
      <line x1="164" y1="39" x2="184" y2="27" ${stroke}/>
      <text x="193" y="31" ${oxygen}>O</text>
      <line x1="201" y1="35" x2="211" y2="42" ${stroke}/>
      <text x="213" y="49" ${text}>H</text>
      <line x1="25" y1="41" x2="8" y2="31" ${stroke}/>
      <text x="0" y="34" ${halogen}>Cl</text>
    </svg>`,
    jones: `<svg class="molecule-svg reagent-svg" viewBox="0 0 112 88" aria-hidden="true">
      <text x="66" y="46" font-size="16" font-weight="800" fill="var(--atom-chromium)" text-anchor="middle">Cr</text>
      <line x1="62" y1="32" x2="62" y2="17" ${thin}/><line x1="70" y1="32" x2="70" y2="17" ${thin}/><text x="66" y="14" ${oxygen}>O</text>
      <line x1="59" y1="50" x2="45" y2="64" ${thin}/><line x1="65" y1="54" x2="51" y2="68" ${thin}/><text x="41" y="80" ${oxygen}>O</text>
      <line x1="73" y1="50" x2="88" y2="64" ${thin}/><line x1="79" y1="46" x2="94" y2="60" ${thin}/><text x="99" y="76" ${oxygen}>O</text>
    </svg>`,
    mesylate: `<svg class="molecule-svg reagent-svg wide-reagent" viewBox="0 0 150 84" aria-hidden="true">
      <line x1="18" y1="52" x2="45" y2="36" ${stroke}/><text x="2" y="62" ${small}>CH3</text><text x="58" y="43" ${sulfur}>S</text>
      <line x1="56" y1="30" x2="56" y2="16" ${thin}/><line x1="64" y1="30" x2="64" y2="16" ${thin}/><text x="60" y="13" ${oxygen}>O</text>
      <line x1="56" y1="48" x2="56" y2="63" ${thin}/><line x1="64" y1="48" x2="64" y2="63" ${thin}/><text x="60" y="79" ${oxygen}>O</text>
      <line x1="70" y1="39" x2="96" y2="39" ${stroke}/><text x="109" y="45" ${halogen}>Cl</text>
    </svg>`,
    tosylate: `<svg class="molecule-svg reagent-svg wide-reagent" viewBox="-14 0 180 90" aria-hidden="true">
      <polygon points="31,21 58,36 58,66 31,81 4,66 4,36" fill="none" ${stroke}/>
      <line x1="12" y1="40" x2="30" y2="30" ${thin}/><line x1="51" y1="41" x2="51" y2="62" ${thin}/><line x1="28" y1="73" x2="12" y2="64" ${thin}/>
      <line x1="4" y1="66" x2="-10" y2="78" ${stroke}/>
      <line x1="58" y1="36" x2="82" y2="36" ${stroke}/><text x="94" y="42" ${sulfur}>S</text>
      <line x1="92" y1="29" x2="92" y2="15" ${thin}/><line x1="100" y1="29" x2="100" y2="15" ${thin}/><text x="96" y="13" ${oxygen}>O</text>
      <line x1="92" y1="47" x2="92" y2="62" ${thin}/><line x1="100" y1="47" x2="100" y2="62" ${thin}/><text x="96" y="78" ${oxygen}>O</text>
      <line x1="106" y1="38" x2="132" y2="38" ${stroke}/><text x="145" y="44" ${halogen}>Cl</text>
    </svg>`,
    aceticAnhydride: `<svg class="molecule-svg reagent-svg wide-reagent" viewBox="0 0 180 86" aria-hidden="true">
      <line x1="15" y1="55" x2="48" y2="36" ${stroke}/>
      <line x1="45" y1="33" x2="45" y2="14" ${thin}/><line x1="52" y1="37" x2="52" y2="14" ${thin}/>
      <text x="49" y="12" ${oxygen}>O</text>
      <line x1="48" y1="36" x2="84" y2="56" ${stroke}/>
      <text x="91" y="65" ${oxygen}>O</text>
      <line x1="99" y1="56" x2="132" y2="36" ${stroke}/>
      <line x1="129" y1="33" x2="129" y2="14" ${thin}/><line x1="136" y1="37" x2="136" y2="14" ${thin}/>
      <text x="133" y="12" ${oxygen}>O</text>
      <line x1="132" y1="36" x2="165" y2="55" ${stroke}/>
    </svg>`,
    meoh: `<svg class="molecule-svg reagent-svg" viewBox="0 0 112 64" aria-hidden="true">
      <line x1="20" y1="43" x2="48" y2="29" ${stroke}/>
      <text x="58" y="35" ${oxygen}>O</text>
      <line x1="66" y1="29" x2="79" y2="29" ${stroke}/>
      <text x="84" y="35" ${text}>H</text>
    </svg>`,
    etoh: `<svg class="molecule-svg reagent-svg wide-reagent" viewBox="0 0 134 68" aria-hidden="true">
      <line x1="18" y1="47" x2="46" y2="31" ${stroke}/>
      <line x1="46" y1="31" x2="73" y2="47" ${stroke}/>
      <text x="85" y="53" ${oxygen}>O</text>
      <line x1="93" y1="47" x2="106" y2="47" ${stroke}/>
      <text x="111" y="53" ${text}>H</text>
    </svg>`,
    nh3: `<svg class="molecule-svg reagent-svg" viewBox="0 0 104 72" aria-hidden="true">
      <text x="52" y="38" font-size="17" font-weight="800" fill="var(--atom-nitrogen)" text-anchor="middle">N</text>
      <line x1="52" y1="25" x2="52" y2="12" ${stroke}/><text x="47" y="11" ${text}>H</text>
      <line x1="43" y1="39" x2="28" y2="51" ${stroke}/><text x="14" y="62" ${text}>H</text>
      <line x1="61" y1="39" x2="76" y2="51" ${stroke}/><text x="80" y="62" ${text}>H</text>
    </svg>`,
    meNH2: `<svg class="molecule-svg reagent-svg wide-reagent" viewBox="0 0 126 72" aria-hidden="true">
      <line x1="20" y1="47" x2="48" y2="31" ${stroke}/>
      <text x="60" y="37" font-size="17" font-weight="800" fill="var(--atom-nitrogen)" text-anchor="middle">N</text>
      <line x1="60" y1="24" x2="60" y2="12" ${stroke}/><text x="55" y="11" ${text}>H</text>
      <line x1="69" y1="38" x2="84" y2="50" ${stroke}/><text x="89" y="61" ${text}>H</text>
    </svg>`,
    h2so4: `<svg class="molecule-svg reagent-svg wide-reagent" viewBox="0 0 136 92" aria-hidden="true">
      <text x="68" y="51" ${sulfur}>S</text>
      <line x1="63" y1="38" x2="63" y2="22" ${thin}/><line x1="72" y1="38" x2="72" y2="22" ${thin}/>
      <text x="68" y="18" ${oxygen}>O</text>
      <line x1="63" y1="56" x2="63" y2="72" ${thin}/><line x1="72" y1="56" x2="72" y2="72" ${thin}/>
      <text x="68" y="88" ${oxygen}>O</text>
      <line x1="57" y1="48" x2="37" y2="38" ${stroke}/>
      <text x="31" y="40" ${oxygen}>O</text><text x="11" y="40" ${text}>H</text><line x1="18" y1="34" x2="24" y2="34" ${thin}/>
      <line x1="77" y1="48" x2="97" y2="38" ${stroke}/>
      <text x="103" y="40" ${oxygen}>O</text><text x="112" y="40" ${text}>H</text><line x1="108" y1="34" x2="113" y2="34" ${thin}/>
    </svg>`,
    socl2: `<svg class="molecule-svg reagent-svg wide-reagent" viewBox="0 0 128 82" aria-hidden="true">
      <text x="64" y="46" ${sulfur}>S</text>
      <line x1="60" y1="32" x2="60" y2="17" ${thin}/><line x1="68" y1="32" x2="68" y2="17" ${thin}/>
      <text x="64" y="14" ${oxygen}>O</text>
      <line x1="54" y1="42" x2="34" y2="55" ${stroke}/>
      <text x="22" y="66" ${halogen}>Cl</text>
      <line x1="74" y1="42" x2="94" y2="55" ${stroke}/>
      <text x="106" y="66" ${halogen}>Cl</text>
    </svg>`,
    pbr3: `<svg class="molecule-svg reagent-svg wide-reagent" viewBox="0 0 128 88" aria-hidden="true">
      <text x="64" y="45" font-size="17" font-weight="800" fill="var(--atom-boron)" text-anchor="middle">P</text>
      <line x1="64" y1="32" x2="64" y2="15" ${stroke}/>
      <text x="64" y="13" ${halogen}>Br</text>
      <line x1="54" y1="45" x2="33" y2="62" ${stroke}/>
      <text x="21" y="75" ${halogen}>Br</text>
      <line x1="74" y1="45" x2="95" y2="62" ${stroke}/>
      <text x="107" y="75" ${halogen}>Br</text>
    </svg>`,
    naoh: `<svg class="molecule-svg reagent-svg" viewBox="0 0 112 64" aria-hidden="true">
      <text x="9" y="35" ${metal}>Na</text>${charge(39, 28, "+")}
      <text x="68" y="35" ${oxygen}>O</text><line x1="76" y1="29" x2="84" y2="29" ${thin}/><text x="88" y="35" ${text}>H</text>
      ${charge(64, 13, "-")}
    </svg>`,
    pyridine: `<svg class="molecule-svg reagent-svg wide-reagent" viewBox="0 0 118 92" aria-hidden="true">
      <polyline points="67,17 84,27 84,57 58,72 32,57 32,27 49,17" fill="none" ${stroke}/>
      <line x1="39" y1="31" x2="51" y2="24" ${thin}/>
      <line x1="77" y1="31" x2="77" y2="53" ${thin}/>
      <line x1="53" y1="64" x2="37" y2="55" ${thin}/>
      <text x="58" y="20" font-size="14" font-weight="800" fill="var(--atom-nitrogen)" text-anchor="middle">N</text>
    </svg>`,
    lda: `<svg class="molecule-svg reagent-svg wide-reagent" viewBox="0 0 150 88" aria-hidden="true">
      <text x="76" y="43" font-size="16" font-weight="800" fill="var(--atom-nitrogen)" text-anchor="middle">N</text>${charge(92, 31, "-")}
      <text x="68" y="69" ${metal}>Li</text>${charge(96, 62, "+")}
      <line x1="66" y1="39" x2="48" y2="29" ${stroke}/>
      <line x1="48" y1="29" x2="31" y2="39" ${stroke}/>
      <line x1="48" y1="29" x2="49" y2="13" ${stroke}/>
      <line x1="86" y1="39" x2="104" y2="29" ${stroke}/>
      <line x1="104" y1="29" x2="121" y2="39" ${stroke}/>
      <line x1="104" y1="29" x2="105" y2="13" ${stroke}/>
    </svg>`,
    nah: `<svg class="molecule-svg reagent-svg" viewBox="0 0 112 64" aria-hidden="true">
      <text x="10" y="38" ${metal}>Na</text>${charge(40, 31, "+")}
      <text x="76" y="38" ${text}>H</text>${charge(72, 16, "-")}
    </svg>`,
    naoet: `<svg class="molecule-svg reagent-svg wide-reagent" viewBox="0 0 132 68" aria-hidden="true">
      <text x="8" y="39" ${metal}>Na</text>${charge(38, 31, "+")}
      <text x="65" y="39" ${oxygen}>O</text>${charge(61, 17, "-")}
      <line x1="73" y1="33" x2="91" y2="23" ${stroke}/>
      <line x1="91" y1="23" x2="113" y2="34" ${stroke}/>
    </svg>`,
    kotbu: `<svg class="molecule-svg reagent-svg wide-reagent" viewBox="0 0 142 82" aria-hidden="true">
      <text x="11" y="45" ${metal}>K</text>${charge(34, 37, "+")}
      <text x="63" y="45" ${oxygen}>O</text>${charge(59, 23, "-")}
      <line x1="72" y1="39" x2="92" y2="39" ${stroke}/>
      <line x1="92" y1="39" x2="116" y2="27" ${stroke}/>
      <line x1="92" y1="39" x2="116" y2="51" ${stroke}/>
      <line x1="92" y1="39" x2="92" y2="64" ${stroke}/>
    </svg>`,
    nabh4: `<svg class="molecule-svg reagent-svg" viewBox="0 0 126 82" aria-hidden="true">
      <text x="8" y="42" ${metal}>Na</text>${charge(38, 35, "+")}
      <text x="78" y="44" font-size="17" font-weight="800" fill="var(--atom-boron)" text-anchor="middle">B</text>
      <line x1="78" y1="31" x2="78" y2="17" ${stroke}/><text x="73" y="15" ${text}>H</text>
      <line x1="78" y1="49" x2="78" y2="63" ${stroke}/><text x="73" y="78" ${text}>H</text>
      <line x1="70" y1="40" x2="56" y2="40" ${stroke}/><text x="45" y="45" ${text}>H</text>
      <line x1="86" y1="40" x2="100" y2="40" ${stroke}/><text x="104" y="45" ${text}>H</text>
      ${charge(99, 23, "-")}
    </svg>`,
    lialh4: `<svg class="molecule-svg reagent-svg" viewBox="0 0 132 82" aria-hidden="true">
      <text x="9" y="42" ${metal}>Li</text>${charge(35, 35, "+")}
      <text x="82" y="44" font-size="17" font-weight="800" fill="var(--atom-boron)" text-anchor="middle">Al</text>
      <line x1="82" y1="31" x2="82" y2="17" ${stroke}/><text x="77" y="15" ${text}>H</text>
      <line x1="82" y1="49" x2="82" y2="63" ${stroke}/><text x="77" y="78" ${text}>H</text>
      <line x1="72" y1="40" x2="58" y2="40" ${stroke}/><text x="47" y="45" ${text}>H</text>
      <line x1="94" y1="40" x2="108" y2="40" ${stroke}/><text x="112" y="45" ${text}>H</text>
      ${charge(105, 23, "-")}
    </svg>`,
    o3: `<svg class="molecule-svg reagent-svg" viewBox="0 0 112 58" aria-hidden="true">
      <text x="21" y="36" ${oxygen}>O</text><line x1="29" y1="29" x2="44" y2="29" ${stroke}/>
      <text x="54" y="36" ${oxygen}>O</text><line x1="63" y1="29" x2="78" y2="29" ${thin}/><line x1="63" y1="35" x2="78" y2="35" ${thin}/>
      <text x="88" y="36" ${oxygen}>O</text>
      ${charge(19, 13, "-")}${charge(54, 13, "+")}
    </svg>`,
    zn: formulaSvg("Zn"),
    na: formulaSvg("Na"),
    lindlar: formulaSvg("Pd/CaCO3, PbO"),
    nh3Text: formulaSvg("NH3"),
    dms: `<svg class="molecule-svg reagent-svg" viewBox="0 0 116 70" aria-hidden="true">
      <text x="58" y="42" ${sulfur}>S</text>
      <line x1="48" y1="37" x2="30" y2="27" ${stroke}/><text x="0" y="30" ${small}>CH3</text>
      <line x1="68" y1="37" x2="86" y2="27" ${stroke}/><text x="88" y="30" ${small}>CH3</text>
    </svg>`,
    bh3: `<svg class="molecule-svg reagent-svg" viewBox="0 0 96 72" aria-hidden="true">
      <text x="48" y="41" font-size="17" font-weight="800" fill="var(--atom-boron)" text-anchor="middle">B</text>
      <line x1="48" y1="29" x2="48" y2="15" ${stroke}/><text x="43" y="14" ${text}>H</text>
      <line x1="39" y1="42" x2="24" y2="53" ${stroke}/><text x="11" y="62" ${text}>H</text>
      <line x1="57" y1="42" x2="72" y2="53" ${stroke}/><text x="76" y="62" ${text}>H</text>
    </svg>`,
    h2o2: `<svg class="molecule-svg reagent-svg" viewBox="0 0 112 62" aria-hidden="true">
      <text x="17" y="39" ${text}>H</text><line x1="30" y1="33" x2="41" y2="33" ${stroke}/>
      <text x="50" y="39" ${oxygen}>O</text><line x1="58" y1="33" x2="73" y2="33" ${stroke}/>
      <text x="82" y="39" ${oxygen}>O</text><line x1="90" y1="33" x2="99" y2="33" ${stroke}/>
      <text x="101" y="39" ${text}>H</text>
    </svg>`,
    hydroxide: `<svg class="molecule-svg reagent-svg" viewBox="0 0 118 64" aria-hidden="true">
      <text x="12" y="37" ${metal}>Na</text>${charge(38, 30, "+")}
      <text x="72" y="37" ${oxygen}>O</text><line x1="80" y1="31" x2="90" y2="31" ${stroke}/><text x="94" y="37" ${text}>H</text>
      ${charge(68, 15, "-")}
    </svg>`,
    oxalylChloride: `<svg class="molecule-svg reagent-svg wide-reagent" viewBox="0 0 150 82" aria-hidden="true">
      <line x1="36" y1="62" x2="55" y2="51" ${stroke}/><text x="24" y="73" ${halogen}>Cl</text>
      <line x1="55" y1="45" x2="50" y2="25" ${thin}/><line x1="61" y1="45" x2="56" y2="25" ${thin}/><text x="53" y="21" ${oxygen}>O</text>
      <line x1="58" y1="49" x2="92" y2="49" ${stroke}/>
      <line x1="89" y1="53" x2="94" y2="73" ${thin}/><line x1="95" y1="53" x2="100" y2="73" ${thin}/><text x="97" y="81" ${oxygen}>O</text>
      <line x1="95" y1="47" x2="115" y2="36" ${stroke}/><text x="127" y="36" ${halogen}>Cl</text>
    </svg>`,
    dmso: `<svg class="molecule-svg reagent-svg" viewBox="0 0 124 78" aria-hidden="true">
      <text x="62" y="44" ${sulfur}>S</text>
      <line x1="58" y1="31" x2="58" y2="16" ${thin}/><line x1="66" y1="31" x2="66" y2="16" ${thin}/><text x="62" y="13" ${oxygen}>O</text>
      <line x1="51" y1="41" x2="31" y2="53" ${stroke}/><text x="7" y="62" ${small}>CH3</text>
      <line x1="73" y1="41" x2="93" y2="53" ${stroke}/><text x="94" y="62" ${small}>CH3</text>
    </svg>`,
    et3n: `<svg class="molecule-svg reagent-svg wide-reagent" viewBox="0 0 136 78" aria-hidden="true">
      <text x="68" y="42" font-size="16" font-weight="800" fill="var(--atom-nitrogen)" text-anchor="middle">N</text>
      <line x1="59" y1="38" x2="43" y2="29" ${stroke}/><line x1="43" y1="29" x2="24" y2="35" ${stroke}/>
      <line x1="76" y1="37" x2="92" y2="28" ${stroke}/><line x1="92" y1="28" x2="111" y2="35" ${stroke}/>
      <line x1="68" y1="48" x2="68" y2="60" ${stroke}/><line x1="68" y1="60" x2="86" y2="68" ${stroke}/>
    </svg>`,
    pdc: `<svg class="molecule-svg reagent-svg" viewBox="0 0 96 58" aria-hidden="true">
      <text x="21" y="35" font-size="17" font-weight="800" fill="var(--atom-palladium)">Pd</text>
      <line x1="48" y1="29" x2="62" y2="29" ${stroke}/>
      <text x="66" y="35" ${text}>C</text>
    </svg>`,
    pyridineH: `<svg class="molecule-svg reagent-svg wide-reagent" viewBox="0 0 128 92" aria-hidden="true">
      <polyline points="51,31 69,41 69,71 43,86 17,71 17,41 35,31" fill="none" ${stroke}/>
      <line x1="24" y1="45" x2="34" y2="39" ${thin}/>
      <line x1="62" y1="45" x2="62" y2="67" ${thin}/>
      <line x1="38" y1="78" x2="22" y2="69" ${thin}/>
      <text x="43" y="32" font-size="14" font-weight="800" fill="var(--atom-nitrogen)" text-anchor="middle">N</text>
      <line x1="43" y1="21" x2="43" y2="12" ${thin}/><text x="39" y="10" ${small}>H</text>
      ${charge(57, 25, "+")}
    </svg>`,
    chromateCl: `<svg class="molecule-svg reagent-svg wide-reagent" viewBox="0 0 138 86" aria-hidden="true">
      <text x="66" y="45" font-size="16" font-weight="800" fill="var(--atom-chromium)" text-anchor="middle">Cr</text>
      <line x1="62" y1="31" x2="62" y2="17" ${thin}/><line x1="70" y1="31" x2="70" y2="17" ${thin}/><text x="66" y="14" ${oxygen}>O</text>
      <line x1="61" y1="49" x2="61" y2="64" ${thin}/><line x1="69" y1="49" x2="69" y2="64" ${thin}/><text x="65" y="80" ${oxygen}>O</text>
      <line x1="54" y1="40" x2="39" y2="40" ${thin}/><line x1="54" y1="46" x2="39" y2="46" ${thin}/><text x="31" y="48" ${oxygen}>O</text>
      <line x1="78" y1="43" x2="98" y2="43" ${stroke}/><text x="111" y="48" ${halogen}>Cl</text>
      ${charge(116, 24, "-")}
    </svg>`
  };
  return svgs[kind] || formulaSvg(kind);
}

function examFormulaText(kind) {
  return {
    h2o: "H2O",
    h2so4: "H2SO4",
    h3o: "H3O+",
    tsoh: "TsOH",
    hcl: "HCl",
    hbr: "HBr",
    bh3: "BH3",
    h2o2: "H2O2",
    naoh: "Na+ OH-",
    hydroxide: "Na+ OH-",
    h2: "H2",
    pdc: "Pd/C",
    o3: "O3",
    jones: "CrO3",
    socl2: "SOCl2",
    pbr3: "PBr3"
  }[kind] || "";
}

function reagentIsFormulaOnly(item) {
  return Boolean(item?.steps?.length && item.steps.flat().every((part) => examFormulaText(part) || part === "br2"));
}

function simpleDiatomic(left, right) {
  return `<svg class="molecule-svg reagent-svg" viewBox="0 0 104 56" aria-hidden="true">
    <text x="21" y="35" font-size="19" font-weight="800" text-anchor="middle" fill="${atomColor(left)}">${left}</text>
    <line x1="34" y1="29" x2="66" y2="29" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <text x="82" y="35" font-size="19" font-weight="800" text-anchor="middle" fill="${atomColor(right)}">${right}</text>
  </svg>`;
}

function formulaSvg(text) {
  if (text === "Na+ OH-") return sodiumHydroxideFormulaSvg();
  const tokens = formulaTokens(text);
  const width = Math.max(42, tokens.reduce((sum, token) => sum + token.width, 14));
  let x = 8;
  const pieces = tokens.map((token) => {
    const currentX = x;
    x += token.width;
    if (token.kind === "space") return "";
    if (token.kind === "charge") {
      return `<circle cx="${currentX + 7}" cy="19" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/><text x="${currentX + 7}" y="23" font-size="12" font-weight="900" text-anchor="middle" fill="currentColor">${token.sign}</text>`;
    }
    if (token.kind === "sub") return `<text x="${currentX}" y="39" font-size="11" font-weight="800" fill="currentColor">${escapeHtml(token.text)}</text>`;
    return `<text x="${currentX}" y="34" font-size="18" font-weight="850" fill="currentColor">${escapeHtml(token.text)}</text>`;
  }).join("");
  return `<svg class="molecule-svg formula-svg" viewBox="0 0 ${width} 56" aria-hidden="true">${pieces}</svg>`;
}

function formulaTokens(text) {
  const tokens = [];
  const source = String(text);
  for (let index = 0; index < source.length; index += 1) {
    const char = source[index];
    if (char === " ") {
      tokens.push({ kind: "space", width: 9 });
    } else if (/\d/.test(char)) {
      tokens.push({ kind: "sub", text: char, width: 8 });
    } else if ((char === "+" || char === "-") && shouldRenderFormulaCharge(source, index)) {
      tokens.push({ kind: "charge", sign: char, width: 18 });
    } else {
      let textValue = char;
      if (index + 1 < source.length && /[a-z]/.test(source[index + 1])) {
        textValue += source[index + 1];
        index += 1;
      }
      tokens.push({ kind: "text", text: textValue, width: textValue.length > 1 ? 20 : 13 });
    }
  }
  return tokens;
}

function sodiumHydroxideFormulaSvg() {
  return `<svg class="molecule-svg formula-svg" viewBox="0 0 104 56" aria-hidden="true">
    <text x="8" y="34" font-size="18" font-weight="850" fill="var(--atom-metal)">Na</text>
    <circle cx="38" cy="19" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/><text x="38" y="23" font-size="12" font-weight="900" text-anchor="middle" fill="currentColor">+</text>
    <text x="57" y="34" font-size="18" font-weight="850" fill="var(--atom-oxygen)" text-anchor="middle">O</text>
    <circle cx="57" cy="17" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/><text x="57" y="21" font-size="12" font-weight="900" text-anchor="middle" fill="currentColor">-</text>
    <text x="70" y="34" font-size="18" font-weight="850" fill="currentColor">H</text>
  </svg>`;
}

function shouldRenderFormulaCharge(source, index) {
  if (!["+","-"].includes(source[index])) return false;
  const previous = source[index - 1] || "";
  const next = source[index + 1] || "";
  return /[A-Za-z)]/.test(previous) && (next === "" || next === " ");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function makeMeta(item) {
  return "";
}

function getItemSvg(item) {
  if (item.sideProducts?.length) return productWithExtrasSvg(item);
  if (item.svg === "composite") return compositeProductSvg(item);
  if (item.steps?.length) return reagentStepsHtml(item);
  if (item.svg === "custom") return moleculeSvg("custom", item.graph);
  if (item.svg === "formula") return formulaSvg(item.formula || item.name);
  if (item.svg === "sketch" || item.smiles) return sketchPreviewSvg(item);
  return moleculeSvg(item.svg);
}

function productWithExtrasSvg(item) {
  const main = { ...item, sideProducts: undefined, intermediates: undefined };
  const sideProducts = item.sideProducts?.length
    ? `<div class="side-products" title="Side product">${item.sideProducts.map((side) => `<span class="side-product" aria-label="${escapeHtml(side.name)}">${getItemSvg(side)}</span>`).join('<span class="side-product-plus">+</span>')}</div>`
    : "";
  return `<div class="product-with-side-products"><div class="main-product-svg">${getItemSvg(main)}</div>${sideProducts}</div>`;
}

function getLibraryItemSvg(item) {
  if (item.svg === "composite" && item.products?.length) return getItemSvg(item.products[0]);
  return getItemSvg(item);
}

function compositeProductSvg(item) {
  const count = item.products?.length || 0;
  return `<div class="composite-product composite-count-${count}">${item.products.map((product, index) => `<span class="composite-part" data-product-index="${index}" title="${escapeHtml(tooltipText(product))}">${getItemSvg(product)}</span>`).join('<span class="product-plus">+</span>')}</div>`;
}

function sketchPreviewSvg(item) {
  if (item.structureSvg) return `<div class="sketch-svg">${item.structureSvg}</div>`;
  if (item.smiles) {
    const svg = snapshotSmiles(item.smiles);
    if (svg) return `<div class="sketch-svg">${svg}</div>`;
    return `<div class="sketch-static" data-smiles="${escapeHtml(item.smiles)}"></div>`;
  }
  return formulaSvg(item.smiles || item.name || "custom");
}

function reagentStepsHtml(item) {
  return item.steps.map((step, index) => {
    const drawings = step.map((drawing) => `<span class="reagent-drawing">${reagentSvg(drawing)}</span>`).join("");
    return `<div class="reagent-step"><span class="step-label">${item.steps.length > 1 ? index + 1 : ""}</span>${drawings}</div>`;
  }).join("");
}

function makeTile(item, kind) {
  const button = document.createElement("button");
  button.className = "tile";
  if (kind === "reagent" && reagentIsCompatibleWithCurrentStarting(item)) button.classList.add("compatible-reagent");
  if (kind === "reagent" && reagentIsFormulaOnly(item)) button.classList.add("formula-reagent-tile");
  if (item.alternatives?.length) button.classList.add("has-alternates");
  button.draggable = true;
  button.dataset.kind = kind;
  button.dataset.id = item.id;
  button.title = tooltipText(item);
  button.setAttribute("aria-label", item.name);
  button.innerHTML = `
    <span class="tile-drawing">${getLibraryItemSvg(item)}</span>
    <span class="tile-meta">${makeMeta(item)}</span>
    ${item.alternatives?.length ? `<span class="alternate-menu-toggle" aria-label="Show related stereoisomers">▾</span><span class="alternate-menu" hidden>${item.alternatives.map((alternate, index) => `<span class="alternate-option" draggable="true" data-alt-id="${escapeHtml(`${item.id}::alt::${index}`)}" title="${escapeHtml(tooltipText(alternate))}">${getLibraryItemSvg(alternate)}</span>`).join("")}</span>` : ""}
  `;
  button.addEventListener("dragstart", onLibraryDragStart);
  button.addEventListener("dblclick", () => {
    if (kind === "material") addStartingToBox(item.id);
    if (kind === "reagent") addReagentToArrow(item.id);
  });
  const toggle = button.querySelector(".alternate-menu-toggle");
  const menu = button.querySelector(".alternate-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", (event) => {
      event.stopPropagation();
      document.querySelectorAll(".alternate-menu").forEach((otherMenu) => {
        if (otherMenu !== menu) otherMenu.hidden = true;
      });
      menu.hidden = !menu.hidden;
    });
    button.querySelectorAll(".alternate-option").forEach((option) => {
      option.addEventListener("dragstart", (event) => {
        event.stopPropagation();
        menu.hidden = true;
        event.dataTransfer.setData("application/json", JSON.stringify({ source: "library", kind: "material", id: option.dataset.altId }));
        event.dataTransfer.effectAllowed = "copy";
      });
      option.addEventListener("dblclick", (event) => {
        event.stopPropagation();
        addStartingToBox(option.dataset.altId);
        menu.hidden = true;
      });
    });
  }
  return button;
}

function reagentIsCompatibleWithCurrentStarting(item) {
  if (!state.showCompatibleReagents || !state.starting || !item) return false;
  try {
    const preview = applyReactionRules(state.starting, [item.id], [item]);
    return Boolean(preview && !preview.noProduct);
  } catch {
    return false;
  }
}

function renderLibrary() {
  library.classList.add("labels-hidden");
  startingList.innerHTML = "";
  reagentList.innerHTML = "";
  searchResults.innerHTML = "";
  const query = state.librarySearch.trim();
  document.querySelectorAll(".library-section").forEach((section) => {
    section.hidden = Boolean(query);
  });
  searchSection.hidden = !query;
  if (query) {
    renderSearchResults(query);
    renderStaticSketches();
    return;
  }
  startingMaterials.forEach((item) => startingList.appendChild(makeTile(item, "material")));
  renderReagentLibrary();
  renderStaticSketches();
}

function renderSearchResults(query) {
  const seen = new Set();
  const matches = [...startingMaterials.map((item) => ({ item, kind: "material" })), ...reagents.map((item) => ({ item, kind: "reagent" }))]
    .filter(({ item }) => {
      const key = productLibraryKey(item) || item.id;
      if (seen.has(key)) return false;
      seen.add(key);
      return searchTextForItem(item).includes(normalizeSearch(query));
    });
  const grid = document.createElement("div");
  grid.className = "reagent-grid search-grid";
  matches.forEach(({ item, kind }) => grid.appendChild(makeTile(item, kind)));
  if (!matches.length) {
    const empty = document.createElement("div");
    empty.className = "empty-search";
    empty.textContent = "No matches";
    searchResults.appendChild(empty);
    return;
  }
  searchResults.appendChild(grid);
}

function searchTextForItem(item) {
  return normalizeSearch([
    item.id,
    item.name,
    item.formula,
    item.functionalClass,
    ...(item.tags || []),
    ...(item.pKaSites || []).flatMap((site) => [site.label, site.value]),
    ...(searchAliases[item.id] || [])
  ].filter(Boolean).join(" "));
}

function normalizeSearch(value) {
  return String(value).toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function renderReagentLibrary() {
  const categorizedIds = new Set(reagentCategories.flatMap((category) => category.reagentIds));
  const uncategorized = reagents.filter((item) => !categorizedIds.has(item.id));
  const defaultGrid = document.createElement("div");
  defaultGrid.className = "reagent-grid";
  uncategorized.forEach((item) => defaultGrid.appendChild(makeTile(item, "reagent")));
  reagentList.appendChild(defaultGrid);

  reagentCategories.forEach((category) => {
    const details = document.createElement("details");
    details.className = "reagent-category";
    details.open = true;
    details.innerHTML = `<summary>${escapeHtml(category.label)}</summary>`;
    const grid = document.createElement("div");
    grid.className = "reagent-grid";
    category.reagentIds
      .map((id) => reagents.find((item) => item.id === id))
      .filter(Boolean)
      .forEach((item) => grid.appendChild(makeTile(item, "reagent")));
    details.appendChild(grid);
    reagentList.appendChild(details);
  });
}

function addCustomReagentToDestination(custom, destination) {
  reagents.push(custom);
  if (["bases", "acyl", "acids"].includes(destination)) {
    const category = reagentCategories.find((item) => item.id === destination);
    if (category && !category.reagentIds.includes(custom.id)) category.reagentIds.push(custom.id);
  }
}

function onLibraryDragStart(event) {
  event.stopPropagation();
  makeDragGhost(event, event.currentTarget);
  event.dataTransfer.setData("application/json", JSON.stringify({
    source: "library",
    kind: event.currentTarget.dataset.kind,
    id: event.currentTarget.dataset.id
  }));
  event.dataTransfer.effectAllowed = "copy";
}

function onWorkspaceDragStart(event, labItem) {
  if (event.target.closest?.(".side-product")) {
    event.preventDefault();
    event.stopPropagation();
    return;
  }
  event.stopPropagation();
  makeDragGhost(event, event.currentTarget);
  const productIndex = event.currentTarget.dataset.productIndex;
  event.dataTransfer.setData("application/json", JSON.stringify({
    source: "workspace",
    instanceId: labItem.instanceId,
    id: labItem.id,
    productIndex: productIndex === undefined ? null : Number(productIndex)
  }));
  event.dataTransfer.effectAllowed = "move";
}

function onArrowReagentDragStart(event, id, lane = "primary", step = null) {
  event.stopPropagation();
  makeDragGhost(event, event.currentTarget);
  event.dataTransfer.setData("application/json", JSON.stringify({ source: "arrow", id, lane, step }));
  event.dataTransfer.effectAllowed = "move";
}

function makeDragGhost(event, sourceElement) {
  const ghost = sourceElement.cloneNode(true);
  ghost.classList.add("drag-ghost");
  ghost.style.position = "fixed";
  ghost.style.top = "-1000px";
  ghost.style.left = "-1000px";
  ghost.style.width = `${sourceElement.offsetWidth}px`;
  document.body.appendChild(ghost);
  event.dataTransfer.setDragImage(ghost, Math.min(40, sourceElement.offsetWidth / 2), Math.min(40, sourceElement.offsetHeight / 2));
  window.setTimeout(() => ghost.remove(), 0);
}

function getDropPosition(event, width = 160, height = 100) {
  const rect = workspace.getBoundingClientRect();
  return {
    x: Math.max(8, Math.min(event.clientX - rect.left - width / 2, rect.width - width - 8)),
    y: Math.max(8, Math.min(event.clientY - rect.top - height / 2, rect.height - height - 8))
  };
}

function addMolecule(id, position, options = {}) {
  const source = options.product || startingMaterials.find((item) => item.id === id);
  state.molecules.push({ ...source, role: options.role || "starting", instanceId: createId(), x: position.x, y: position.y });
  renderWorkspace();
}

function findLibraryItem(id) {
  const alternateMatch = String(id).match(/^(.+)::alt::(\d+)$/);
  if (alternateMatch) {
    const parent = startingMaterials.find((item) => item.id === alternateMatch[1]);
    const alternate = parent?.alternatives?.[Number(alternateMatch[2])];
    if (alternate) return alternate;
  }
  return startingMaterials.find((item) => item.id === id) || reagents.find((item) => item.id === id);
}

function addStartingToBox(id, lane = "primary") {
  const source = findLibraryItem(id);
  if (!source) return;
  setStartingFromItem(source, lane);
}

function setStartingFromItem(item, lane = "primary") {
  const target = labLane(lane);
  const clean = mainProductOnly(item);
  target.starting = { ...clean, role: "starting", instanceId: createId(), lane };
  state.molecules = state.molecules.filter((item) => item.role !== "product");
  renderWorkspace();
  renderLibrary();
}

function promoteProductToStarting(product) {
  const clean = mainProductOnly(product);
  state.lastRunKey = "";
  state.arrowReagents = [];
  state.stepwiseReagents = { top: [], bottom: [] };
  setStartingFromItem(clean);
  setOutput(`${clean.name} is now the starting reagent.`);
}

function productPartFromComposite(item, productIndex) {
  if (!item || productIndex === null || productIndex === undefined || Number.isNaN(productIndex)) return mainProductOnly(item);
  if (item.svg !== "composite" || !item.products?.[productIndex]) return mainProductOnly(item);
  return mainProductOnly(item.products[productIndex]);
}

function mainProductOnly(item) {
  if (!item) return item;
  return { ...item, sideProducts: undefined, intermediates: undefined };
}

function reagentListAfterAdd(currentIds, id) {
  const source = findLibraryItem(id);
  if (source && !reagents.some((item) => item.id === id)) reagents.push(source);
  const isWorkup = WORKUP_REAGENTS.has(id);
  const isConditionReagent = ["pyridine", "et3n"].includes(id) || CONDITION_ACID_REAGENTS.has(id);
  const mainReagents = currentIds.filter((item) => !WORKUP_REAGENTS.has(item));
  const workups = currentIds.filter((item) => WORKUP_REAGENTS.has(item));
  if (isWorkup) {
    return [...mainReagents, id];
  } else if (mainReagents.some((item) => ["hcl", "hbr"].includes(item)) && !["hcl", "hbr"].includes(id)) {
    return [id];
  } else if (["hcl", "hbr"].includes(id)) {
    return [id];
  } else if (currentIds.includes(id) && !isConditionReagent) {
    return [...currentIds, id];
  } else if (isConditionReagent && mainReagents.length) {
    return [...mainReagents.filter((item) => item !== id), id, ...workups];
  } else if (id === "socl2" && mainReagents.includes("pyridine")) {
    return ["socl2", "pyridine", ...workups];
  } else {
    const conditions = currentIds.filter((item) => CONDITION_ACID_REAGENTS.has(item) && item !== id);
    return workups.includes("h3o") ? [id, ...conditions, "h3o"] : [id, ...conditions];
  }
}

function addReagentToArrow(id, lane = "primary", step = null) {
  const target = labLane(lane);
  if (state.stepwiseMode) {
    const destination = step || "top";
    target.stepwiseReagents[destination] = reagentListAfterAdd(target.stepwiseReagents[destination], id);
  } else {
    target.arrowReagents = reagentListAfterAdd(target.arrowReagents, id);
  }
  renderWorkspace();
}

function labLane(lane = "primary") {
  return lane === "secondary" ? state.secondary : state;
}

function arrowRect(lane = "primary") {
  const arrowElement = workspace.querySelector(`.reaction-arrow[data-lane="${lane}"]`);
  return arrowElement?.getBoundingClientRect();
}

function startingRect(lane = "primary") {
  const startingElement = workspace.querySelector(`.starting-slot[data-lane="${lane}"]`);
  return startingElement?.getBoundingClientRect();
}

function dropLaneFor(event, kind) {
  const rect = kind === "arrow" ? arrowRect("primary") : startingRect("primary");
  if (!rect) return null;
  const pad = kind === "arrow" ? 20 : 0;
  if (event.clientX >= rect.left - pad
    && event.clientX <= rect.right + pad
    && event.clientY >= rect.top - pad
    && event.clientY <= rect.bottom + pad) return "primary";
  return null;
}

function arrowStepFor(event, lane = "primary") {
  if (!state.stepwiseMode) return null;
  const rect = arrowRect(lane);
  if (!rect) return null;
  return event.clientY < rect.top + rect.height / 2 ? "top" : "bottom";
}

function moveItem(instanceId, position) {
  const molecule = state.molecules.find((item) => item.instanceId === instanceId);
  if (molecule) {
    molecule.x = position.x;
    molecule.y = position.y;
    renderWorkspace();
    return;
  }
  if (state.starting?.instanceId === instanceId) {
    renderWorkspace();
  }
}

function workspaceItemByInstance(instanceId) {
  return state.molecules.find((item) => item.instanceId === instanceId)
    || (state.starting?.instanceId === instanceId ? state.starting : null)
    || (state.secondary.starting?.instanceId === instanceId ? state.secondary.starting : null);
}

function removeArrowReagent(id, lane = "primary", step = null) {
  const target = labLane(lane);
  const removeFirst = (ids) => {
    const index = ids.indexOf(id);
    if (index >= 0) ids.splice(index, 1);
    return index >= 0;
  };
  if (step && target.stepwiseReagents?.[step]) {
    removeFirst(target.stepwiseReagents[step]);
    return;
  }
  if (removeFirst(target.arrowReagents)) return;
  removeFirst(target.stepwiseReagents.top);
  removeFirst(target.stepwiseReagents.bottom);
}

function removeWorkspaceItem(instanceId) {
  const moleculeCount = state.molecules.length;
  const hadStarting = Boolean(state.starting);
  const hadSecondaryStarting = Boolean(state.secondary.starting);
  state.molecules = state.molecules.filter((item) => item.instanceId !== instanceId);
  if (state.starting?.instanceId === instanceId) {
    state.starting = null;
  }
  if (state.secondary.starting?.instanceId === instanceId) {
    state.secondary.starting = null;
  }
  if (state.molecules.length !== moleculeCount || (hadStarting && !state.starting) || (hadSecondaryStarting && !state.secondary.starting)) {
    setOutput("Removed from the workspace.");
    renderWorkspace();
  }
}

function renderWorkspace() {
  workspace.classList.add("labels-hidden");
  workspace.querySelectorAll(".workspace-molecule, .reaction-setup").forEach((item) => item.remove());
  dropHint.classList.toggle("hidden", Boolean(state.starting || activeArrowReagents(state).length || state.secondary.starting || activeArrowReagents(state.secondary).length || state.molecules.length));

  const setup = document.createElement("section");
  setup.className = "reaction-setup";
  setup.setAttribute("aria-label", "Reaction setup");
  setup.innerHTML = reactionLaneHtml("primary");
  ["primary", "secondary"].forEach((lane) => {
    const laneState = labLane(lane);
    if (!laneState.starting) return;
    const startingCard = setup.querySelector(`.starting-content[data-lane="${lane}"]`);
    if (!startingCard) return;
    startingCard.draggable = true;
    startingCard.addEventListener("dragstart", (event) => onWorkspaceDragStart(event, laneState.starting));
  });
  workspace.appendChild(setup);
  setup.querySelectorAll(".arrow-reagent[data-reagent-id]").forEach((node) => {
    node.draggable = true;
    node.addEventListener("dragstart", (event) => onArrowReagentDragStart(event, node.dataset.reagentId, node.dataset.lane || "primary", node.dataset.step || null));
  });

  state.molecules.forEach((item) => {
    const molecule = document.createElement("div");
    molecule.className = `workspace-molecule${item.role === "product" ? " product-molecule" : ""}`;
    molecule.draggable = true;
    molecule.style.left = `${item.x}px`;
    molecule.style.top = `${item.y}px`;
    molecule.title = tooltipText(item);
    molecule.innerHTML = `${getItemSvg(item)}<div class="molecule-meta">${makeMeta(item)}</div>`;
    molecule.addEventListener("dragstart", (event) => onWorkspaceDragStart(event, item));
    if (item.role === "product") {
      molecule.title = `${tooltipText(item)}\nDouble-click to use as starting reagent`;
      molecule.querySelectorAll(".composite-part[data-product-index]").forEach((part) => {
        part.draggable = true;
        part.classList.add("promotable-product-part");
        part.addEventListener("dragstart", (event) => onWorkspaceDragStart(event, item));
        part.addEventListener("dblclick", (event) => {
          event.stopPropagation();
          promoteProductToStarting(productPartFromComposite(item, Number(part.dataset.productIndex)));
        });
      });
      molecule.querySelectorAll(".side-product").forEach((part) => {
        part.draggable = false;
        part.addEventListener("dragstart", (event) => event.preventDefault());
        part.addEventListener("click", (event) => event.stopPropagation());
        part.addEventListener("dblclick", (event) => event.stopPropagation());
      });
      let promoted = false;
      const promoteOnce = () => {
        if (promoted) return;
        if (item.svg === "composite") return;
        promoted = true;
        promoteProductToStarting(item);
      };
      molecule.addEventListener("dblclick", promoteOnce);
      molecule.addEventListener("click", (event) => {
        if (event.target.closest(".composite-part")) return;
        if (event.target.closest(".side-product")) return;
        if (event.detail === 2) promoteOnce();
      });
    }
    workspace.appendChild(molecule);
  });
  renderStaticSketches();
  updateReactionReadiness();
}

function reactionLaneHtml(lane) {
  const laneState = labLane(lane);
  const step = state.stepwiseMode ? "stepwise" : "";
  const stepHover = state.stepwiseMode && laneState.arrowStepHover ? `step-${laneState.arrowStepHover}` : "";
  return `
    <div class="reaction-lane reaction-lane-${lane}">
      <div class="starting-slot ${laneState.startingHover ? "slot-target" : ""}" data-lane="${lane}">
        ${startingSlotHtml(lane)}
      </div>
      <div class="arrow-stack">
        <div class="reaction-arrow ${step} ${stepHover} ${laneState.arrowHover ? "arrow-target" : ""}" data-lane="${lane}">
          <div class="arrow-zone top">${state.stepwiseMode ? '<span class="step-number">1.</span>' : ""}${arrowReagentRows("top", lane)}</div>
          <div class="arrow-line"></div>
          <div class="arrow-zone bottom">${state.stepwiseMode ? '<span class="step-number">2.</span>' : ""}${arrowReagentRows("bottom", lane)}</div>
        </div>
        ${reactionIntermediateUnderArrowHtml(lane)}
      </div>
    </div>
  `;
}

function reactionIntermediateUnderArrowHtml(lane = "primary") {
  const product = state.molecules.find((item) => item.role === "product" && (item.lane || "primary") === lane && item.intermediates?.length);
  if (!product) return "";
  return `<div class="reaction-intermediates-under-arrow" title="Reaction intermediate">${product.intermediates.map((intermediate) => `<span class="reaction-intermediate" aria-label="${escapeHtml(intermediate.name)}"><span class="intermediate-label">via hemi intermediate</span>${getItemSvg(intermediate)}</span>`).join("")}</div>`;
}

function startingSlotHtml(lane = "primary") {
  const laneState = labLane(lane);
  if (!laneState.starting) {
    return `<div class="slot-placeholder">Starting reagent</div>`;
  }
  return `
    <div class="starting-content" data-lane="${lane}" title="${escapeHtml(tooltipText(laneState.starting))}">
      ${getItemSvg(laneState.starting)}
      <div class="molecule-meta">${makeMeta(laneState.starting)}</div>
    </div>
  `;
}

function renderStaticSketches() {
  if (state.snapshotRendering) return;
  const targets = [...document.querySelectorAll(".sketch-static")].filter((target) => !target.dataset.rendering);
  if (!targets.length) return;
  if (!window.JSApplet?.JSME) {
    window.setTimeout(renderStaticSketches, 250);
    return;
  }
  state.snapshotRendering = true;
  renderStaticSketchQueue(targets).finally(() => {
    state.snapshotRendering = false;
    if (document.querySelector(".sketch-static:not([data-rendering])")) renderStaticSketches();
  });
}

async function renderStaticSketchQueue(targets) {
  for (const target of targets) {
    const smiles = target.dataset.smiles;
    if (!smiles) continue;
    target.dataset.rendering = "true";
    const cached = state.structureSvgCache[smiles];
    if (cached) {
      target.outerHTML = `<div class="sketch-svg">${cached}</div>`;
      continue;
    }
    const svg = await snapshotSmilesAsync(smiles);
    if (svg) target.outerHTML = `<div class="sketch-svg">${svg}</div>`;
    else target.textContent = "";
  }
}

function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

async function snapshotSmilesAsync(smiles) {
  if (state.structureSvgCache[smiles]) return state.structureSvgCache[smiles];
  if (!createSnapshotApplet()) return "";
  try {
    state.snapshotApplet.readGenericMolecularInput(smiles);
    if (typeof state.snapshotApplet.deferredRepaint === "function") state.snapshotApplet.deferredRepaint();
    await wait(80);
    const svg = cleanStructureSvg(state.snapshotApplet.getMolecularAreaGraphicsString() || "");
    if (svg) state.structureSvgCache[smiles] = svg;
    return svg;
  } catch {
    return "";
  }
}

function arrowReagentRows(position, lane = "primary") {
  const laneState = labLane(lane);
  const sourceIds = state.stepwiseMode ? laneState.stepwiseReagents[position] : laneState.arrowReagents;
  const entries = countedArrowReagents(sourceIds).map(({ id, count }) => ({ item: reagents.find((candidate) => candidate.id === id), count })).filter((entry) => entry.item);
  const items = entries.map((entry) => entry.item);
  const hasPairedWorkup = items.length > 1 && items.some((item) => WORKUP_REAGENTS.has(item.id));
  const pieces = [];
  entries.forEach(({ item, count }) => {
    const coReagentUnderArrow = items.length > 1 && (["pyridine", "et3n"].includes(item.id) || ACID_REAGENTS.has(item.id));
    const workupUnderArrow = (hasPairedWorkup && WORKUP_REAGENTS.has(item.id)) || coReagentUnderArrow;
    const forcedStep = state.stepwiseMode ? position : null;
    const equiv = count > 1 ? `<div class="equiv-label">${count} equiv</div>` : "";
    if (!item.steps?.length) {
      if (state.stepwiseMode || (position === "bottom") === workupUnderArrow) pieces.push(arrowReagentHtml(item, `${equiv}${getItemSvg(item)}`, lane, forcedStep));
      return;
    }
    item.steps.forEach((step, index) => {
      const belongsOnTop = workupUnderArrow ? false : index === 0;
      if (!state.stepwiseMode && (position === "top") !== belongsOnTop) return;
      const drawing = `${index === 0 ? equiv : ""}<div class="reagent-step"><span class="step-label">${item.steps.length > 1 ? index + 1 : ""}</span>${step.map((part) => `<span class="reagent-drawing">${reagentSvg(part)}</span>`).join("")}</div>`;
      pieces.push(arrowReagentHtml(item, drawing, lane, forcedStep));
    });
  });
  return pieces.join("");
}

function countedArrowReagents(ids = state.arrowReagents) {
  const counts = new Map();
  const ordered = [];
  ids.forEach((id) => {
    if (!counts.has(id)) ordered.push(id);
    counts.set(id, (counts.get(id) || 0) + 1);
  });
  return ordered.map((id) => ({ id, count: counts.get(id) }));
}

function arrowReagentHtml(item, drawing, lane = "primary", step = null) {
  return `<div class="arrow-reagent" data-lane="${lane}" ${step ? `data-step="${step}"` : ""} data-reagent-id="${escapeHtml(item.id)}" title="${escapeHtml(tooltipText(item))}">${drawing}<div class="molecule-meta">${makeMeta(item)}</div></div>`;
}

function setOutput(message, tone) {
  reactionOutput.textContent = message;
  reactionOutput.className = `reaction-output ${tone || ""}`;
  switchReactionButton.hidden = true;
}

function sameReagents(a, b) {
  return a.length === b.length && a.every((id) => b.includes(id));
}

function reagentCountMap(ids) {
  const counts = new Map();
  ids.forEach((id) => counts.set(id, (counts.get(id) || 0) + 1));
  return counts;
}

function activeArrowReagents(laneState) {
  if (!state.stepwiseMode) return laneState.arrowReagents;
  return [...(laneState.stepwiseReagents?.top || []), ...(laneState.stepwiseReagents?.bottom || [])];
}

function reactionPreviewForReagents(starting, reagentIds) {
  const ruleProduct = applyReactionRules(starting, reagentIds);
  if (ruleProduct) return { kind: "rule", product: ruleProduct, note: ruleProduct.note };
  const match = reactions.find((item) => item.starting === starting.id && sameReagents(item.reagents, reagentIds));
  if (match) return { kind: "preset", product: match.product, note: match.note };
  return null;
}

function stepwiseReactionPreview(starting, laneState) {
  const firstReagents = laneState.stepwiseReagents.top || [];
  const secondReagents = laneState.stepwiseReagents.bottom || [];
  if (!firstReagents.length) return null;
  const first = reactionPreviewForReagents(starting, firstReagents);
  if (!first || first.product?.noProduct) return first;
  if (!secondReagents.length) {
    return { ...first, note: `Step 1: ${first.note}` };
  }
  const second = reactionPreviewForReagents(first.product, secondReagents);
  if (!second || second.product?.noProduct) {
    return { ...first, note: `Step 1: ${first.note}  Step 2: No reaction occurred.` };
  }
  return {
    kind: "stepwise",
    product: second.product,
    note: `Step 1: ${first.note}  Step 2: ${second.note}`
  };
}

function currentReactionPreview(lane = "primary") {
  const laneState = labLane(lane);
  const starting = laneState.starting;
  if (!starting || activeArrowReagents(laneState).length === 0) return null;
  if (state.stepwiseMode) return stepwiseReactionPreview(starting, laneState);
  return reactionPreviewForReagents(starting, laneState.arrowReagents);
}

function switchedReactionPreview() {
  if (state.stepwiseMode) return null;
  if (!state.starting || state.arrowReagents.length !== 1) return null;
  const arrowItem = findLibraryItem(state.arrowReagents[0]);
  if (!arrowItem?.graph) return null;
  const startingAsReagent = { ...state.starting, role: undefined, instanceId: undefined };
  const product = applyReactionRules(arrowItem, [startingAsReagent.id], [startingAsReagent]);
  if (!product || product.noProduct) return null;
  return { starting: arrowItem, reagent: startingAsReagent, product };
}

function showSwitchReactionButton() {
  const preview = switchedReactionPreview();
  if (!preview) {
    switchReactionButton.hidden = true;
    return;
  }
  switchReactionButton.hidden = false;
  switchReactionButton.onclick = () => {
    setStartingFromItem(preview.starting);
    if (!reagents.some((item) => item.id === preview.reagent.id)) reagents.push(preview.reagent);
    state.arrowReagents = [preview.reagent.id];
    state.lastRunKey = "";
    renderWorkspace();
    setOutput("Switched. This setup is ready to run.", "success");
  };
}

function reactionSetupKey(lane = "primary") {
  const laneState = labLane(lane);
  if (!laneState.starting || activeArrowReagents(laneState).length === 0) return "";
  if (state.stepwiseMode) {
    return `${productLibraryKey(laneState.starting)}::stepwise::${laneState.stepwiseReagents.top.join(",")}::${laneState.stepwiseReagents.bottom.join(",")}`;
  }
  return `${productLibraryKey(laneState.starting)}::${laneState.arrowReagents.join(",")}`;
}

function updateReactionReadiness() {
  const lanes = ["primary"];
  const ready = lanes.some((lane) => {
    const laneState = labLane(lane);
    const preview = currentReactionPreview(lane);
    const key = reactionSetupKey(lane);
    return Boolean(preview && !preview.product?.noProduct && key && key !== laneState.lastRunKey);
  });
  checkReactionButton.classList.toggle("ready", ready);
}

function runReaction() {
  const lanes = ["primary"];
  const runnable = lanes.filter((lane) => {
    const laneState = labLane(lane);
    return laneState.starting && activeArrowReagents(laneState).length;
  });
  if (!runnable.length) {
    setOutput("Incomplete setup. You need a starting reagent in the left box and at least one arrow reagent.", "warning");
    updateReactionReadiness();
    return;
  }
  state.molecules = state.molecules.filter((item) => item.role !== "product");
  const notes = [];
  let successCount = 0;
  runnable.forEach((lane, index) => {
    const laneState = labLane(lane);
    const preview = currentReactionPreview(lane);
    if (!preview || preview.product.noProduct) {
      notes.push("No reaction occurred.");
      return;
    }
    const position = productPosition(preview.product, lane);
    state.molecules.push({ ...preview.product, role: "product", lane, instanceId: createId(), ...position });
    addProductToStartingLibrary(preview.product);
    laneState.lastRunKey = reactionSetupKey(lane);
    notes.push(preview.note);
    playReactionSound(laneState.starting, activeArrowReagents(laneState), preview.product);
    successCount += 1;
  });
  if (!successCount) {
    setOutput("No reaction occurred.", "warning");
    showSwitchReactionButton();
    renderWorkspace();
    return;
  }
  renderWorkspace();
  setOutput(notes.join("  "), "success");
}

function addProductToStartingLibrary(product) {
  product = sidebarProductVersion(product);
  const libraryProduct = {
    ...product,
    id: product.id || createId(),
    role: undefined,
    instanceId: undefined,
    x: undefined,
    y: undefined
  };
  const key = productLibraryKey(libraryProduct);
  const alreadySaved = startingMaterials.some((item) => productLibraryKey(item) === key);
  if (!alreadySaved) {
    startingMaterials.push(libraryProduct);
    renderLibrary();
  }
}

function sidebarProductVersion(product) {
  product = { ...product, sideProducts: undefined };
  if (product.svg !== "composite" || !product.products?.length) return product;
  const first = product.products[0];
  return {
    ...first,
    id: product.id || first.id || createId(),
    name: product.name.replace(/racemic|mixture/gi, "").replace(/\s+/g, " ").trim() || first.name,
    note: product.note,
    tags: [...new Set([...(first.tags || []), "one stereoisomer shown"])],
    functionalGroups: first.functionalGroups || product.functionalGroups || [],
    pKaSites: first.pKaSites || product.pKaSites || [],
    alternatives: product.products.slice(1)
  };
}

function productLibraryKey(item) {
  return [
    item.name || "",
    item.formula || "",
    item.functionalClass || "",
    item.smiles || "",
    graphKey(item.graph)
  ].join("|").toLowerCase();
}

function playReactionSound(starting, reagentIds, product) {
  if (productHasNegativeCharge(product)) {
    playBuzzSound();
    return;
  }
  if (reagentIds.some((id) => ["swern", "pcc", "jones"].includes(id)) && starting.functionalGroups?.some((group) => group.includes("alcohol") || group === "aldehyde")) {
    playSynthSound();
    return;
  }
  if (reagentIds.some((id) => ["nabh4", "lialh4"].includes(id)) && starting.functionalGroups?.some((group) => ["ketone", "aldehyde", "acid chloride"].includes(group))) {
    playSwooshSound();
  }
}

function productHasNegativeCharge(product) {
  if (product.graph?.atoms?.some((atom) => atom.charge < 0)) return true;
  return product.products?.some((item) => item.graph?.atoms?.some((atom) => atom.charge < 0));
}

function audioCtx() {
  if (!state.audioContext) state.audioContext = new (window.AudioContext || window.webkitAudioContext)();
  if (state.audioContext.state === "suspended") state.audioContext.resume();
  return state.audioContext;
}

function playTone({ type = "sine", frequency = 440, duration = 0.16, gain = 0.035, slideTo = null }) {
  try {
    const ctx = audioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    amp.gain.setValueAtTime(0.0001, now);
    amp.gain.exponentialRampToValueAtTime(gain, now + 0.018);
    amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(amp).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Audio is optional flavor; never block the chemistry flow.
  }
}

function playBuzzSound() {
  playTone({ type: "sawtooth", frequency: 92, duration: 0.09, gain: 0.025, slideTo: 125 });
  window.setTimeout(() => playTone({ type: "square", frequency: 118, duration: 0.07, gain: 0.018, slideTo: 95 }), 45);
}

function playSynthSound() {
  playTone({ type: "triangle", frequency: 420, duration: 0.13, gain: 0.028, slideTo: 720 });
  window.setTimeout(() => playTone({ type: "sine", frequency: 760, duration: 0.12, gain: 0.018, slideTo: 540 }), 70);
}

function playSwooshSound() {
  playTone({ type: "sine", frequency: 260, duration: 0.22, gain: 0.025, slideTo: 130 });
  window.setTimeout(() => playTone({ type: "triangle", frequency: 540, duration: 0.16, gain: 0.014, slideTo: 220 }), 40);
}

function graphKey(graph) {
  if (!graph) return "";
  const atoms = graph.atoms.map((atom) => `${atom.element}${atom.charge || 0}`).sort().join(",");
  const bonds = graph.bonds.map((bond) => {
    const a = graph.atoms.find((atom) => atom.id === bond.from);
    const b = graph.atoms.find((atom) => atom.id === bond.to);
    return [a?.element || "?", b?.element || "?"].sort().join("-") + `:${bond.order}`;
  }).sort().join(",");
  return `${atoms}/${bonds}`;
}

function productPosition(product = null, lane = "primary") {
  const arrow = workspace.querySelector(`.reaction-arrow[data-lane="${lane}"]`) || workspace.querySelector(".reaction-arrow");
  const workspaceRect = workspace.getBoundingClientRect();
  const arrowBounds = arrow?.getBoundingClientRect();
  if (arrowBounds) {
    const productWidth = 300;
    const productCount = product?.svg === "composite" ? Math.max(2, product.products?.length || 2) : 1;
    const productHeight = product?.svg === "composite" ? (productCount >= 4 ? 380 : productCount === 3 ? 400 : Math.min(640, 132 + (productCount * 132))) : 226;
    const preferredY = productCount >= 3
      ? Math.round(arrowBounds.top - workspaceRect.top - 48)
      : Math.round(arrowBounds.top - workspaceRect.top + arrowBounds.height / 2 - productHeight / 2);
    return {
      x: Math.max(24, Math.min(workspace.clientWidth - productWidth - 24, Math.round(arrowBounds.right - workspaceRect.left + 38))),
      y: Math.max(56, Math.min(workspace.clientHeight - productHeight - 230, preferredY + (lane === "secondary" ? 14 : 0)))
    };
  }
  return {
    x: Math.max(24, Math.min(workspace.clientWidth - 180, Math.round(workspace.clientWidth / 2 + 220))),
    y: Math.max(120, Math.round(workspace.clientHeight / 2 - 42))
  };
}

function applyReactionRules(starting, reagentIds, extraReagents = []) {
  if (!starting.graph && starting.svg === "composite" && starting.products?.length) {
    const products = starting.products
      .map((part) => applyReactionRules(part, reagentIds, extraReagents))
      .filter((product) => product && !product.noProduct)
      .flatMap((product) => product.svg === "composite" && product.products?.length ? product.products : [product]);
    if (!products.length) return null;
    if (products.length === 1) return products[0];
    const inferred = products[0] || starting;
    return annotateMolecule({
      id: createId(),
      name: `${starting.name || "stepwise"} products`,
      formula: inferred.formula || "",
      functionalClass: inferred.functionalClass || "",
      svg: "composite",
      products,
      note: products.map((product, index) => `Product ${index + 1}: ${product.note || product.name}.`).join(" ")
    });
  }
  if (!starting.graph) return null;
  const counts = reagentCountMap(reagentIds);
  const incompatibility = incompatibleAcidBaseReagentMix(reagentIds);
  if (incompatibility) return noReactionProduct(incompatibility);
  const mainReagentIds = [...new Set(reagentIds.filter((id) => !WORKUP_REAGENTS.has(id)))];
  const hasAcidicWorkup = reagentIds.includes("h3o");
  const hasAcidCondition = reagentIds.some((id) => ACID_REAGENTS.has(id));
  const hasSocl2Pyridine = mainReagentIds.includes("socl2") && mainReagentIds.includes("pyridine");
  const coReagentIds = new Set(["pyridine", "et3n", ...ACID_REAGENTS]);
  const primaryReagentIds = mainReagentIds.filter((id) => !(coReagentIds.has(id) && mainReagentIds.length > 1));
  const acidCatalyzedWater = primaryReagentIds.length === 1 && primaryReagentIds[0] === "h2o" && hasAcidCondition;
  if (mainReagentIds.length > 1 && !hasSocl2Pyridine && primaryReagentIds.length !== 1) return null;
  if (!mainReagentIds.length) {
    return hasAcidicWorkup
      ? reactCarbonylAcetalImineChemistry(starting, "h2o", reagents.find((item) => item.id === "h2o"), { hasAcid: true, equivalents: 1 })
        || reactEpoxide(starting, "h3o")
        || acidicWorkup(starting)
      : null;
  }
  const reagentId = acidCatalyzedWater ? "h2o-h2so4" : hasSocl2Pyridine ? "socl2" : primaryReagentIds[0] || mainReagentIds[0];
  const reagent = [...extraReagents, ...reagents].find((item) => item.id === reagentId);
  const reagentEquivalents = state.assumeExcess ? 99 : (counts.get(reagentId) || 1);
  if (["mesylate", "tosylate"].includes(reagentId) && !mainReagentIds.some((id) => ["pyridine", "et3n"].includes(id)) && !findAlkoxideOxygen(starting.graph)) {
    return noReactionProduct("Sulfonate ester formation from a neutral alcohol requires a base such as pyridine or triethylamine.");
  }
  let product = reagentId === "kotbu" ? e2Elimination(starting, reagentId) : null;
  if (!product && reagentId === "meli") product = organolithiumCarboxylicAcidAcylation(starting, reagentId);
  if (!product && organometallicReagents[reagentId]) product = proticQuenchByOrganometallic(starting, reagentId);
  if (!product && organometallicReagents[reagentId]) product = reactOrganometallic(starting, reagentId);
  if (!product) product = reactEnolateWithElectrophile(starting, reagent);
  if (!product) product = reactAlkoxideWithCarbonyl(starting, reagent);
  if (!product) product = reactAlkoxideWithAlkylHalide(starting, reagent);
  if (!product) product = reactAcidChloride(starting, reagentId, {
    equivalents: reagentEquivalents,
    hasBase: mainReagentIds.some((id) => ["pyridine", "et3n"].includes(id)),
    assumeExcess: state.assumeExcess
  });
  if (!product) product = reactAcidAnhydride(starting, reagentId, reagent);
  if (!product && reagent?.graph && findAcidAnhydride(reagent.graph)) product = reactAcidAnhydride(reagent, starting.id, starting);
  if (!product) product = esterifyCarboxylicAcid(starting, reagentId, {
    hasAcid: hasAcidCondition,
    equivalents: reagentEquivalents,
    assumeExcess: state.assumeExcess,
    reagent
  });
  if (!product) product = reactCarbonylAcetalImineChemistry(starting, reagentId, reagent, {
    hasAcid: hasAcidCondition,
    equivalents: reagentEquivalents
  });
  if (!product) product = reactAnionicOxygenReagentWithAlkylLeavingGroup(starting, reagent);
  if (!product) product = reactAlkylLeavingGroup(starting, reagentId, reagent);
  if (!product) product = reactEpoxide(starting, reagentId, reagent);
  if (!product && reagentId === "lda") product = acidBaseReaction(starting, reagentId, reagentEquivalents);
  if (!product && baseReagents[reagentId]) product = acidBaseReaction(starting, reagentId, reagentEquivalents) || (reagentId === "naoh" ? substitutePrimaryAlkylHalide(starting, reagentId) : null);
  if (!product && reagentId === "lialh4") product = deprotonateAlcoholWithLiAlH4(starting);
  if (!product && reagentId === "lialh4") product = reduceAmideWithLiAlH4(starting);
  if (!product && reagentId === "lialh4") product = reduceEsterWithLiAlH4(starting);
  if (!product && ["nabh4", "lialh4"].includes(reagentId)) product = reduceCarbonyl(starting, reagentId);
  if (!product && (ACID_REAGENTS.has(reagentId) || acidCatalyzedWater) && hasAcidProtonationTarget(starting.graph)) product = acidicProtonationReaction(starting, reagentId);
  if (!product) product = reactAlkyne(starting, reagentId, reagentEquivalents);
  if (!product && ["h2-pd", "lindlar", "na-nh3"].includes(reagentId)) product = reduceAlkyne(starting, reagentId);
  if (!product && reagentId === "h2-pd") product = hydrogenateAlkene(starting);
  if (!product && reagentId === "socl2") product = chlorinateHydroxyGroup(starting, { invert: hasSocl2Pyridine });
  if (!product && reagentId === "pbr3") product = brominateHydroxyGroup(starting);
  if (!product && ["hbr", "hcl", "h2o-h2so4", "bh3-h2o2", "br2"].includes(reagentId)) product = addAcrossAlkene(starting, reagentId);
  if (!product && ACID_REAGENTS.has(reagentId)) product = acidicProtonationReaction(starting, reagentId);
  if (!product && (reagentId === "mcpba" || isPeroxyacid(reagent?.graph))) product = epoxidizeAlkene(starting);
  if (!product && reagentId === "jones") product = jonesOxidation(starting);
  if (!product && ["mesylate", "tosylate"].includes(reagentId)) product = formSulfonateEster(starting, reagentId, { hasBase: mainReagentIds.some((id) => ["pyridine", "et3n"].includes(id)) });
  if (!product && ["swern", "pcc"].includes(reagentId)) product = oxidizeAlcohol(starting, reagentId);
  if (!product && ["o3-zn", "o3-h2o2"].includes(reagentId)) product = ozonolyzeAlkene(starting, reagentId);
  return hasAcidicWorkup && !acidCatalyzedWater && product && !product.skipAcidicWorkup ? applyAcidicWorkupToProduct(product) : product;
}

function incompatibleAcidBaseReagentMix(reagentIds) {
  const acids = reagentIds.filter((id) => ACID_REAGENTS.has(id));
  const bases = reagentIds.filter((id) => baseReagents[id]);
  if (!acids.length || !bases.length) return "";
  const acidNames = acids.map((id) => reagentDisplayName(id)).join(", ");
  const baseNames = bases.map((id) => reagentDisplayName(id)).join(", ");
  return `No reaction occurred: ${acidNames} and ${baseNames} are incompatible in the same arrow because the acid/base neutralization happens before the intended organic reaction. Use stepwise mode if the acid is meant to be a later workup.`;
}

function reagentDisplayName(id) {
  return reagents.find((item) => item.id === id)?.name || id;
}

function noReactionProduct(note) {
  return { noProduct: true, note };
}

function acidicWorkup(starting) {
  const graph = cloneGraph(starting.graph);
  const changed = applyAcidicWorkupToGraph(graph);
  if (!changed) return noReactionProduct("There is no basic site or anionic intermediate here for hydronium workup to protonate.");
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} after acidic workup`,
    functionalClass: inferMolecule(graph).functionalClass,
    note: "Hydronium workup protonates the anionic intermediate and removes the spectator counterion."
  });
}

function acidicProtonationReaction(starting, reagentId) {
  const graph = cloneGraph(starting.graph);
  const changed = applyAcidicWorkupToGraph(graph);
  if (!changed) return null;
  const acidName = {
    hbr: "hydrobromic acid",
    hcl: "hydrochloric acid",
    h2so4: "sulfuric acid",
    "h2o-h2so4": "aqueous sulfuric acid",
    tsoh: "p-toluenesulfonic acid",
    h3o: "hydronium"
  }[reagentId] || "acid";
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} protonated product`,
    functionalClass: inferMolecule(graph).functionalClass,
    note: `${acidName} protonates the most basic available site. Amines form ammonium ions; anionic intermediates are neutralized.`
  });
}

function hasAcidProtonationTarget(graph) {
  if (!graph) return false;
  if (findEnolateCenter(graph)) return true;
  if (graph.atoms.some((atom) => atom.charge < 0 && !["Na", "Li", "K", "Mg", "Cu"].includes(atom.element))) return true;
  return Boolean(findBasicAmine(graph));
}

function applyAcidicWorkupToProduct(product) {
  if (product?.svg === "composite" && product.products?.length) {
    const products = product.products.map((part) => applyAcidicWorkupToProduct(part));
    const changed = products.some((part, index) => part !== product.products[index] || graphKey(part.graph) !== graphKey(product.products[index].graph));
    if (!changed) return product;
    return annotateMolecule({
      id: createId(),
      name: product.name.replace(/ alkoxide/gi, "").replace(/reduction mixture/i, "reduction mixture alcohol").trim(),
      formula: products[0].formula,
      functionalClass: products[0].functionalClass,
      svg: "composite",
      products,
      tags: [...new Set(products.flatMap((part) => part.tags || []))],
      functionalGroups: products[0].functionalGroups || [],
      pKaSites: products[0].pKaSites || [],
      note: `${product.note} Acidic workup protonates the alkoxide products and removes spectator counterions.`
    });
  }
  if (!product?.graph) return product;
  const graph = cloneGraph(product.graph);
  const changed = applyAcidicWorkupToGraph(graph);
  if (!changed) return product;
  return annotateGraphProduct({
    starting: product,
    graph,
    name: product.name.replace(/ alkoxide/i, "").replace(/ lithium enolate/i, " carbonyl").trim(),
    functionalClass: inferMolecule(graph).functionalClass,
    note: `${product.note} Acidic workup protonates the anion and removes the spectator counterion.`
  });
}

function applyAcidicWorkupToGraph(graph) {
  let changed = false;
  const enolate = findEnolateCenter(graph);
  if (enolate) {
    restoreEnolateCarbonyl(enolate, graph);
    changed = true;
  }
  graph.atoms.forEach((atom) => {
    if (atom.charge < 0) {
      atom.charge = 0;
      changed = true;
    }
  });
  const amine = findBasicAmine(graph);
  if (amine) {
    amine.charge = 1;
    changed = true;
  }
  if (changed) removeCounterIonsIfNeutral(graph);
  return changed;
}

function acidBaseReaction(starting, reagentId, equivalents = 1) {
  const base = baseReagents[reagentId];
  if (!base) return null;
  const ambiguous = ambiguousAlphaDeprotonationProduct(starting, base, equivalents);
  if (ambiguous) return ambiguous;
  const graph = cloneGraph(starting.graph);
  const changedSites = [];
  for (let index = 0; index < equivalents; index += 1) {
    const site = bestAcidicSite(graph, base);
    if (!site) break;
    changedSites.push(site);
    if (site.type === "carboxylic acid") {
      site.acid.singleO.charge = -1;
      normalizeCarboxylateGeometry(graph, site.acid);
      addCounterIon(graph, site.acid.singleO, base.counterIon);
      graph.selectedAtomId = site.acid.singleO.id;
    } else if (site.type === "alcohol") {
      site.oxygen.charge = -1;
      addCounterIon(graph, site.oxygen, base.counterIon);
      graph.selectedAtomId = site.oxygen.id;
    } else if (site.type === "thiol") {
      site.sulfur.charge = -1;
      addCounterIon(graph, site.sulfur, base.counterIon);
      graph.selectedAtomId = site.sulfur.id;
    } else if (site.type === "carbonyl alpha-H") {
      applyAlphaDeprotonation(graph, site.enolizable, base);
    } else if (site.type === "terminal alkyne") {
      site.atom.charge = -1;
      addCounterIon(graph, site.atom, base.counterIon);
      graph.selectedAtomId = site.atom.id;
    }
  }
  if (!changedSites.length) return null;
  const labels = changedSites.map((site) => `${site.label}, pKa ${site.pKaLabel}`).join("; ");
  const product = annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} conjugate base`,
    note: `Acid-base reaction: ${equivalents} equivalent${equivalents === 1 ? "" : "s"} of ${base.name} deprotonate ${changedSites.length} acidic site${changedSites.length === 1 ? "" : "s"} (${labels}). ${base.note}`
  });
  product.functionalClass = changedSites[changedSites.length - 1]?.productClass || inferMolecule(graph).functionalClass;
  return product;
}

function proticQuenchByOrganometallic(starting, reagentId) {
  const reagent = organometallicReagents[reagentId];
  if (!reagent || !starting.graph) return null;
  const graph = cloneGraph(starting.graph);
  const site = acidicSites(graph)
    .filter((candidate) => candidate.type !== "carbonyl alpha-H")
    .sort((a, b) => a.pKa - b.pKa)[0];
  if (!site) return null;
  if (site.type === "carboxylic acid") {
    site.acid.singleO.charge = -1;
    normalizeCarboxylateGeometry(graph, site.acid);
    addCounterIon(graph, site.acid.singleO, reagent.counterIon);
    graph.selectedAtomId = site.acid.singleO.id;
  } else if (site.type === "alcohol") {
    site.oxygen.charge = -1;
    addCounterIon(graph, site.oxygen, reagent.counterIon);
    graph.selectedAtomId = site.oxygen.id;
  } else if (site.type === "thiol") {
    site.sulfur.charge = -1;
    addCounterIon(graph, site.sulfur, reagent.counterIon);
    graph.selectedAtomId = site.sulfur.id;
  } else if (site.type === "terminal alkyne") {
    site.atom.charge = -1;
    addCounterIon(graph, site.atom, reagent.counterIon);
    graph.selectedAtomId = site.atom.id;
  } else {
    return null;
  }
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} organometallic quench product`,
    functionalClass: inferMolecule(graph).functionalClass,
    note: `Acid-base reaction: ${reagent.name} is quenched by the ${site.label} (pKa ${site.pKaLabel}) before carbon-carbon bond formation can occur.`
  });
}

function reactOrganometallic(starting, reagentId) {
  const reagent = organometallicReagents[reagentId];
  if (!reagent || !starting.graph) return null;
  if (reagent.hardNucleophile) {
    return organometallicEsterDoubleAddition(starting, reagentId)
      || organometallicCarbonylAddition(starting, reagentId)
      || organometallicEpoxideOpening(starting, reagentId);
  }
  if (reagent.cuprate) {
    return organocuprateAcidChloride(starting, reagentId)
      || organocuprateConjugateAddition(starting, reagentId)
      || organocuprateEpoxideOpening(starting, reagentId)
      || organocuprateAlkylHalideCoupling(starting, reagentId);
  }
  return null;
}

function organolithiumCarboxylicAcidAcylation(starting, reagentId) {
  const reagent = organometallicReagents[reagentId];
  if (!reagent || !starting.graph) return null;
  const graph = cloneGraph(starting.graph);
  const acid = findCarboxylicAcid(graph);
  if (!acid) return null;
  removeAtom(graph, acid.singleO.id);
  const methyl = addMethylSubstituent(graph, acid.carbon, acid.doubleO);
  normalizeCarbonylGeometryFromCarbonNeighbors(graph, acid.carbon, acid.doubleO);
  graph.selectedAtomId = methyl.id;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} methyl ketone`,
    functionalClass: "ketone",
    note: `${reagent.name} is treated here as acylating a carboxylic acid derivative to give the ketone. Grignard reagents are instead quenched by the acid O-H in this app.`
  });
}

function organometallicEsterDoubleAddition(starting, reagentId) {
  const reagent = organometallicReagents[reagentId];
  const productA = organometallicEsterDoubleAdditionVariant(starting, reagentId, "");
  if (!productA) return null;
  if (!productA.createdStereocenter) return withoutInternalFlag(productA);
  const first = organometallicEsterDoubleAdditionVariant(starting, reagentId, "wedge");
  const second = organometallicEsterDoubleAdditionVariant(starting, reagentId, "dash");
  return annotateMolecule({
    id: createId(),
    name: `${starting.name} racemic ester double-addition mixture`,
    formula: first.formula,
    functionalClass: first.functionalClass,
    svg: "composite",
    products: [withoutInternalFlag(first), withoutInternalFlag(second)],
    tags: [...new Set([...(first.tags || []), "racemic mixture"])],
    functionalGroups: first.functionalGroups || [],
    pKaSites: first.pKaSites || [],
    note: `${reagent.name} adds twice to the ester: the first addition expels the alkoxy group to a ketone, and the second addition gives a tertiary alkoxide. Add H3O+ workup to protonate it.`
  });
}

function organometallicEsterDoubleAdditionVariant(starting, reagentId, stereo = "") {
  const reagent = organometallicReagents[reagentId];
  const graph = cloneGraph(starting.graph);
  const ester = findEster(graph);
  if (!ester) return null;
  removeEsterAlkoxyGroup(graph, ester);
  ester.carbonylBond.order = "single";
  ester.carbonylBond.stereo = "";
  ester.doubleO.charge = -1;
  const firstMethyl = addMethylSubstituent(graph, ester.carbon, ester.doubleO);
  const secondMethyl = addMethylSubstituent(graph, ester.carbon, firstMethyl);
  normalizeTetrahedralAlkoxide(graph, ester.carbon, ester.doubleO, secondMethyl);
  const newBond = graph.bonds.find((bond) => sameBond(bond, ester.carbon.id, secondMethyl.id));
  const createdStereocenter = createsLikelyStereocenter(graph, ester.carbon.id);
  if (newBond && createdStereocenter && stereo) newBond.stereo = stereo;
  addCounterIon(graph, ester.doubleO, reagent.counterIon);
  graph.selectedAtomId = ester.doubleO.id;
  const product = annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} ester double-addition product`,
    functionalClass: "alkoxide",
    note: `${reagent.name} adds twice to the ester to give a tertiary alkoxide after alkoxy leaving-group loss. Add H3O+ workup to give the alcohol.`
  });
  product.createdStereocenter = createdStereocenter;
  return product;
}

function organometallicCarbonylAddition(starting, reagentId) {
  const reagent = organometallicReagents[reagentId];
  const productA = organometallicCarbonylAdditionVariant(starting, reagentId, "");
  if (!productA) return null;
  if (!productA.createdStereocenter) return withoutInternalFlag(productA);
  const productB = organometallicCarbonylAdditionVariant(starting, reagentId, "dash");
  const first = organometallicCarbonylAdditionVariant(starting, reagentId, "wedge");
  return annotateMolecule({
    id: createId(),
    name: `${starting.name} racemic organometallic addition mixture`,
    formula: first.formula,
    functionalClass: first.functionalClass,
    svg: "composite",
    products: [withoutInternalFlag(first), withoutInternalFlag(productB)],
    tags: [...new Set([...(first.tags || []), "racemic mixture"])],
    functionalGroups: first.functionalGroups || [],
    pKaSites: first.pKaSites || [],
    note: `${reagent.name} adds ${reagent.methylLabel} to the planar carbonyl from either face, so both alkoxide stereoisomers are shown when a new stereocenter forms. Add H3O+ workup to protonate the alkoxide.`
  });
}

function organometallicCarbonylAdditionVariant(starting, reagentId, stereo = "") {
  const reagent = organometallicReagents[reagentId];
  const graph = cloneGraph(starting.graph);
  const carbonyl = findReducibleCarbonyl(graph);
  if (!carbonyl) return null;
  if (carbonyl.type === "aldehyde") removeExplicitHydrogenOnCarbon(graph, carbonyl.carbon.id);
  carbonyl.bond.order = "single";
  carbonyl.bond.stereo = "";
  carbonyl.oxygen.charge = -1;
  const methyl = addMethylSubstituent(graph, carbonyl.carbon, carbonyl.oxygen);
  const methylBond = graph.bonds.find((bond) => sameBond(bond, carbonyl.carbon.id, methyl.id));
  normalizeTetrahedralAlkoxide(graph, carbonyl.carbon, carbonyl.oxygen, methyl);
  const createdStereocenter = createsLikelyStereocenter(graph, carbonyl.carbon.id);
  if (methylBond && createdStereocenter && stereo) methylBond.stereo = stereo;
  addCounterIon(graph, carbonyl.oxygen, reagent.counterIon);
  graph.selectedAtomId = carbonyl.oxygen.id;
  const carbonNeighbors = carbonNeighborCount(graph, carbonyl.carbon.id);
  const alcoholClass = carbonNeighbors >= 3 ? "tertiary alkoxide" : carbonNeighbors === 2 ? "secondary alkoxide" : "primary alkoxide";
  const product = annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} ${reagent.methylLabel} addition product`,
    functionalClass: "alkoxide",
    note: `${reagent.name} adds ${reagent.methylLabel} to the ${carbonyl.type} carbonyl, forming a new C-C bond and a ${alcoholClass}. Add H3O+ workup to give the alcohol.`
  });
  product.createdStereocenter = createdStereocenter;
  return product;
}

function organometallicEpoxideOpening(starting, reagentId) {
  const reagent = organometallicReagents[reagentId];
  return epoxideOpeningByCarbonNucleophile(starting, reagent, `${reagent.name} opens epoxides at the less substituted carbon, forming an alkoxide. Add H3O+ workup to protonate the alcohol.`);
}

function organocuprateEpoxideOpening(starting, reagentId) {
  const reagent = organometallicReagents[reagentId];
  return epoxideOpeningByCarbonNucleophile(starting, reagent, "Organocuprates open epoxides at the less substituted carbon with inversion at the attacked carbon, giving an alkoxide.");
}

function epoxideOpeningByCarbonNucleophile(starting, reagent, note) {
  const graph = cloneGraph(starting.graph);
  const epoxide = findEpoxide(graph);
  if (!epoxide) return null;
  const leftSubstitution = epoxideCarbonSubstitution(graph, epoxide.left.id, epoxide.right.id);
  const rightSubstitution = epoxideCarbonSubstitution(graph, epoxide.right.id, epoxide.left.id);
  const attackCarbon = leftSubstitution <= rightSubstitution ? epoxide.left : epoxide.right;
  const oxygenCarbon = attackCarbon.id === epoxide.left.id ? epoxide.right : epoxide.left;
  const brokenBond = graph.bonds.find((bond) => sameBond(bond, epoxide.oxygen.id, attackCarbon.id));
  graph.bonds = graph.bonds.filter((bond) => bond.id !== brokenBond?.id);
  epoxide.oxygen.charge = -1;
  normalizeOpenedEpoxideAlcoholGeometry(graph, epoxide.oxygen, oxygenCarbon, attackCarbon);
  const methyl = addMethylSubstituent(graph, attackCarbon, oxygenCarbon);
  const methylBond = graph.bonds.find((bond) => sameBond(bond, attackCarbon.id, methyl.id));
  if (methylBond && createsLikelyStereocenter(graph, attackCarbon.id)) methylBond.stereo = "dash";
  const oxygenBond = graph.bonds.find((bond) => sameBond(bond, epoxide.oxygen.id, oxygenCarbon.id));
  if (oxygenBond && createsLikelyStereocenter(graph, oxygenCarbon.id)) oxygenBond.stereo = "wedge";
  addCounterIon(graph, epoxide.oxygen, reagent.counterIon);
  graph.selectedAtomId = epoxide.oxygen.id;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} epoxide methylation product`,
    functionalClass: "alkoxide",
    note
  });
}

function organocuprateAcidChloride(starting, reagentId) {
  const reagent = organometallicReagents[reagentId];
  const graph = cloneGraph(starting.graph);
  const acyl = findAcidChloride(graph);
  if (!acyl) return null;
  removeAtom(graph, acyl.chlorine.id);
  const methyl = addMethylSubstituent(graph, acyl.carbon, acyl.doubleO);
  normalizeCarbonylGeometryFromCarbonNeighbors(graph, acyl.carbon, acyl.doubleO);
  graph.selectedAtomId = methyl.id;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} methyl ketone`,
    functionalClass: "ketone",
    note: `${reagent.name} reacts with acid chlorides by acyl substitution, replacing chloride with methyl and stopping at the ketone.`
  });
}

function organocuprateAlkylHalideCoupling(starting, reagentId) {
  const reagent = organometallicReagents[reagentId];
  const graph = cloneGraph(starting.graph);
  const electrophile = findPrimaryAlkylHalide(graph);
  if (!electrophile) return null;
  removeBranchesFromAtom(graph, electrophile.atom.id, electrophile.carbon.id);
  removeAtom(graph, electrophile.atom.id);
  const methyl = addMethylSubstituent(graph, electrophile.carbon, carbonNeighborForAlkylCarbon(graph, electrophile.carbon.id));
  graph.selectedAtomId = methyl.id;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} Corey-House coupling product`,
    functionalClass: inferMolecule(graph).functionalClass,
    note: `${reagent.name} couples with primary alkyl halides, replacing the halide with a methyl group to form a new C-C bond.`
  });
}

function organocuprateConjugateAddition(starting, reagentId) {
  const reagent = organometallicReagents[reagentId];
  const graph = cloneGraph(starting.graph);
  const enone = findEnone(graph);
  if (!enone) return null;
  enone.alkeneBond.order = "single";
  const methyl = addMethylSubstituent(graph, enone.beta, enone.alpha);
  normalizeCarbonylGeometryFromCarbonNeighbors(graph, enone.carbonylCarbon, enone.oxygen);
  graph.selectedAtomId = methyl.id;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} conjugate addition product`,
    functionalClass: inferMolecule(graph).functionalClass,
    note: `${reagent.name} is a soft carbon nucleophile, so it performs 1,4-conjugate addition to the enone beta carbon and the product is shown after proton transfer back to the ketone.`
  });
}

function addMethylSubstituent(graph, atom, referenceAtom = null) {
  const position = referenceAtom
    ? trigonalSubstituentPosition(graph, atom, referenceAtom)
    : tetrahedralSubstituentPosition(graph, atom);
  const methyl = { id: createId(), element: "C", x: position.x, y: position.y };
  graph.atoms.push(methyl);
  graph.bonds.push({ id: createId(), from: atom.id, to: methyl.id, order: "single" });
  return methyl;
}

function carbonNeighborForAlkylCarbon(graph, carbonId) {
  return carbonNeighbors(graph, carbonId).map((id) => atomById(graph, id)).find(Boolean) || null;
}

function findEnone(graph) {
  for (const carbonylCarbon of graph.atoms.filter((atom) => atom.element === "C")) {
    const carbonyl = bondsForAtom(graph, carbonylCarbon.id)
      .map((bond) => ({ bond, atom: otherAtom(graph, bond, carbonylCarbon.id) }))
      .find((item) => item.bond.order === "double" && item.atom?.element === "O");
    if (!carbonyl) continue;
    const alphaCandidates = bondsForAtom(graph, carbonylCarbon.id)
      .map((bond) => ({ bond, atom: otherAtom(graph, bond, carbonylCarbon.id) }))
      .filter((item) => item.bond.order === "single" && item.atom?.element === "C");
    for (const alphaCandidate of alphaCandidates) {
      const alkene = bondsForAtom(graph, alphaCandidate.atom.id)
        .map((bond) => ({ bond, atom: otherAtom(graph, bond, alphaCandidate.atom.id) }))
        .find((item) => item.atom?.element === "C"
          && item.atom.id !== carbonylCarbon.id
          && item.bond.order === "double"
          && bothElements(graph, item.bond, "C", "C")
          && !isAromaticLikeBond(graph, item.bond));
      if (!alkene) continue;
      return {
        carbonylCarbon,
        oxygen: carbonyl.atom,
        carbonylBond: carbonyl.bond,
        alpha: alphaCandidate.atom,
        alphaBond: alphaCandidate.bond,
        beta: alkene.atom,
        alkeneBond: alkene.bond
      };
    }
  }
  return null;
}

function ambiguousAlphaDeprotonationProduct(starting, base, equivalents = 1) {
  if (equivalents !== 1 || !starting?.graph) return null;
  const sites = acidicSites(starting.graph)
    .filter((site) => canBaseDeprotonate(site, base))
    .sort((a, b) => a.pKa - b.pKa);
  if (!sites.length) return null;
  const bestPka = sites[0].pKa;
  const tiedBest = sites.filter((site) => Math.abs(site.pKa - bestPka) < 0.2);
  if (tiedBest.some((site) => site.type !== "carbonyl alpha-H")) return null;
  const distinctAlphaSites = uniqueAlphaDeprotonationSites(starting.graph, tiedBest);
  if (distinctAlphaSites.length < 2) return null;
  const products = distinctAlphaSites.map((site, index) => alphaDeprotonationVariant(starting, base, site, index + 1));
  return annotateMolecule({
    id: createId(),
    name: `${starting.name} regioisomeric enolate set`,
    formula: products[0].formula,
    functionalClass: "enolate",
    svg: "composite",
    products,
    tags: [...new Set([...(products[0].tags || []), "regioisomeric enolates"])],
    functionalGroups: products[0].functionalGroups || [],
    pKaSites: products[0].pKaSites || [],
    note: `${base.name} can remove either of these similarly acidic alpha protons, giving regioisomeric enolates. Pick the enolate you want to carry forward.`
  });
}

function uniqueAlphaDeprotonationSites(graph, sites) {
  const seen = new Set();
  const unique = [];
  sites.forEach((site) => {
    const key = alphaSiteEnvironmentKey(graph, site.enolizable);
    if (seen.has(key)) return;
    seen.add(key);
    unique.push(site);
  });
  return unique;
}

function alphaSiteEnvironmentKey(graph, enolizable) {
  const branchIds = carbonNeighbors(graph, enolizable.alpha.id)
    .filter((id) => id !== enolizable.carbon.id)
    .flatMap((id) => [...collectCovalentSubtree(graph, id, enolizable.alpha.id)])
    .sort();
  const branchElements = branchIds
    .map((id) => atomById(graph, id)?.element || "")
    .sort()
    .join("");
  const branchCarbonCount = branchIds.filter((id) => atomById(graph, id)?.element === "C").length;
  const alphaSubstitution = carbonNeighborCount(graph, enolizable.alpha.id) - 1;
  return `${enolizable.type}|sub:${alphaSubstitution}|c:${branchCarbonCount}|${branchElements}`;
}

function alphaDeprotonationVariant(starting, base, site, index) {
  const graph = cloneGraph(starting.graph);
  const enolizable = findEnolizableCarbonylSites(graph)
    .find((candidate) => candidate.carbon.id === site.enolizable.carbon.id && candidate.alpha.id === site.enolizable.alpha.id);
  applyAlphaDeprotonation(graph, enolizable, base);
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} lithium enolate ${index}`,
    functionalClass: "enolate",
    note: `${base.name} deprotonates this alpha position to form one possible lithium enolate. The other regioisomeric enolate is available in the product dropdown.`
  });
}

function applyAlphaDeprotonation(graph, enolizable, base) {
  enolizable.carbonylBond.order = "single";
  enolizable.oxygen.charge = -1;
  enolizable.alphaBond.order = "double";
  addCounterIon(graph, enolizable.oxygen, base.counterIon);
  graph.selectedAtomId = enolizable.oxygen.id;
}

function bestAcidicSite(graph, base) {
  return acidicSites(graph)
    .filter((site) => canBaseDeprotonate(site, base))
    .sort((a, b) => a.pKa - b.pKa)[0] || null;
}

function canBaseDeprotonate(site, base) {
  return base.conjugateAcidPka >= site.pKa + 0.5;
}

function acidicSites(graph) {
  const sites = [];
  const acid = findCarboxylicAcid(graph);
  if (acid) {
    sites.push({
      type: "carboxylic acid",
      label: "carboxylic acid O-H",
      pKa: 4.8,
      pKaLabel: "~4.8",
      productClass: "carboxylate",
      acid
    });
  }
  findAlcoholAcidSites(graph).forEach((site) => {
    sites.push({
      type: "alcohol",
      label: `${site.carbonNeighbors >= 3 ? "tertiary" : site.carbonNeighbors === 2 ? "secondary" : "primary"} alcohol O-H`,
      pKa: site.carbonNeighbors >= 3 ? 18 : 16,
      pKaLabel: site.carbonNeighbors >= 3 ? "~18" : "~16",
      productClass: "alkoxide",
      oxygen: site.oxygen,
      carbon: site.carbon,
      carbonNeighbors: site.carbonNeighbors
    });
  });
  findThiolAcidSites(graph).forEach((site) => {
    sites.push({
      type: "thiol",
      label: "thiol S-H",
      pKa: 10.5,
      pKaLabel: "~10",
      productClass: "thiolate",
      sulfur: site.sulfur,
      carbon: site.carbon
    });
  });
  findEnolizableCarbonylSites(graph).forEach((enolizable) => {
    const pKa = enolizable.type === "ester" ? 25 : 20;
    sites.push({
      type: "carbonyl alpha-H",
      label: `${enolizable.type || "carbonyl"} alpha-H`,
      pKa,
      pKaLabel: `~${pKa}`,
      productClass: "enolate",
      enolizable
    });
  });
  const terminalAlkyne = findTerminalAlkyneCarbon(graph);
  if (terminalAlkyne) {
    sites.push({
      type: "terminal alkyne",
      label: "terminal alkyne C-H",
      pKa: 25,
      pKaLabel: "~25",
      productClass: "acetylide",
      atom: terminalAlkyne
    });
  }
  return sites;
}

function findAlcoholAcidSites(graph) {
  return graph.atoms
    .filter((atom) => atom.element === "O" && !atom.charge)
    .map((oxygen) => {
      const bonds = bondsForAtom(graph, oxygen.id);
      if (bonds.length !== 1 || bonds[0].order !== "single") return null;
      if (implicitHydrogenCount(graph, oxygen.id) <= 0) return null;
      const carbon = otherAtom(graph, bonds[0], oxygen.id);
      if (!carbon || carbon.element !== "C" || carbonylOxygen(graph, carbon.id)) return null;
      return { oxygen, carbon, carbonNeighbors: carbonNeighborCount(graph, carbon.id) };
    })
    .filter(Boolean);
}

function findThiolAcidSites(graph) {
  return graph.atoms
    .filter((atom) => atom.element === "S" && !atom.charge)
    .map((sulfur) => {
      if (implicitHydrogenCount(graph, sulfur.id) <= 0) return null;
      const bonds = bondsForAtom(graph, sulfur.id);
      if (bonds.length !== 1 || bonds[0].order !== "single") return null;
      const carbon = otherAtom(graph, bonds[0], sulfur.id);
      if (!carbon || carbon.element !== "C") return null;
      return { sulfur, carbon };
    })
    .filter(Boolean);
}

function findBasicAmine(graph) {
  return graph.atoms.find((nitrogen) => {
    if (nitrogen.element !== "N" || nitrogen.charge) return false;
    if (isAmideNitrogen(graph, nitrogen.id)) return false;
    if (explicitBondCount(graph, nitrogen.id) >= 4) return false;
    const bonds = bondsForAtom(graph, nitrogen.id);
    if (!bonds.length) return true;
    return bonds.some((bond) => {
      const attached = otherAtom(graph, bond, nitrogen.id);
      return ["C", "H"].includes(attached?.element);
    });
  });
}

function findTerminalAlkyneCarbon(graph) {
  for (const bond of graph.bonds.filter((item) => item.order === "triple" && bothElements(graph, item, "C", "C"))) {
    const first = atomById(graph, bond.from);
    const second = atomById(graph, bond.to);
    if (implicitHydrogenCount(graph, first.id) > 0) return first;
    if (implicitHydrogenCount(graph, second.id) > 0) return second;
  }
  return null;
}

function reactAcidChloride(starting, reagentId, options = {}) {
  if (!["h2o", "naoh", "meoh", "etoh", "naoet", "nh3", "meNH2", "lialh4"].includes(reagentId)) return null;
  const acyl = findAcidChloride(starting.graph);
  if (!acyl) return null;
  if (reagentId === "lialh4") return reduceAcidChlorideToAlcohol(starting, acyl);
  if (["meoh", "etoh"].includes(reagentId) && !options.hasBase && !options.assumeExcess) {
    return noReactionProduct("Acid chloride acylation by a neutral alcohol needs a base such as pyridine/triethylamine or excess alcohol to neutralize HCl.");
  }
  if (reagentId === "meNH2" && options.equivalents < 2 && !options.assumeExcess && !options.hasBase) {
    return noReactionProduct("Acid chloride acylation by a primary amine needs at least 2 equivalents or another base: one amine attacks and another neutralizes HCl.");
  }

  const graph = cloneGraph(starting.graph);
  const productAcyl = findAcidChloride(graph);
  if (!productAcyl) return null;
  const reagentNames = {
    h2o: "water",
    naoh: "sodium hydroxide",
    meoh: "methanol",
    etoh: "ethanol",
    naoet: "sodium ethoxide",
    nh3: "ammonia",
    meNH2: "methylamine"
  };
  const productClasses = {
    h2o: "carboxylic acid",
    naoh: "carboxylate",
    meoh: "ester",
    etoh: "ester",
    naoet: "ester",
    nh3: "amide",
    meNH2: "amide"
  };

  productAcyl.chlorine.element = ["nh3", "meNH2"].includes(reagentId) ? "N" : "O";
  productAcyl.chlorine.charge = reagentId === "naoh" ? -1 : 0;
  removeBranchesFromAtom(graph, productAcyl.chlorine.id, productAcyl.carbon.id);
  if (reagentId === "meoh") attachAlkylToHeteroAtom(graph, productAcyl.chlorine, 1);
  if (["etoh", "naoet"].includes(reagentId)) attachAlkylToHeteroAtom(graph, productAcyl.chlorine, 2);
  if (reagentId === "meNH2") attachAlkylToHeteroAtom(graph, productAcyl.chlorine, 1);
  normalizeAcylSubstitutionGeometry(graph, {
    carbon: productAcyl.carbon,
    doubleO: productAcyl.doubleO,
    substituent: productAcyl.chlorine
  });
  if (reagentId === "naoh") addCounterIon(graph, productAcyl.chlorine, "Na");
  graph.selectedAtomId = productAcyl.chlorine.id;
  const product = annotateGraphProduct({
    starting,
    graph,
    name: acidChlorideProductName(starting.graph, reagentId),
    functionalClass: productClasses[reagentId],
    note: `Nucleophilic acyl substitution: ${reagentNames[reagentId]} replaces chloride on the acid chloride to form a ${productClasses[reagentId]}.${reagentId === "nh3" ? (options.hasBase ? " Pyridine/triethylamine can deprotonate the acylated ammonia intermediate and neutralize HCl." : " In exam-style notation, NH3 is treated as ammonia reagent/solution; excess ammonia neutralizes HCl to ammonium chloride.") : reagentId === "meNH2" ? " A second equivalent of amine or another base neutralizes HCl." : ""}`
  });
  return product;
}

function esterifyCarboxylicAcid(starting, reagentId, options = {}) {
  const nucleophile = oxygenNucleophileInfo(reagentId, options.reagent);
  if (!options.hasAcid || !nucleophile?.isAlcohol) return null;
  if (!options.assumeExcess && options.equivalents < 1) return null;
  const graph = cloneGraph(starting.graph);
  const acid = findCarboxylicAcid(graph);
  if (!acid) return null;
  acid.singleO.charge = 0;
  removeBranchesFromAtom(graph, acid.singleO.id, acid.carbon.id);
  attachNucleophileGroupToHetero(graph, acid.singleO, nucleophile);
  normalizeAcylSubstitutionGeometry(graph, {
    carbon: acid.carbon,
    doubleO: acid.doubleO,
    substituent: acid.singleO
  });
  graph.selectedAtomId = acid.singleO.id;
  const product = annotateGraphProduct({
    starting,
    graph,
    name: acidChlorideProductName(starting.graph, reagentId),
    functionalClass: "ester",
    note: `Fischer esterification: under acid catalysis, ${nucleophile.name} converts the carboxylic acid to an ester and releases water.`
  });
  product.sideProducts = [waterSideProduct()];
  product.skipAcidicWorkup = true;
  return product;
}

function reactAcidAnhydride(starting, reagentId, reagent = null) {
  if (!starting.graph) return null;
  const anhydride = findAcidAnhydride(starting.graph);
  if (!anhydride) return null;
  const oxygenNucleophile = oxygenNucleophileInfo(reagentId, reagent);
  const nitrogenNucleophile = nitrogenNucleophileInfo(reagentId, reagent);
  if (!oxygenNucleophile && !nitrogenNucleophile) return null;
  const graph = cloneGraph(starting.graph);
  const productAnhydride = findAcidAnhydride(graph);
  if (!productAnhydride) return null;
  const productSubstituent = productAnhydride.bridgeO;
  removeBranchesFromAtom(graph, productSubstituent.id, productAnhydride.carbon.id);
  productSubstituent.charge = reagentId === "naoh" ? -1 : 0;
  productSubstituent.element = nitrogenNucleophile ? "N" : "O";
  if (oxygenNucleophile) attachNucleophileGroupToHetero(graph, productSubstituent, oxygenNucleophile);
  if (nitrogenNucleophile) attachNucleophileGroupToHetero(graph, productSubstituent, nitrogenNucleophile);
  normalizeAcylSubstitutionGeometry(graph, {
    carbon: productAnhydride.carbon,
    doubleO: productAnhydride.doubleO,
    substituent: productSubstituent
  });
  if (reagentId === "naoh") addCounterIon(graph, productSubstituent, "Na");
  graph.selectedAtomId = productSubstituent.id;
  const productClass = nitrogenNucleophile ? "amide" : reagentId === "h2o" ? "carboxylic acid" : reagentId === "naoh" ? "carboxylate" : "ester";
  const product = annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} ${productClass} product`,
    functionalClass: productClass,
    note: `Nucleophilic acyl substitution: ${oxygenNucleophile?.name || nitrogenNucleophile?.name} opens the acid anhydride to form a ${productClass} and a carboxylic acid side product. Acid anhydrides are reactive enough for this acyl transfer; pyridine or DMAP is often used to accelerate the reaction or trap acid, but an acid catalyst is not required the way it is for Fischer esterification of a carboxylic acid.`
  });
  product.sideProducts = [carboxylicAcidSideProductFromAnhydride(starting.graph)];
  return product;
}

function oxygenNucleophileInfo(reagentId, reagent = null) {
  if (reagentId === "h2o") return { name: "water", isAlcohol: false, type: "water" };
  if (reagentId === "naoh") return { name: "hydroxide", isAlcohol: false, type: "hydroxide" };
  if (reagentId === "meoh") return { name: "methanol", isAlcohol: true, carbonCount: 1 };
  if (reagentId === "etoh") return { name: "ethanol", isAlcohol: true, carbonCount: 2 };
  if (reagentId === "naoet") return { name: "sodium ethoxide", isAlcohol: true, carbonCount: 2 };
  if (!reagent?.graph) return null;
  const alcohol = findAlcoholAcidSites(reagent.graph)[0];
  if (!alcohol) return null;
  return {
    name: reagent.name || "the alcohol",
    isAlcohol: true,
    sourceGraph: reagent.graph,
    heteroId: alcohol.oxygen.id,
    rootId: alcohol.carbon.id
  };
}

function nitrogenNucleophileInfo(reagentId, reagent = null) {
  if (reagentId === "nh3") return { name: "ammonia" };
  if (reagentId === "meNH2") return { name: "methylamine", carbonCount: 1 };
  if (!reagent?.graph || !reagent.functionalGroups?.includes("amine")) return null;
  const nitrogen = findBasicAmine(reagent.graph);
  if (!nitrogen) return null;
  const root = bondsForAtom(reagent.graph, nitrogen.id).map((bond) => otherAtom(reagent.graph, bond, nitrogen.id)).find((atom) => atom?.element === "C");
  return {
    name: reagent.name || "the amine",
    sourceGraph: reagent.graph,
    heteroId: nitrogen.id,
    rootId: root?.id || null
  };
}

function attachNucleophileGroupToHetero(graph, heteroAtom, nucleophile) {
  if (!nucleophile) return;
  if (nucleophile.carbonCount) {
    attachAlkylToHeteroAtom(graph, heteroAtom, nucleophile.carbonCount);
    return;
  }
  if (nucleophile.sourceGraph && nucleophile.rootId && nucleophile.heteroId) {
    attachOrganicGroupFromHetero(graph, heteroAtom, nucleophile.sourceGraph, nucleophile.heteroId, nucleophile.rootId);
  }
}

function attachOrganicGroupFromHetero(targetGraph, targetHetero, sourceGraph, sourceHeteroId, sourceRootId) {
  const ids = collectBranchAtomIds(sourceGraph, sourceRootId, sourceHeteroId);
  if (!ids.length) return null;
  const subgraph = subgraphFromAtomIds(sourceGraph, ids);
  const sourceRootMapped = subgraph.atoms[ids.indexOf(sourceRootId)];
  const sourceReference = bondsForAtom(sourceGraph, sourceRootId)
    .map((bond) => otherAtom(sourceGraph, bond, sourceRootId))
    .find((atom) => atom && atom.id !== sourceHeteroId);
  const sourceReferenceMapped = sourceReference ? subgraph.atoms[ids.indexOf(sourceReference.id)] : null;
  const merged = mergeGraphForNewBond(targetGraph, subgraph, sourceRootMapped.id, targetHetero, {
    referenceId: sourceReferenceMapped?.id,
    referenceMode: "chain",
    preferredNeighbor: carbonNeighborForHeteroAtom(targetGraph, targetHetero)
  });
  const root = atomById(targetGraph, merged.idMap[sourceRootMapped.id]);
  targetGraph.bonds.push({ id: createId(), from: targetHetero.id, to: root.id, order: "single" });
  return root;
}

function collectBranchAtomIds(graph, rootId, stopId) {
  const ids = [];
  const seen = new Set();
  const visit = (currentId, previousId) => {
    if (seen.has(currentId)) return;
    seen.add(currentId);
    ids.push(currentId);
    bondsForAtom(graph, currentId)
      .map((bond) => otherAtom(graph, bond, currentId))
      .filter((atom) => atom && atom.id !== previousId && atom.id !== stopId)
      .forEach((atom) => visit(atom.id, currentId));
  };
  visit(rootId, stopId);
  return ids;
}

function reactCarbonylAcetalImineChemistry(starting, reagentId, reagent = null, options = {}) {
  if (!starting.graph) return null;
  if (options.hasAcid && ["h2o", "h2o-h2so4"].includes(reagentId)) {
    const hydrolysis = hydrolyzeAcetalOrImine(starting);
    if (hydrolysis) return hydrolysis;
  }
  if (options.hasAcid) {
    const hemiToAcetal = convertHemiacetalToAcetal(starting, reagentId, reagent);
    if (hemiToAcetal) return hemiToAcetal;
  }
  const nucleophile = carbonylCondensationNucleophile(reagentId, reagent);
  if (!nucleophile) return null;
  const carbonyl = findReducibleCarbonyl(starting.graph);
  if (!carbonyl) return null;
  if (["alcohol", "thiol"].includes(nucleophile.kind)) {
    if (!options.hasAcid) return noReactionProduct("Acetal/thioacetal formation from a carbonyl and alcohol or thiol requires acid catalysis in this rule set.");
    return formAcetalKetalOrThioWithHemiIntermediate(starting, carbonyl, nucleophile);
  }
  if (nucleophile.kind === "amine") {
    if (!options.hasAcid) return noReactionProduct("Imine formation from an aldehyde or ketone and ammonia/amine requires acid catalysis in this rule set.");
    return formImine(starting, carbonyl, nucleophile);
  }
  return null;
}

function formAcetalKetalOrThioWithHemiIntermediate(starting, carbonyl, nucleophile) {
  const hemi = formHemiacetalHemiketalOrThioVariant(starting, carbonyl, nucleophile);
  if (!hemi) return null;
  const full = convertHemiacetalToAcetal(hemi, "", null) || convertHemiacetalToAcetal(hemi, starting.id, starting) || formAcetalKetalOrThioVariant(starting, carbonyl, nucleophile);
  if (!full) return hemi;
  full.intermediates = [mainProductOnly(hemi)];
  full.note = `${full.note} The hemiacetal/hemiketal intermediate is shown under the product to make the pathway visible.`;
  return full;
}

function convertHemiacetalToAcetal(starting, reagentId, reagent = null) {
  const center = findHemiacetalConversionCenter(starting.graph);
  if (!center) return null;
  const nucleophile = carbonylCondensationNucleophile(reagentId, reagent);
  const graph = cloneGraph(starting.graph);
  const productCenter = atomById(graph, center.carbon.id);
  const centerHydroxy = atomById(graph, center.hydroxy.id);
  const centerAlkoxy = atomById(graph, center.alkoxy.id);
  const internalHydroxy = center.internalHydroxy ? atomById(graph, center.internalHydroxy.id) : null;
  removeBranchesFromAtom(graph, centerHydroxy.id, productCenter.id);
  removeAtom(graph, centerHydroxy.id);

  let newHetero = null;
  if (internalHydroxy && (!nucleophile || ACID_REAGENTS.has(reagentId))) {
    graph.bonds.push({ id: createId(), from: productCenter.id, to: internalHydroxy.id, order: "single" });
    newHetero = internalHydroxy;
  } else if (nucleophile && ["alcohol", "thiol"].includes(nucleophile.kind)) {
    newHetero = addHeteroSubstituentToTetrahedralCarbon(graph, productCenter, centerAlkoxy, nucleophile.kind === "thiol" ? "S" : "O");
    attachCondensationSubstituent(graph, newHetero, nucleophile);
  } else {
    return null;
  }

  normalizePairedAcetalHeteroGeometry(graph, productCenter, centerAlkoxy, newHetero);
  normalizeAcetalRings(graph);
  graph.selectedAtomId = newHetero.id;
  const productClass = carbonNeighborCount(graph, productCenter.id) >= 2
    ? (newHetero.element === "S" || centerAlkoxy.element === "S" ? "thioketal" : "ketal")
    : (newHetero.element === "S" || centerAlkoxy.element === "S" ? "thioacetal" : "acetal");
  const product = annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} ${productClass}`,
    functionalClass: productClass,
    note: `Acid catalysis converts the hemi${productClass.includes("ketal") ? "ketal" : "acetal"} into a ${productClass}: the center OH leaves as water and another alcohol/thiol oxygen or sulfur forms the second acetal bond.`
  });
  product.sideProducts = [waterSideProduct()];
  product.skipAcidicWorkup = true;
  return product;
}

function findHemiacetalConversionCenter(graph) {
  for (const carbon of graph.atoms.filter((atom) => atom.element === "C" && !carbonylOxygen(graph, atom.id))) {
    const heteros = bondsForAtom(graph, carbon.id)
      .filter((bond) => bond.order === "single")
      .map((bond) => otherAtom(graph, bond, carbon.id))
      .filter((atom) => ["O", "S"].includes(atom?.element));
    const hydroxy = heteros.find((atom) => !atom.charge && implicitHydrogenCount(graph, atom.id) > 0);
    const alkoxy = heteros.find((atom) => atom.id !== hydroxy?.id && (oxygenHasCarbonSubstituent(graph, atom.id, carbon.id) || sulfurHasCarbonSubstituent(graph, atom.id, carbon.id)));
    if (!hydroxy || !alkoxy) continue;
    const branchIds = bondsForAtom(graph, alkoxy.id)
      .map((bond) => otherAtom(graph, bond, alkoxy.id))
      .filter((atom) => atom && atom.id !== carbon.id)
      .flatMap((atom) => collectBranchAtomIds(graph, atom.id, alkoxy.id));
    const internalHydroxy = branchIds
      .map((id) => atomById(graph, id))
      .find((atom) => atom?.element === "O" && !atom.charge && implicitHydrogenCount(graph, atom.id) > 0);
    return { carbon, hydroxy, alkoxy, internalHydroxy };
  }
  return null;
}

function carbonylCondensationNucleophile(reagentId, reagent = null) {
  const builtIns = {
    meoh: { kind: "alcohol", label: "methanol", alkylCount: 1 },
    etoh: { kind: "alcohol", label: "ethanol", alkylCount: 2 },
    nh3: { kind: "amine", label: "ammonia", alkylCount: 0 },
    meNH2: { kind: "amine", label: "methylamine", alkylCount: 1 }
  };
  if (builtIns[reagentId]) return builtIns[reagentId];
  if (!reagent?.graph) return null;
  const alcohol = findAlcoholAcidSites(reagent.graph)[0];
  if (alcohol) {
    return {
      kind: "alcohol",
      label: reagent.name || "alcohol",
      alkylCount: Math.max(1, alkylChainLengthFromHetero(reagent.graph, alcohol.oxygen)),
      sourceGraph: reagent.graph,
      heteroId: alcohol.oxygen.id,
      rootId: alcohol.carbon.id
    };
  }
  const thiol = findThiolAcidSites(reagent.graph)[0];
  if (thiol) {
    return {
      kind: "thiol",
      label: reagent.name || "thiol",
      alkylCount: Math.max(1, alkylChainLengthFromHetero(reagent.graph, thiol.sulfur)),
      sourceGraph: reagent.graph,
      heteroId: thiol.sulfur.id,
      rootId: thiol.carbon.id
    };
  }
  const amine = findBasicAmine(reagent.graph);
  if (amine) {
    return {
      kind: "amine",
      label: reagent.name || "amine",
      alkylCount: Math.max(0, alkylChainLengthFromHetero(reagent.graph, amine))
    };
  }
  return null;
}

function formHemiacetalHemiketalOrThioVariant(starting, carbonyl, nucleophile) {
  const graph = cloneGraph(starting.graph);
  const target = findReducibleCarbonyl(graph);
  if (!target) return null;
  target.bond.order = "single";
  target.bond.stereo = "";
  target.oxygen.charge = 0;
  if (target.type === "aldehyde") removeExplicitHydrogenOnCarbon(graph, target.carbon.id);
  const element = nucleophile.kind === "thiol" ? "S" : "O";
  const hetero = addHeteroSubstituentToTetrahedralCarbon(graph, target.carbon, target.oxygen, element);
  attachCondensationSubstituent(graph, hetero, nucleophile);
  normalizePairedAcetalHeteroGeometry(graph, target.carbon, target.oxygen, hetero);
  const newHeteroBond = graph.bonds.find((bond) => sameBond(bond, target.carbon.id, hetero.id));
  graph.selectedAtomId = hetero.id;
  const productClass = nucleophile.kind === "thiol"
    ? (target.type === "ketone" ? "hemithioketal" : "hemithioacetal")
    : (target.type === "ketone" ? "hemiketal" : "hemiacetal");
  const groupLabel = nucleophile.kind === "thiol" ? "SR" : "OR";
  const note = `Acid-catalyzed addition of ${nucleophile.label} to the ${target.type} gives a ${productClass}: one OH and one ${groupLabel} group on the former carbonyl carbon.`;
  if (newHeteroBond) newHeteroBond.stereo = "";
  const product = annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} ${productClass}`,
    functionalClass: productClass,
    note
  });
  product.skipAcidicWorkup = true;
  return product;
}

function graphWithBondStereo(graph, sourceBond, stereo) {
  const copy = cloneGraph(graph);
  const bond = copy.bonds.find((item) => item.id === sourceBond.id || sameBond(item, sourceBond.from, sourceBond.to));
  if (bond) bond.stereo = stereo;
  return copy;
}

function attachCondensationSubstituent(graph, heteroAtom, nucleophile) {
  if (nucleophile.sourceGraph && nucleophile.rootId && nucleophile.heteroId) {
    attachOrganicGroupFromHetero(graph, heteroAtom, nucleophile.sourceGraph, nucleophile.heteroId, nucleophile.rootId);
    return;
  }
  if (nucleophile.alkylCount) attachAlkylToHeteroAtom(graph, heteroAtom, nucleophile.alkylCount);
}

function formAcetalKetalOrThioVariant(starting, carbonyl, nucleophile) {
  const graph = cloneGraph(starting.graph);
  const target = findReducibleCarbonyl(graph);
  if (!target) return null;
  target.bond.order = "single";
  target.bond.stereo = "";
  target.oxygen.charge = 0;
  if (target.type === "aldehyde") removeExplicitHydrogenOnCarbon(graph, target.carbon.id);
  const element = nucleophile.kind === "thiol" ? "S" : "O";
  if (element === "S") target.oxygen.element = "S";
  normalizePairedAcetalHeteroGeometry(graph, target.carbon, target.oxygen);
  const secondHetero = addHeteroSubstituentToTetrahedralCarbon(graph, target.carbon, target.oxygen, element);
  normalizePairedAcetalHeteroGeometry(graph, target.carbon, target.oxygen, secondHetero);
  attachCondensationSubstituent(graph, target.oxygen, nucleophile);
  attachCondensationSubstituent(graph, secondHetero, nucleophile);
  graph.selectedAtomId = secondHetero.id;
  const productClass = nucleophile.kind === "thiol"
    ? (target.type === "ketone" ? "thioketal" : "thioacetal")
    : (target.type === "ketone" ? "ketal" : "acetal");
  const product = annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} ${productClass}`,
    functionalClass: productClass,
    note: `With acid and excess ${nucleophile.label}, the partial addition product proceeds to the ${productClass}: two ${nucleophile.kind === "thiol" ? "SR" : "OR"} groups replace the carbonyl oxygen pattern.`
  });
  product.skipAcidicWorkup = true;
  product.sideProducts = [waterSideProduct()];
  return product;
}

function formHemiaminal(starting, carbonyl, nucleophile) {
  const graph = cloneGraph(starting.graph);
  const target = findReducibleCarbonyl(graph);
  if (!target) return null;
  target.bond.order = "single";
  target.bond.stereo = "";
  target.oxygen.charge = 0;
  normalizeReducedCarbonylAlcoholGeometry(graph, target.carbon, target.oxygen);
  const nitrogen = addHeteroSubstituentToTetrahedralCarbon(graph, target.carbon, target.oxygen, "N");
  if (nucleophile.alkylCount) attachAlkylToHeteroAtom(graph, nitrogen, nucleophile.alkylCount);
  graph.selectedAtomId = nitrogen.id;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} hemiaminal`,
    functionalClass: "hemiaminal",
    note: `${nucleophile.label} adds to the ${target.type} to give a hemiaminal intermediate with OH and NR groups on the former carbonyl carbon.`
  });
}

function formImine(starting, carbonyl, nucleophile) {
  const graph = cloneGraph(starting.graph);
  const target = findReducibleCarbonyl(graph);
  if (!target) return null;
  if (target.type === "aldehyde") removeExplicitHydrogenOnCarbon(graph, target.carbon.id);
  const oxygenId = target.oxygen.id;
  removeAtom(graph, oxygenId);
  const nitrogenPosition = carbonylOxygenReplacementPosition(starting.graph, carbonyl.carbon.id, carbonyl.oxygen.id);
  const nitrogen = { id: createId(), element: "N", x: nitrogenPosition.x, y: nitrogenPosition.y };
  graph.atoms.push(nitrogen);
  graph.bonds.push({ id: createId(), from: target.carbon.id, to: nitrogen.id, order: "double" });
  if (nucleophile.alkylCount) attachAlkylToHeteroAtom(graph, nitrogen, nucleophile.alkylCount);
  graph.selectedAtomId = nitrogen.id;
  const product = annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} imine`,
    functionalClass: "imine",
    note: `Under acid catalysis, ${nucleophile.label} adds to the carbonyl and then dehydrates to the imine (C=N).`
  });
  product.skipAcidicWorkup = true;
  product.sideProducts = [waterSideProduct()];
  return product;
}

function waterSideProduct() {
  return {
    id: "side-water",
    name: "water",
    formula: "H2O",
    functionalClass: "side product",
    svg: "formula",
    tags: ["side product"],
    pKaSites: [{ label: "water", value: "~15.7" }]
  };
}

function carboxylicAcidSideProductFromAnhydride(sourceGraph) {
  const graph = cloneGraph(sourceGraph);
  const anhydride = findAcidAnhydride(graph);
  if (!anhydride) {
    return {
      id: "side-carboxylic-acid",
      name: "carboxylic acid",
      formula: "RCO2H",
      functionalClass: "carboxylic acid",
      tags: ["carboxylic acid"],
      functionalGroups: ["carboxylic acid"],
      pKaSites: [{ label: "carboxylic acid", value: "~4.8" }]
    };
  }
  removeBranchesFromAtom(graph, anhydride.bridgeO.id, anhydride.leavingCarbon.id);
  anhydride.bridgeO.charge = 0;
  normalizeAcylSubstitutionGeometry(graph, {
    carbon: anhydride.leavingCarbon,
    doubleO: anhydride.leavingDoubleO,
    substituent: anhydride.bridgeO
  });
  return annotateGraphProduct({
    starting: { name: "acid anhydride" },
    graph,
    name: "carboxylic acid side product",
    functionalClass: "carboxylic acid",
    note: "The leaving carboxylate is protonated to the carboxylic acid side product."
  });
}

function hydrolyzeAcetalOrImine(starting) {
  const partialAcetalHydrolysis = partialHydrolyzeFullAcetal(starting);
  if (partialAcetalHydrolysis) {
    const finalProduct = hydrolyzeHemiacetalToCarbonyl(partialAcetalHydrolysis);
    if (!finalProduct) return partialAcetalHydrolysis;
    finalProduct.intermediates = [mainProductOnly(partialAcetalHydrolysis)];
    finalProduct.note = `${finalProduct.note} The hemiacetal/hemiketal intermediate is shown under the arrow to make the hydrolysis pathway visible.`;
    return finalProduct;
  }

  const graph = cloneGraph(starting.graph);
  const imine = findImine(graph);
  if (imine) {
    const nitrogenId = imine.nitrogen.id;
    const oxygen = { id: createId(), element: "O", x: imine.nitrogen.x, y: imine.nitrogen.y };
    removeBranchesFromAtom(graph, nitrogenId, imine.carbon.id);
    removeAtom(graph, nitrogenId);
    graph.atoms.push(oxygen);
    graph.bonds.push({ id: createId(), from: imine.carbon.id, to: oxygen.id, order: "double" });
    graph.selectedAtomId = oxygen.id;
    return annotateGraphProduct({
      starting,
      graph,
      name: `${starting.name} carbonyl hydrolysis product`,
      functionalClass: inferMolecule(graph).functionalClass,
      note: "Aqueous acid hydrolyzes imines back to the aldehyde or ketone carbonyl."
    });
  }
  return hydrolyzeHemiacetalToCarbonyl(starting);
}

function hydrolyzeHemiacetalToCarbonyl(starting) {
  const graph = cloneGraph(starting.graph);
  const center = findAcetalFamilyCenter(graph);
  if (!center) return null;
  center.oxygenToKeep.element = "O";
  center.oxygenToKeep.charge = 0;
  removeBranchesFromAtom(graph, center.oxygenToKeep.id, center.carbon.id);
  const keepBond = graph.bonds.find((bond) => sameBond(bond, center.carbon.id, center.oxygenToKeep.id));
  if (keepBond) keepBond.order = "double";
  center.heterosToRemove.forEach((atom) => {
    removeBranchesFromAtom(graph, atom.id, center.carbon.id);
    removeAtom(graph, atom.id);
  });
  graph.selectedAtomId = center.oxygenToKeep.id;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} carbonyl hydrolysis product`,
    functionalClass: inferMolecule(graph).functionalClass,
    note: "Aqueous acid hydrolyzes the hemiacetal or hemiketal back to the aldehyde or ketone carbonyl."
  });
}

function partialHydrolyzeFullAcetal(starting) {
  const center = findFullAcetalHydrolysisCenter(starting.graph);
  if (!center) return null;
  const graph = cloneGraph(starting.graph);
  const productCarbon = atomById(graph, center.carbon.id);
  const keepHetero = atomById(graph, center.keepHetero.id);
  const leavingHetero = atomById(graph, center.hydroxyHetero.id);
  detachOrRemoveAcetalLeavingGroup(graph, leavingHetero.id, productCarbon.id, keepHetero.id);
  const centerHydroxy = addHeteroSubstituentToTetrahedralCarbon(graph, productCarbon, keepHetero, "O");
  normalizePairedAcetalHeteroGeometry(graph, productCarbon, keepHetero, centerHydroxy);
  graph.selectedAtomId = centerHydroxy.id;
  const productClass = carbonNeighborCount(graph, productCarbon.id) >= 2
    ? (keepHetero.element === "S" || leavingHetero.element === "S" ? "hemithioketal" : "hemiketal")
    : (keepHetero.element === "S" || leavingHetero.element === "S" ? "hemithioacetal" : "hemiacetal");
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} ${productClass} hydrolysis intermediate`,
    functionalClass: productClass,
    note: `Aqueous acid partially hydrolyzes the ${center.fullClass} to a ${productClass}; one acetal OR group is replaced by OH. A second aqueous-acid hydrolysis step returns the aldehyde or ketone.`
  });
}

function findFullAcetalHydrolysisCenter(graph) {
  if (!graph) return null;
  for (const carbon of graph.atoms.filter((atom) => atom.element === "C" && !carbonylOxygen(graph, atom.id))) {
    const heteros = bondsForAtom(graph, carbon.id)
      .filter((bond) => bond.order === "single")
      .map((bond) => otherAtom(graph, bond, carbon.id))
      .filter((atom) => ["O", "S"].includes(atom?.element));
    const hydroxyOrThiol = heteros.filter((atom) => !atom.charge && implicitHydrogenCount(graph, atom.id) > 0);
    if (hydroxyOrThiol.length) continue;
    const acetalHeteros = heteros.filter((atom) => oxygenHasCarbonSubstituent(graph, atom.id, carbon.id) || sulfurHasCarbonSubstituent(graph, atom.id, carbon.id));
    if (acetalHeteros.length < 2) continue;
    const [first, second] = acetalHeteros;
    const firstBranch = acetalBranchSize(graph, first.id, carbon.id);
    const secondBranch = acetalBranchSize(graph, second.id, carbon.id);
    const keepHetero = firstBranch >= secondBranch ? first : second;
    const hydroxyHetero = keepHetero.id === first.id ? second : first;
    const isKetoneFamily = carbonNeighborCount(graph, carbon.id) >= 2;
    const hasSulfur = acetalHeteros.some((atom) => atom.element === "S");
    return {
      carbon,
      keepHetero,
      hydroxyHetero,
      fullClass: isKetoneFamily ? (hasSulfur ? "thioketal" : "ketal") : (hasSulfur ? "thioacetal" : "acetal")
    };
  }
  return null;
}

function acetalBranchSize(graph, heteroId, centerId) {
  return bondsForAtom(graph, heteroId)
    .map((bond) => otherAtom(graph, bond, heteroId))
    .filter((atom) => atom && atom.id !== centerId)
    .reduce((sum, atom) => sum + collectCovalentSubtree(graph, atom.id, heteroId).size, 0);
}

function detachOrRemoveAcetalLeavingGroup(graph, heteroId, centerId, keepHeteroId) {
  const centerBond = graph.bonds.find((bond) => sameBond(bond, heteroId, centerId));
  const branchBonds = bondsForAtom(graph, heteroId).filter((bond) => {
    const atom = otherAtom(graph, bond, heteroId);
    return atom && atom.id !== centerId;
  });
  const ringBranchBond = branchBonds.find((bond) => {
    const branchRoot = otherAtom(graph, bond, heteroId);
    return collectCovalentSubtree(graph, branchRoot.id, heteroId).has(keepHeteroId);
  });
  if (ringBranchBond && centerBond) {
    graph.bonds = graph.bonds.filter((item) => item.id !== centerBond.id);
    const hetero = atomById(graph, heteroId);
    if (hetero) hetero.charge = 0;
    return;
  }
  removeBranchesFromAtom(graph, heteroId, centerId);
  removeAtom(graph, heteroId);
}

function addHeteroSubstituentToTetrahedralCarbon(graph, carbon, referenceAtom, element) {
  const position = tetrahedralSubstituentPosition(graph, carbon, referenceAtom);
  const atom = { id: createId(), element, x: position.x, y: position.y };
  graph.atoms.push(atom);
  graph.bonds.push({ id: createId(), from: carbon.id, to: atom.id, order: "single" });
  return atom;
}

function normalizePairedAcetalHeteroGeometry(graph, carbon, firstHetero, secondHetero = null) {
  if (!carbon || !firstHetero) return;
  const carbonNeighbors = bondsForAtom(graph, carbon.id)
    .map((bond) => otherAtom(graph, bond, carbon.id))
    .filter((atom) => atom?.element === "C");
  const center = graphCenter(graph);
  let outwardAngle = -Math.PI / 2;
  if (carbonNeighbors.length >= 2) {
    const vectors = carbonNeighbors.slice(0, 2).map((atom) => {
      const dx = atom.x - carbon.x;
      const dy = atom.y - carbon.y;
      const length = Math.hypot(dx, dy) || 1;
      return { x: dx / length, y: dy / length };
    });
    const sx = vectors[0].x + vectors[1].x;
    const sy = vectors[0].y + vectors[1].y;
    outwardAngle = Math.atan2(-sy, -sx);
  } else if (carbonNeighbors.length === 1) {
    const neighborAngle = Math.atan2(carbonNeighbors[0].y - carbon.y, carbonNeighbors[0].x - carbon.x);
    outwardAngle = neighborAngle + Math.PI;
  } else {
    outwardAngle = Math.atan2(carbon.y - center.y, carbon.x - center.x);
  }
  const spread = 28 * Math.PI / 180;
  const candidates = [
    [outwardAngle - spread, outwardAngle + spread],
    [outwardAngle + spread, outwardAngle - spread]
  ];
  const [firstAngle, secondAngle] = candidates
    .map((pair) => {
      const first = { x: carbon.x + Math.cos(pair[0]) * 58, y: carbon.y + Math.sin(pair[0]) * 58 };
      const second = { x: carbon.x + Math.cos(pair[1]) * 58, y: carbon.y + Math.sin(pair[1]) * 58 };
      const minFirst = minOrDefault(graph.atoms.filter((atom) => ![carbon.id, firstHetero.id, secondHetero?.id].includes(atom.id)).map((atom) => Math.hypot(first.x - atom.x, first.y - atom.y)), 999);
      const minSecond = secondHetero ? minOrDefault(graph.atoms.filter((atom) => ![carbon.id, firstHetero.id, secondHetero.id].includes(atom.id)).map((atom) => Math.hypot(second.x - atom.x, second.y - atom.y)), 999) : 999;
      return { pair, score: minFirst + minSecond };
    })
    .sort((a, b) => b.score - a.score)[0].pair;
  moveSubtreeAtomToAngle(graph, firstHetero, carbon, firstAngle, 58);
  if (secondHetero) moveSubtreeAtomToAngle(graph, secondHetero, carbon, secondAngle, 58);
}

function moveSubtreeAtomToAngle(graph, atom, anchor, angle, length) {
  const subtree = collectCovalentSubtree(graph, atom.id, anchor.id);
  const targetX = anchor.x + Math.cos(angle) * length;
  const targetY = anchor.y + Math.sin(angle) * length;
  const dx = targetX - atom.x;
  const dy = targetY - atom.y;
  subtree.forEach((id) => {
    const moving = atomById(graph, id);
    moving.x += dx;
    moving.y += dy;
  });
}

function normalizeAcetalRings(graph) {
  findAcetalRings(graph, ACETAL_RING_SIZES).forEach((ring) => {
    const carbon = atomById(graph, ring[0]);
    if (!carbon) return;
    const externalNeighbors = bondsForAtom(graph, carbon.id)
      .map((bond) => otherAtom(graph, bond, carbon.id))
      .filter((atom) => atom && !ring.includes(atom.id));
    const externalAngle = externalNeighbors.length
      ? averageNeighborAngle(carbon, externalNeighbors)
      : Math.PI / 2;
    const inwardAngle = externalAngle + Math.PI;
    const candidates = [regularAcetalRingCoordinates(carbon, inwardAngle, ring.length, 1), regularAcetalRingCoordinates(carbon, inwardAngle, ring.length, -1)];
    const best = candidates
      .map((coords) => ({
        coords,
        score: ring.reduce((sum, id, index) => {
          const atom = atomById(graph, id);
          return sum + Math.hypot(atom.x - coords[index].x, atom.y - coords[index].y);
        }, 0)
      }))
      .sort((a, b) => a.score - b.score)[0].coords;
    ring.forEach((id, index) => {
      const atom = atomById(graph, id);
      atom.x = best[index].x;
      atom.y = best[index].y;
    });
    for (let index = 0; index < ring.length; index += 1) {
      const next = ring[(index + 1) % ring.length];
      const bond = graph.bonds.find((item) => sameBond(item, ring[index], next));
      if (bond) bond.stereo = "";
    }
    separateFiveMemberAcetalExternalBranches(graph, ring, carbon);
  });
}

function averageNeighborAngle(anchor, neighbors) {
  const vector = neighbors.reduce((sum, atom) => {
    const dx = atom.x - anchor.x;
    const dy = atom.y - anchor.y;
    const length = Math.hypot(dx, dy) || 1;
    sum.x += dx / length;
    sum.y += dy / length;
    return sum;
  }, { x: 0, y: 0 });
  if (Math.hypot(vector.x, vector.y) < 0.2) {
    const first = neighbors[0];
    return Math.atan2(first.y - anchor.y, first.x - anchor.x);
  }
  return Math.atan2(vector.y, vector.x);
}

function separateFiveMemberAcetalExternalBranches(graph, ring, carbon) {
  const ringSet = new Set(ring);
  const ringAtoms = ring.map((id) => atomById(graph, id)).filter(Boolean);
  if (!ringAtoms.length) return;
  const ringCenter = graphCenter({ atoms: ringAtoms });
  const outwardAngle = Math.atan2(carbon.y - ringCenter.y, carbon.x - ringCenter.x);
  const externalNeighbors = bondsForAtom(graph, carbon.id)
    .map((bond) => otherAtom(graph, bond, carbon.id))
    .filter((atom) => atom?.element === "C" && !ringSet.has(atom.id));
  if (!externalNeighbors.length) return;
  const spread = externalNeighbors.length > 1 ? 38 * Math.PI / 180 : 0;
  const angles = externalNeighbors.length > 1
    ? [outwardAngle - spread, outwardAngle + spread, outwardAngle, outwardAngle + 2 * spread, outwardAngle - 2 * spread]
    : [outwardAngle, outwardAngle - spread, outwardAngle + spread];
  const used = [];
  externalNeighbors.forEach((neighbor) => {
    const subtree = collectCovalentSubtree(graph, neighbor.id, carbon.id);
    const currentLength = Math.hypot(neighbor.x - carbon.x, neighbor.y - carbon.y) || 58;
    const best = angles
      .filter((angle) => !used.some((usedAngle) => angleDistance(angle, usedAngle) < 0.55))
      .map((angle) => {
        const x = carbon.x + Math.cos(angle) * currentLength;
        const y = carbon.y + Math.sin(angle) * currentLength;
        const minDistance = minOrDefault(graph.atoms
          .filter((atom) => !subtree.has(atom.id) && atom.id !== carbon.id)
          .map((atom) => Math.hypot(x - atom.x, y - atom.y)), 999);
        const ringPenalty = ringAtoms.some((atom) => Math.hypot(x - atom.x, y - atom.y) < 46) ? 800 : 0;
        const verticalPenalty = Math.abs(Math.cos(angle)) < 0.18 ? 120 : 0;
        return { angle, score: minDistance - ringPenalty - verticalPenalty };
      })
      .sort((a, b) => b.score - a.score)[0];
    if (!best) return;
    used.push(best.angle);
    rotateSubtreeToAngle(graph, carbon, neighbor, subtree, best.angle);
  });
}

function regularAcetalRingCoordinates(anchor, inwardAngle, size, direction = 1) {
  const side = 58;
  const radius = side / (2 * Math.sin(Math.PI / size));
  const theta = inwardAngle - Math.PI;
  const center = {
    x: anchor.x - Math.cos(theta) * radius,
    y: anchor.y - Math.sin(theta) * radius
  };
  return Array.from({ length: size }, (_, index) => {
    const angle = theta + direction * index * (2 * Math.PI / size);
    return {
      x: center.x + Math.cos(angle) * radius,
      y: center.y + Math.sin(angle) * radius
    };
  });
}

function findFiveMemberAcetalRings(graph) {
  return findAcetalRings(graph, [5]).filter((ring) => ring.length === 5);
}

function findAcetalRings(graph, sizes = [5]) {
  const rings = [];
  graph.atoms.filter((atom) => atom.element === "C" && !carbonylOxygen(graph, atom.id)).forEach((carbon) => {
    const heteros = bondsForAtom(graph, carbon.id)
      .filter((bond) => bond.order === "single")
      .map((bond) => otherAtom(graph, bond, carbon.id))
      .filter((atom) => ["O", "S"].includes(atom?.element) && (oxygenHasCarbonSubstituent(graph, atom.id, carbon.id) || sulfurHasCarbonSubstituent(graph, atom.id, carbon.id)));
    for (let i = 0; i < heteros.length; i += 1) {
      for (let j = i + 1; j < heteros.length; j += 1) {
        const path = pathBetweenAvoiding(graph, heteros[i].id, heteros[j].id, new Set([carbon.id]));
        if (sizes.includes(path.length + 1)) rings.push([carbon.id, ...path]);
      }
    }
  });
  const seen = new Set();
  return rings.filter((ring) => {
    const key = [...ring].sort().join("|");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function pathBetweenAvoiding(graph, startId, endId, avoidIds = new Set()) {
  const queue = [[startId]];
  const seen = new Set([startId, ...avoidIds]);
  while (queue.length) {
    const path = queue.shift();
    const current = path[path.length - 1];
    if (current === endId) return path;
    bondsForAtom(graph, current).forEach((bond) => {
      const next = otherAtom(graph, bond, current);
      if (!next || seen.has(next.id) || !isLayoutHeavyAtom(next)) return;
      seen.add(next.id);
      queue.push([...path, next.id]);
    });
  }
  return [];
}

function tetrahedralSubstituentPosition(graph, carbon, referenceAtom = null) {
  const neighborAngles = bondsForAtom(graph, carbon.id)
    .map((bond) => otherAtom(graph, bond, carbon.id))
    .filter(Boolean)
    .map((atom) => Math.atan2(atom.y - carbon.y, atom.x - carbon.x));
  const referenceAngle = referenceAtom ? Math.atan2(referenceAtom.y - carbon.y, referenceAtom.x - carbon.x) : null;
  const candidates = [-150, -120, -90, -60, -30, 30, 60, 90, 120, 150, 180, 0].map((degrees) => degrees * Math.PI / 180);
  const center = graphCenter(graph);
  const scored = candidates.map((angle) => {
    const x = carbon.x + Math.cos(angle) * 58;
    const y = carbon.y + Math.sin(angle) * 58;
    const minDistance = minOrDefault(graph.atoms
      .filter((atom) => atom.id !== carbon.id)
      .map((atom) => Math.hypot(x - atom.x, y - atom.y)), 999);
    const overlapPenalty = minDistance < 42 ? 550 : minDistance < 56 ? 220 : 0;
    const usedAnglePenalty = neighborAngles.some((neighborAngle) => angleDistance(angle, neighborAngle) < 0.48) ? 420 : 0;
    const referencePenalty = referenceAngle !== null && angleDistance(angle, referenceAngle) < 1.2 ? 120 : 0;
    const outsideBonus = Math.hypot(x - center.x, y - center.y);
    return { x, y, score: minDistance * 2 + outsideBonus - overlapPenalty - usedAnglePenalty - referencePenalty };
  }).sort((a, b) => b.score - a.score);
  return { x: scored[0].x, y: scored[0].y };
}

function carbonylOxygenReplacementPosition(graph, carbonId, oxygenId) {
  const carbon = atomById(graph, carbonId);
  const oxygen = atomById(graph, oxygenId);
  if (carbon && oxygen) return { x: oxygen.x, y: oxygen.y };
  return { x: carbon?.x || 0, y: (carbon?.y || 0) - 58 };
}

function findAcetalFamilyCenter(graph) {
  for (const carbon of graph.atoms.filter((atom) => atom.element === "C")) {
    if (carbonylOxygen(graph, carbon.id)) continue;
    const heteros = bondsForAtom(graph, carbon.id)
      .filter((bond) => bond.order === "single")
      .map((bond) => otherAtom(graph, bond, carbon.id))
      .filter((atom) => ["O", "S", "N"].includes(atom?.element));
    const oxygens = heteros.filter((atom) => atom.element === "O");
    const sulfurs = heteros.filter((atom) => atom.element === "S");
    const alkoxy = oxygens.filter((oxygen) => oxygenHasCarbonSubstituent(graph, oxygen.id, carbon.id));
    const hydroxy = oxygens.filter((oxygen) => !oxygen.charge && implicitHydrogenCount(graph, oxygen.id) > 0);
    const thioalkyl = sulfurs.filter((sulfur) => sulfurHasCarbonSubstituent(graph, sulfur.id, carbon.id));
    const thiol = sulfurs.filter((sulfur) => !sulfur.charge && implicitHydrogenCount(graph, sulfur.id) > 0);
    if (alkoxy.length >= 2 || (alkoxy.length >= 1 && hydroxy.length >= 1) || thioalkyl.length >= 2 || (thioalkyl.length >= 1 && hydroxy.length + thiol.length >= 1)) {
      const oxygenToKeep = hydroxy[0] || alkoxy[0] || thiol[0] || thioalkyl[0];
      return {
        carbon,
        oxygenToKeep,
        heterosToRemove: heteros.filter((atom) => atom.id !== oxygenToKeep.id)
      };
    }
  }
  return null;
}

function reduceAcidChlorideToAlcohol(starting) {
  const graph = cloneGraph(starting.graph);
  const acyl = findAcidChloride(graph);
  if (!acyl) return null;
  acyl.bond.order = "single";
  acyl.doubleO.charge = -1;
  removeAtom(graph, acyl.chlorine.id);
  keepCarbonylOxygenUpright(graph, acyl.carbon, acyl.doubleO);
  addCounterIon(graph, acyl.doubleO, "Li");
  graph.selectedAtomId = acyl.doubleO.id;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} lithium alkoxide`,
    functionalClass: "alkoxide",
    note: "Lithium aluminum hydride reduces acid chlorides through the aldehyde level to a primary alkoxide. Add H3O+ workup to protonate it to the alcohol."
  });
}

function acidChlorideProductName(graph, reagentId) {
  const acyl = findAcidChloride(graph);
  const carbonCount = acyl ? acylCarbonCount(graph, acyl.carbon.id) : 2;
  const base = PREFIX[Math.min(carbonCount, PREFIX.length - 1)] || `${carbonCount}-carbon`;
  const common = {
    h2o: carbonCount === 1 ? "methanoic acid (formic acid)" : carbonCount === 2 ? "ethanoic acid (acetic acid)" : "",
    naoh: carbonCount === 2 ? "sodium ethanoate (sodium acetate)" : "",
    meoh: carbonCount === 2 ? "methyl ethanoate (methyl acetate)" : "",
    etoh: carbonCount === 2 ? "ethyl ethanoate (ethyl acetate)" : "",
    naoet: carbonCount === 2 ? "ethyl ethanoate (ethyl acetate)" : "",
    nh3: carbonCount === 2 ? "ethanamide (acetamide)" : "",
    meNH2: carbonCount === 2 ? "N-methylethanamide (N-methylacetamide)" : ""
  }[reagentId];
  if (common) return common;
  if (reagentId === "h2o") return `${base}anoic acid`;
  if (reagentId === "naoh") return `sodium ${base}anoate`;
  if (reagentId === "meoh") return `methyl ${base}anoate`;
  if (["etoh", "naoet"].includes(reagentId)) return `ethyl ${base}anoate`;
  if (reagentId === "nh3") return `${base}anamide`;
  if (reagentId === "meNH2") return `N-methyl${base}anamide`;
  return `${base}anoyl derivative`;
}

function acylCarbonCount(graph, carbonylCarbonId) {
  let best = 1;
  const visit = (atomId, previousId, count, seen = new Set()) => {
    if (seen.has(atomId)) return;
    seen.add(atomId);
    best = Math.max(best, count);
    carbonNeighbors(graph, atomId)
      .filter((id) => id !== previousId)
      .forEach((id) => visit(id, atomId, count + 1, new Set(seen)));
  };
  visit(carbonylCarbonId, "", 1, new Set());
  return best;
}

function substitutePrimaryAlkylHalide(starting) {
  const graph = cloneGraph(starting.graph);
  const halide = findPrimaryAlkylHalide(graph);
  if (!halide) return null;
  removeBranchesFromAtom(graph, halide.atom.id, halide.carbon.id);
  halide.atom.element = "O";
  halide.atom.charge = 0;
  graph.selectedAtomId = halide.atom.id;
  const product = annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} substitution product`,
    functionalClass: "primary alcohol",
    note: "Hydroxide substitutes a primary alkyl halide to form a primary alcohol."
  });
  return product;
}

function reactAlkylLeavingGroup(starting, reagentId, reagent = null) {
  const graph = cloneGraph(starting.graph);
  const leavingGroup = findSn2AlkylLeavingGroup(graph);
  if (!leavingGroup) return null;
  const nucleophile = substitutionNucleophile(reagentId, reagent);
  if (!nucleophile) return null;
  if (nucleophile.element === "H") {
    removeBranchesFromAtom(graph, leavingGroup.atom.id, leavingGroup.carbon.id);
    removeAtom(graph, leavingGroup.atom.id);
    removeCounterIonsIfNeutral(graph);
    graph.selectedAtomId = leavingGroup.carbon.id;
    return annotateGraphProduct({
      starting,
      graph,
      name: `${starting.name} reduction product`,
      functionalClass: inferMolecule(graph).functionalClass,
      note: "Lithium aluminum hydride can reduce primary alkyl sulfonates/halides by replacing the leaving group with hydrogen."
    });
  }
  removeBranchesFromAtom(graph, leavingGroup.atom.id, leavingGroup.carbon.id);
  leavingGroup.atom.element = nucleophile.element;
  leavingGroup.atom.charge = 0;
  leavingGroup.bond.stereo = oppositeStereo(leavingGroup.bond.stereo || "");
  if (nucleophile.element === "O" && nucleophile.alkylCount) attachAlkylToHeteroAtom(graph, leavingGroup.atom, nucleophile.alkylCount);
  if (nucleophile.element === "N" && nucleophile.alkylCount) attachAlkylToHeteroAtom(graph, leavingGroup.atom, nucleophile.alkylCount);
  graph.selectedAtomId = leavingGroup.atom.id;
  const substitutionClass = carbonNeighborCount(starting.graph, leavingGroup.carbon.id) >= 2 ? "secondary" : "primary";
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} substitution product`,
    functionalClass: inferMolecule(graph).functionalClass,
    note: `${nucleophile.label} substitutes the ${substitutionClass} sulfonate/halide leaving group by SN2. Secondary substrates can compete with E2, but the substitution product is shown here; if the reacting carbon is stereogenic, inversion is expected.`
  });
}

function e2Elimination(starting) {
  const graph = cloneGraph(starting.graph);
  const leavingGroup = findAlkylLeavingGroup(graph, 3);
  if (!leavingGroup) return null;
  const beta = carbonNeighbors(graph, leavingGroup.carbon.id)
    .map((id) => atomById(graph, id))
    .filter((atom) => atom && implicitHydrogenCount(graph, atom.id) > 0)
    .sort((a, b) => carbonNeighborCount(graph, b.id) - carbonNeighborCount(graph, a.id))[0];
  if (!beta) return null;
  removeBranchesFromAtom(graph, leavingGroup.atom.id, leavingGroup.carbon.id);
  removeAtom(graph, leavingGroup.atom.id);
  const betaBond = graph.bonds.find((bond) => sameBond(bond, leavingGroup.carbon.id, beta.id));
  betaBond.order = "double";
  betaBond.stereo = "";
  graph.selectedAtomId = beta.id;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} E2 elimination product`,
    functionalClass: inferMolecule(graph).functionalClass,
    note: "Bulky tert-butoxide promotes E2 elimination when a beta hydrogen is available, forming the alkene."
  });
}

function substitutionNucleophile(reagentId, reagent = null) {
  const builtIns = {
    naoh: { element: "O", label: "Hydroxide" },
    naoet: { element: "O", label: "Ethoxide", alkylCount: 2 },
    nh3: { element: "N", label: "Ammonia" },
    meNH2: { element: "N", label: "Methylamine", alkylCount: 1 },
    lialh4: { element: "H", label: "Hydride" }
  };
  if (builtIns[reagentId]) return builtIns[reagentId];
  const alkoxide = reagent?.graph ? findAlkoxideOxygen(reagent.graph) : null;
  if (!alkoxide) return null;
  return {
    element: "O",
    label: reagent.name || "Alkoxide",
    alkylCount: Math.max(1, alkylChainLengthFromHetero(reagent.graph, alkoxide))
  };
}

function reduceCarbonyl(starting, reagentId) {
  const graph = cloneGraph(starting.graph);
  const carbonyl = findReducibleCarbonyl(graph);
  if (!carbonyl) return null;
  if (carbonyl.type === "aldehyde") removeExplicitHydrogenOnCarbon(graph, carbonyl.carbon.id);
  carbonyl.bond.order = "single";
  carbonyl.oxygen.charge = -1;
  normalizeReducedCarbonylAlcoholGeometry(graph, carbonyl.carbon, carbonyl.oxygen);
  const isStereo = createsLikelyStereocenter(graph, carbonyl.carbon.id);
  if (isStereo) return racemicCarbonylReductionProduct(starting, reagentId);
  addCounterIon(graph, carbonyl.oxygen, reagentId === "lialh4" ? "Li" : "Na");
  graph.selectedAtomId = carbonyl.carbon.id;
  const carbonNeighbors = carbonNeighborCount(graph, carbonyl.carbon.id);
  const alcoholType = carbonNeighbors >= 2 ? "secondary alkoxide" : "primary alkoxide";
  const reagentName = reagentId === "lialh4" ? "Lithium aluminum hydride" : "Sodium borohydride";
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} reduction product`,
    functionalClass: "alkoxide",
    note: `${reagentName} delivers hydride to the ${carbonyl.type}, giving a ${alcoholType}. Add H3O+ workup to protonate it to the alcohol.`
  });
}

function reduceAmideWithLiAlH4(starting) {
  const graph = cloneGraph(starting.graph);
  const amide = findAmide(graph);
  if (!amide) return null;
  removeAtom(graph, amide.oxygen.id);
  const nitrogenAngle = Math.atan2(amide.nitrogen.y - amide.carbon.y, amide.nitrogen.x - amide.carbon.x);
  const carbonNeighbor = bondsForAtom(graph, amide.carbon.id)
    .map((bond) => otherAtom(graph, bond, amide.carbon.id))
    .find((atom) => atom?.element === "C" && atom.id !== amide.nitrogen.id);
  if (carbonNeighbor) {
    const referenceAngle = Math.atan2(carbonNeighbor.y - amide.carbon.y, carbonNeighbor.x - amide.carbon.x);
    const candidates = [referenceAngle + (120 * Math.PI / 180), referenceAngle - (120 * Math.PI / 180)];
    const best = candidates.sort((a, b) => angleDistance(a, nitrogenAngle) - angleDistance(b, nitrogenAngle))[0];
    placeAtomAtAngle(amide.nitrogen, amide.carbon, best, 58);
  }
  removeCounterIonsIfNeutral(graph);
  graph.selectedAtomId = amide.nitrogen.id;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} amide reduction product`,
    functionalClass: "amine",
    note: "Lithium aluminum hydride reduces amides to amines; sodium borohydride is not used for this amide reduction in this rule set."
  });
}

function reduceEsterWithLiAlH4(starting) {
  const graph = cloneGraph(starting.graph);
  const ester = findEster(graph);
  if (!ester) return null;
  removeEsterAlkoxyGroup(graph, ester);
  ester.carbonylBond.order = "single";
  ester.carbonylBond.stereo = "";
  ester.doubleO.charge = -1;
  normalizeReducedCarbonylAlcoholGeometry(graph, ester.carbon, ester.doubleO);
  addCounterIon(graph, ester.doubleO, "Li");
  graph.selectedAtomId = ester.doubleO.id;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} ester reduction product`,
    functionalClass: "alkoxide",
    note: "Lithium aluminum hydride reduces esters through two hydride additions, expelling the alkoxy group and giving a primary alkoxide. Add H3O+ workup to protonate it to the alcohol."
  });
}

function carbonylReductionVariant(starting, reagentId, stereo) {
  const graph = cloneGraph(starting.graph);
  const carbonyl = findReducibleCarbonyl(graph);
  if (!carbonyl) return null;
  if (carbonyl.type === "aldehyde") removeExplicitHydrogenOnCarbon(graph, carbonyl.carbon.id);
  carbonyl.bond.order = "single";
  carbonyl.bond.stereo = stereo;
  carbonyl.oxygen.charge = -1;
  normalizeReducedCarbonylAlcoholGeometry(graph, carbonyl.carbon, carbonyl.oxygen);
  addCounterIon(graph, carbonyl.oxygen, reagentId === "lialh4" ? "Li" : "Na");
  graph.selectedAtomId = carbonyl.carbon.id;
  const carbonNeighbors = carbonNeighborCount(graph, carbonyl.carbon.id);
  const alcoholType = carbonNeighbors >= 2 ? "secondary alkoxide" : "primary alkoxide";
  const reagentName = reagentId === "lialh4" ? "Lithium aluminum hydride" : "Sodium borohydride";
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} reduction enantiomer`,
    functionalClass: "alkoxide",
    note: `${reagentName} delivers hydride to the ${carbonyl.type}, giving a ${alcoholType}. Add H3O+ workup to protonate it to the alcohol.`
  });
}

function racemicCarbonylReductionProduct(starting, reagentId) {
  const productA = carbonylReductionVariant(starting, reagentId, "wedge");
  const productB = carbonylReductionVariant(starting, reagentId, "dash");
  return annotateMolecule({
    id: createId(),
    name: `${starting.name} racemic reduction mixture`,
    formula: productA.formula,
    functionalClass: productA.functionalClass,
    svg: "composite",
    products: [productA, productB],
    tags: [...new Set([...(productA.tags || []), "racemic mixture"])],
    functionalGroups: productA.functionalGroups || [],
    pKaSites: productA.pKaSites || [],
    note: `${productA.note} Hydride can attack the planar carbonyl from either face, so a racemic alkoxide mixture is drawn when a new stereocenter forms.`
  });
}

function removeExplicitHydrogenOnCarbon(graph, carbonId) {
  const explicitHydrogen = bondsForAtom(graph, carbonId)
    .map((bond) => otherAtom(graph, bond, carbonId))
    .find((atom) => atom?.element === "H");
  if (explicitHydrogen) removeAtom(graph, explicitHydrogen.id);
}

function formEnolateWithLDA(starting) {
  const graph = cloneGraph(starting.graph);
  const enolizable = findEnolizableCarbonyl(graph);
  if (!enolizable) return null;
  enolizable.carbonylBond.order = "single";
  enolizable.oxygen.charge = -1;
  enolizable.alphaBond.order = "double";
  addCounterIon(graph, enolizable.oxygen, "Li");
  graph.selectedAtomId = enolizable.oxygen.id;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} lithium enolate`,
    functionalClass: "enolate",
    note: "LDA deprotonates the most accessible alpha proton of the carbonyl compound to form the lithium enolate."
  });
}

function reactEnolateWithElectrophile(starting, reagent) {
  if (!starting.graph || !reagent?.graph) return null;
  const enolate = findEnolateCenter(starting.graph);
  if (!enolate) return null;
  const carbonylProduct = enolateAddsToCarbonyl(starting, reagent);
  if (carbonylProduct) return carbonylProduct;
  return enolateAlkylation(starting, reagent);
}

function reactAlkoxideWithAlkylHalide(starting, reagent) {
  if (!starting.graph || !reagent?.graph) return null;
  const electrophile = findSn2AlkylLeavingGroup(reagent.graph);
  if (!electrophile) return null;
  const graph = cloneGraph(starting.graph);
  const alkoxide = findAlkoxideOxygen(graph);
  if (!alkoxide) return null;
  const acylCarbon = carbonNeighborForHeteroAtom(graph, alkoxide);
  const isCarboxylateAlkylation = Boolean(acylCarbon && carbonylOxygen(graph, acylCarbon.id));
  alkoxide.charge = 0;
  const firstCarbon = mergeElectrophileForSn2(graph, reagent.graph, electrophile, alkoxide);
  removeCounterIonsIfNeutral(graph);
  if (isCarboxylateAlkylation) {
    const doubleO = bondsForAtom(graph, acylCarbon.id)
      .map((bond) => ({ bond, atom: otherAtom(graph, bond, acylCarbon.id) }))
      .find((item) => item.bond.order === "double" && item.atom?.element === "O")?.atom;
    if (doubleO) normalizeAcylSubstitutionGeometry(graph, { carbon: acylCarbon, doubleO, substituent: alkoxide });
  }
  graph.selectedAtomId = firstCarbon.id;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} ${isCarboxylateAlkylation ? "ester" : "ether"} product`,
    functionalClass: isCarboxylateAlkylation ? "ester" : "ether",
    note: isCarboxylateAlkylation
      ? "The carboxylate oxygen attacks the primary alkyl halide by SN2 to form an ester and expel the halide."
      : "The alkoxide attacks the primary alkyl halide by Williamson ether synthesis (SN2), forming a new C-O bond and expelling the halide. If the electrophilic carbon is stereogenic, SN2 gives inversion."
  });
}

function reactAnionicOxygenReagentWithAlkylLeavingGroup(starting, reagent) {
  if (!starting.graph || !reagent?.graph) return null;
  const electrophile = findSn2AlkylLeavingGroup(starting.graph);
  if (!electrophile) return null;
  const graph = cloneGraph(reagent.graph);
  const oxygen = findAlkoxideOxygen(graph);
  if (!oxygen) return null;
  const acylCarbon = carbonNeighborForHeteroAtom(graph, oxygen);
  const isCarboxylateAlkylation = Boolean(acylCarbon && carbonylOxygen(graph, acylCarbon.id));
  oxygen.charge = 0;
  const firstCarbon = mergeElectrophileForSn2(graph, starting.graph, electrophile, oxygen);
  removeCounterIonsIfNeutral(graph);
  if (isCarboxylateAlkylation) {
    const doubleO = bondsForAtom(graph, acylCarbon.id)
      .map((bond) => ({ bond, atom: otherAtom(graph, bond, acylCarbon.id) }))
      .find((item) => item.bond.order === "double" && item.atom?.element === "O")?.atom;
    if (doubleO) normalizeAcylSubstitutionGeometry(graph, { carbon: acylCarbon, doubleO, substituent: oxygen });
  }
  graph.selectedAtomId = firstCarbon.id;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} ${isCarboxylateAlkylation ? "ester" : "ether"} product`,
    functionalClass: isCarboxylateAlkylation ? "ester" : inferMolecule(graph).functionalClass,
    note: isCarboxylateAlkylation
      ? "The carboxylate oxygen attacks the alkyl sulfonate/halide by SN2 to form an ester and expel the leaving group; the carbonyl remains part of the product."
      : "The alkoxide reagent attacks the alkyl sulfonate/halide by Williamson ether synthesis (SN2), preserving the full nucleophile structure and expelling the leaving group."
  });
}

function reactAlkoxideWithCarbonyl(starting, reagent) {
  if (!starting.graph || !reagent?.graph) return null;
  const electrophile = findReducibleCarbonyl(reagent.graph);
  if (!electrophile) return null;
  const graph = cloneGraph(starting.graph);
  const alkoxide = findAlkoxideOxygen(graph);
  if (!alkoxide) return null;
  const counterIon = counterIonForAnion(graph, alkoxide) || "Na";
  const alkylCarbon = carbonNeighborForHeteroAtom(graph, alkoxide);
  alkoxide.charge = 0;
  removeCounterIonsIfNeutral(graph);
  const merged = mergeGraphForNewBond(graph, reagent.graph, electrophile.carbon.id, alkoxide, {
    referenceId: electrophile.oxygen.id,
    referenceMode: "trigonal",
    preferredNeighbor: alkylCarbon
  });
  const targetCarbon = atomById(graph, merged.idMap[electrophile.carbon.id]);
  const targetOxygen = atomById(graph, merged.idMap[electrophile.oxygen.id]);
  const carbonylBond = graph.bonds.find((bond) => sameBond(bond, targetCarbon.id, targetOxygen.id));
  if (carbonylBond) carbonylBond.order = "single";
  targetOxygen.charge = -1;
  graph.bonds.push({ id: createId(), from: alkoxide.id, to: targetCarbon.id, order: "single" });
  normalizeTetrahedralAlkoxide(graph, targetCarbon, targetOxygen, alkoxide);
  addCounterIon(graph, targetOxygen, counterIon);
  graph.selectedAtomId = targetOxygen.id;
  const productClass = electrophile.type === "ketone" ? "hemiketal alkoxide" : "hemiacetal alkoxide";
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} carbonyl addition product`,
    functionalClass: productClass,
    note: `The alkoxide attacks the ${electrophile.type} carbonyl to form a tetrahedral ${productClass}. Acidic workup protonates the alkoxide to give the ${electrophile.type === "ketone" ? "hemiketal" : "hemiacetal"}.`
  });
}

function mergeElectrophileForSn2(targetGraph, sourceGraph, electrophile, nucleophileAtom) {
  const reference = bondsForAtom(sourceGraph, electrophile.carbon.id)
    .map((bond) => otherAtom(sourceGraph, bond, electrophile.carbon.id))
    .find((atom) => atom && atom.id !== electrophile.atom.id);
  const merged = mergeGraphForNewBond(targetGraph, sourceGraph, electrophile.carbon.id, nucleophileAtom, {
    referenceId: reference?.id,
    referenceMode: "chain",
    preferredNeighbor: carbonNeighborForHeteroAtom(targetGraph, nucleophileAtom)
  });
  const mergedCarbon = atomById(targetGraph, merged.idMap[electrophile.carbon.id]);
  const mergedLeaving = atomById(targetGraph, merged.idMap[electrophile.atom.id]);
  if (mergedLeaving) removeAtom(targetGraph, mergedLeaving.id);
  targetGraph.bonds.push({
    id: createId(),
    from: nucleophileAtom.id,
    to: mergedCarbon.id,
    order: "single",
    stereo: oppositeStereo(electrophile.bond.stereo || "")
  });
  return mergedCarbon;
}

function findAlkoxideOxygen(graph) {
  return graph.atoms.find((atom) => {
    if (atom.element !== "O" || (atom.charge || 0) >= 0) return false;
    const bonds = bondsForAtom(graph, atom.id);
    if (bonds.length !== 1 || bonds[0].order !== "single") return false;
    const carbon = otherAtom(graph, bonds[0], atom.id);
    return carbon?.element === "C" && !findEnolateCenter(graph);
  });
}

function carbonNeighborForHeteroAtom(graph, heteroAtom) {
  return bondsForAtom(graph, heteroAtom.id)
    .map((bond) => otherAtom(graph, bond, heteroAtom.id))
    .find((atom) => atom?.element === "C") || null;
}

function enolateAddsToCarbonyl(starting, reagent) {
  const graph = cloneGraph(starting.graph);
  const enolate = findEnolateCenter(graph);
  const electrophile = findReducibleCarbonyl(reagent.graph);
  if (!enolate || !electrophile) return null;
  restoreEnolateCarbonyl(enolate, graph);
  removeCounterIonsIfNeutral(graph);
  const merged = mergeGraphForNewBond(graph, reagent.graph, electrophile.carbon.id, enolate.alpha, {
    referenceId: electrophile.oxygen.id,
    referenceMode: "trigonal",
    preferredNeighbor: enolate.carbon
  });
  const targetCarbon = atomById(graph, merged.idMap[electrophile.carbon.id]);
  const targetOxygen = atomById(graph, merged.idMap[electrophile.oxygen.id]);
  const targetBond = graph.bonds.find((bond) => {
    return (bond.from === targetCarbon.id && bond.to === targetOxygen.id) || (bond.from === targetOxygen.id && bond.to === targetCarbon.id);
  });
  targetBond.order = "single";
  targetOxygen.charge = -1;
  graph.bonds.push({ id: createId(), from: enolate.alpha.id, to: targetCarbon.id, order: "single" });
  normalizeTetrahedralAlkoxide(graph, targetCarbon, targetOxygen, enolate.alpha);
  addCounterIon(graph, targetOxygen, "Li");
  graph.selectedAtomId = targetOxygen.id;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} aldol addition product`,
    functionalClass: "beta-hydroxy carbonyl alkoxide",
    note: "The enolate attacks the aldehyde/ketone carbonyl to form a new C-C bond and an alkoxide aldol-addition product."
  });
}

function enolateAlkylation(starting, reagent) {
  const productA = enolateAlkylationVariant(starting, reagent, "wedge");
  if (!productA) return null;
  if (!productA.createdStereocenter) return productA;
  const productB = enolateAlkylationVariant(starting, reagent, "dash");
  return annotateMolecule({
    id: createId(),
    name: `${starting.name} racemic alkylation mixture`,
    formula: productA.formula,
    functionalClass: productA.functionalClass,
    svg: "composite",
    products: [withoutInternalFlag(productA), withoutInternalFlag(productB)],
    tags: [...new Set([...(productA.tags || []), "racemic mixture"])],
    functionalGroups: productA.functionalGroups || [],
    pKaSites: productA.pKaSites || [],
    note: `${productA.note} Alkylation at a planar enolate can create a new stereocenter, so both enantiomers are drawn.`
  });
}

function enolateAlkylationVariant(starting, reagent, stereo = "") {
  if (!reagent?.graph) return null;
  const electrophile = findSn2AlkylLeavingGroup(reagent.graph);
  if (!electrophile) return null;
  const graph = cloneGraph(starting.graph);
  const enolate = findEnolateCenter(graph);
  if (!enolate) return null;
  restoreEnolateCarbonyl(enolate, graph);
  const reference = bondsForAtom(reagent.graph, electrophile.carbon.id)
    .map((bond) => otherAtom(reagent.graph, bond, electrophile.carbon.id))
    .find((atom) => atom && atom.id !== electrophile.atom.id);
  const merged = mergeGraphForNewBond(graph, reagent.graph, electrophile.carbon.id, enolate.alpha, {
    referenceId: reference?.id,
    referenceMode: "chain",
    preferredNeighbor: enolate.carbon
  });
  const alkylCarbon = atomById(graph, merged.idMap[electrophile.carbon.id]);
  const mergedLeaving = atomById(graph, merged.idMap[electrophile.atom.id]);
  if (mergedLeaving) removeAtom(graph, mergedLeaving.id);
  graph.bonds.push({ id: createId(), from: enolate.alpha.id, to: alkylCarbon.id, order: "single" });
  const newBond = graph.bonds.find((bond) => sameBond(bond, enolate.alpha.id, alkylCarbon.id));
  const createdStereocenter = createsLikelyStereocenter(graph, enolate.alpha.id);
  if (createdStereocenter && newBond) newBond.stereo = stereo;
  else if (newBond) newBond.stereo = oppositeStereo(electrophile.bond.stereo || "");
  normalizeCarbonylGeometryFromCarbonNeighbors(graph, enolate.carbon, enolate.oxygen);
  removeCounterIonsIfNeutral(graph);
  graph.selectedAtomId = alkylCarbon.id;
  const product = annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} alkylation product`,
    functionalClass: inferMolecule(graph).functionalClass,
    note: "The enolate alpha carbon attacks the primary alkyl halide by SN2 C-alkylation. If the electrophilic carbon is stereogenic, SN2 gives inversion."
  });
  product.createdStereocenter = createdStereocenter;
  return product;
}

function withoutInternalFlag(product) {
  const copy = { ...product };
  delete copy.createdStereocenter;
  return copy;
}

function normalizeTetrahedralAlkoxide(graph, center, oxygen, incomingCarbon) {
  const neighbors = bondsForAtom(graph, center.id)
    .map((bond) => otherAtom(graph, bond, center.id))
    .filter(Boolean);
  const carbonNeighbors = neighbors.filter((atom) => atom.element === "C" && atom.id !== incomingCarbon.id);
  const anchorAngle = Math.atan2(incomingCarbon.y - center.y, incomingCarbon.x - center.x);
  const neighborAngles = carbonNeighbors.map((atom) => Math.atan2(atom.y - center.y, atom.x - center.x));
  const baseCandidates = [
    anchorAngle + (109 * Math.PI / 180),
    anchorAngle - (109 * Math.PI / 180),
    anchorAngle + (126 * Math.PI / 180),
    anchorAngle - (126 * Math.PI / 180),
    anchorAngle + Math.PI
  ];
  const extraCandidates = neighborAngles.flatMap((angle) => [
    angle + (109 * Math.PI / 180),
    angle - (109 * Math.PI / 180)
  ]);
  const candidates = [...baseCandidates, ...extraCandidates];
  const best = candidates
    .map((angle) => {
      const x = center.x + Math.cos(angle) * 54;
      const y = center.y + Math.sin(angle) * 54;
      const minAtomDistance = minOrDefault(graph.atoms
        .filter((atom) => ![oxygen.id, center.id].includes(atom.id))
        .map((atom) => Math.hypot(x - atom.x, y - atom.y)), 999);
      const anglePenalty = neighborAngles.some((used) => angleDistance(angle, used) < 0.62) ? 120 : 0;
      const incomingPenalty = angleDistance(angle, anchorAngle) < 0.85 ? 160 : 0;
      const uprightBonus = y < center.y ? 28 : 0;
      return { x, y, score: minAtomDistance * 2 + uprightBonus - anglePenalty - incomingPenalty };
    })
    .sort((a, b) => b.score - a.score)[0];
  oxygen.x = best.x;
  oxygen.y = best.y;
}

function alkylChainLengthFromHalide(graph, halide) {
  const visit = (atomId, previousId) => {
    const nextCarbons = carbonNeighbors(graph, atomId).filter((id) => id !== previousId);
    if (!nextCarbons.length) return 1;
    return 1 + Math.max(...nextCarbons.map((id) => visit(id, atomId)));
  };
  return visit(halide.carbon.id, "");
}

function appendZigzagAlkylChain(graph, parentAtom, preferredNeighbor, carbonCount, stereo = "") {
  let previous = parentAtom;
  let reference = preferredNeighbor;
  let firstAdded = null;
  for (let index = 0; index < carbonCount; index += 1) {
    const position = index === 0
      ? trigonalSubstituentPosition(graph, previous, reference)
      : nextZigzagExtensionPosition(graph, previous, reference);
    const atom = { id: createId(), element: "C", x: position.x, y: position.y };
    graph.atoms.push(atom);
    graph.bonds.push({ id: createId(), from: previous.id, to: atom.id, order: "single", stereo: index === 0 ? stereo : "" });
    if (!firstAdded) firstAdded = atom;
    reference = previous;
    previous = atom;
  }
  return firstAdded || parentAtom;
}

function nextZigzagExtensionPosition(graph, atom, previousAtom) {
  const angle = Math.atan2(previousAtom.y - atom.y, previousAtom.x - atom.x);
  const candidates = [angle + (120 * Math.PI / 180), angle - (120 * Math.PI / 180)];
  const center = graphCenter(graph);
  return candidates
    .map((candidate) => {
      const x = atom.x + Math.cos(candidate) * 58;
      const y = atom.y + Math.sin(candidate) * 58;
      const crowdPenalty = minOrDefault(graph.atoms.map((existing) => Math.hypot(x - existing.x, y - existing.y)), 999) < 42 ? 250 : 0;
      return { x, y, score: Math.hypot(x - center.x, y - center.y) - crowdPenalty };
    })
    .sort((a, b) => b.score - a.score)[0];
}

function findEnolateCenter(graph) {
  for (const oxygen of graph.atoms.filter((atom) => atom.element === "O" && atom.charge < 0)) {
    const carbon = bondsForAtom(graph, oxygen.id).map((bond) => otherAtom(graph, bond, oxygen.id)).find((atom) => atom?.element === "C");
    if (!carbon) continue;
    const alphaBond = bondsForAtom(graph, carbon.id).find((bond) => bond.order === "double" && bothElements(graph, bond, "C", "C"));
    if (!alphaBond) continue;
    return { oxygen, carbon, alpha: otherAtom(graph, alphaBond, carbon.id), alphaBond, carbonylBond: bondsForAtom(graph, carbon.id).find((bond) => otherAtom(graph, bond, carbon.id)?.id === oxygen.id) };
  }
  return null;
}

function restoreEnolateCarbonyl(enolate, graph = null) {
  enolate.oxygen.charge = 0;
  enolate.carbonylBond.order = "double";
  enolate.alphaBond.order = "single";
  if (graph) normalizeCarbonylGeometryFromCarbonNeighbors(graph, enolate.carbon, enolate.oxygen);
}

function normalizeCarbonylGeometryFromCarbonNeighbors(graph, carbon, oxygen) {
  if (!graph || !carbon || !oxygen) return;
  const carbonNeighbors = bondsForAtom(graph, carbon.id)
    .map((bond) => otherAtom(graph, bond, carbon.id))
    .filter((atom) => atom?.element === "C");
  if (carbonNeighbors.length >= 2) {
    const vectors = carbonNeighbors.slice(0, 2).map((atom) => {
      const dx = atom.x - carbon.x;
      const dy = atom.y - carbon.y;
      const length = Math.hypot(dx, dy) || 1;
      return { x: dx / length, y: dy / length };
    });
    const sx = vectors[0].x + vectors[1].x;
    const sy = vectors[0].y + vectors[1].y;
    const length = Math.hypot(sx, sy) || 1;
    oxygen.x = carbon.x - (sx / length) * 58;
    oxygen.y = carbon.y - (sy / length) * 58;
    return;
  }
  if (carbonNeighbors.length === 1) {
    const referenceAngle = Math.atan2(carbonNeighbors[0].y - carbon.y, carbonNeighbors[0].x - carbon.x);
    const currentAngle = Math.atan2(oxygen.y - carbon.y, oxygen.x - carbon.x);
    const candidates = [referenceAngle - (120 * Math.PI / 180), referenceAngle + (120 * Math.PI / 180)];
    const bestAngle = angleDistance(currentAngle, candidates[0]) <= angleDistance(currentAngle, candidates[1]) ? candidates[0] : candidates[1];
    placeAtomAtAngle(oxygen, carbon, bestAngle, 58);
  }
}

function normalizeCarbonylGeometryFromVisibleNeighbors(graph, carbon, oxygen) {
  if (!graph || !carbon || !oxygen) return;
  const neighbors = bondsForAtom(graph, carbon.id)
    .map((bond) => otherAtom(graph, bond, carbon.id))
    .filter((atom) => atom && atom.id !== oxygen.id && !["Na", "Li", "K", "Mg", "Cu"].includes(atom.element));
  const carbonNeighbors = neighbors.filter((atom) => atom.element === "C");
  if (carbonNeighbors.length >= 2) {
    normalizeCarbonylGeometryFromCarbonNeighbors(graph, carbon, oxygen);
    return;
  }
  if (neighbors.length >= 2) {
    const vectors = neighbors.slice(0, 2).map((atom) => {
      const dx = atom.x - carbon.x;
      const dy = atom.y - carbon.y;
      const length = Math.hypot(dx, dy) || 1;
      return { x: dx / length, y: dy / length };
    });
    const sx = vectors[0].x + vectors[1].x;
    const sy = vectors[0].y + vectors[1].y;
    const length = Math.hypot(sx, sy) || 1;
    oxygen.x = carbon.x - (sx / length) * 58;
    oxygen.y = carbon.y - (sy / length) * 58;
    return;
  }
  normalizeCarbonylGeometryFromCarbonNeighbors(graph, carbon, oxygen);
}

function removeCounterIonsIfNeutral(graph) {
  if (graph.atoms.some((atom) => atom.charge < 0)) return;
  graph.atoms
    .filter((atom) => ["Li", "Na", "K", "Mg", "Cu"].includes(atom.element) && atom.charge > 0)
    .map((atom) => atom.id)
    .forEach((id) => removeAtom(graph, id));
}

function mergeGraphForNewBond(targetGraph, sourceGraph, sourceAnchorId, targetAnchor, options = {}) {
  const sourceAnchor = atomById(sourceGraph, sourceAnchorId);
  const anchorPosition = trigonalSubstituentPosition(targetGraph, targetAnchor, options.preferredNeighbor);
  const incomingAngle = Math.atan2(anchorPosition.y - targetAnchor.y, anchorPosition.x - targetAnchor.x);
  const desiredReferenceAngle = desiredMergedReferenceAngle(incomingAngle, targetGraph, targetAnchor, anchorPosition, options.referenceMode);
  const sourceReference = options.referenceId ? atomById(sourceGraph, options.referenceId) : null;
  const sourceReferenceAngle = sourceReference
    ? Math.atan2(sourceReference.y - sourceAnchor.y, sourceReference.x - sourceAnchor.x)
    : 0;
  const rotation = sourceReference ? desiredReferenceAngle - sourceReferenceAngle : 0;
  const idMap = {};
  sourceGraph.atoms.forEach((atom) => {
    const id = createId();
    const rotated = rotatePoint(atom.x, atom.y, sourceAnchor.x, sourceAnchor.y, rotation);
    idMap[atom.id] = id;
    targetGraph.atoms.push({
      ...atom,
      id,
      x: rotated.x + anchorPosition.x - sourceAnchor.x,
      y: rotated.y + anchorPosition.y - sourceAnchor.y
    });
  });
  sourceGraph.bonds.forEach((bond) => {
    targetGraph.bonds.push({ ...bond, id: createId(), from: idMap[bond.from], to: idMap[bond.to] });
  });
  return { idMap };
}

function desiredMergedReferenceAngle(incomingAngle, targetGraph, targetAnchor, anchorPosition, mode) {
  if (mode === "chain") {
    const candidates = [incomingAngle + (120 * Math.PI / 180), incomingAngle - (120 * Math.PI / 180)];
    const center = graphCenter(targetGraph);
    return candidates
      .map((angle) => {
        const x = anchorPosition.x + Math.cos(angle) * 58;
        const y = anchorPosition.y + Math.sin(angle) * 58;
        return { angle, score: Math.hypot(x - center.x, y - center.y) };
      })
      .sort((a, b) => b.score - a.score)[0].angle;
  }
  if (mode === "trigonal") {
    return incomingAngle - (120 * Math.PI / 180);
  }
  return incomingAngle;
}

function rotatePoint(x, y, cx, cy, angle) {
  const dx = x - cx;
  const dy = y - cy;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return {
    x: cx + dx * cos - dy * sin,
    y: cy + dx * sin + dy * cos
  };
}

function normalizeReducedCarbonylAlcoholGeometry(graph, carbon, oxygen) {
  if (!carbon || !oxygen) return;
  const carbonNeighbors = bondsForAtom(graph, carbon.id)
    .map((bond) => otherAtom(graph, bond, carbon.id))
    .filter((atom) => atom?.element === "C");
  if (carbonNeighbors.length >= 2) {
    const vectors = carbonNeighbors.slice(0, 2).map((atom) => {
      const dx = atom.x - carbon.x;
      const dy = atom.y - carbon.y;
      const length = Math.hypot(dx, dy) || 1;
      return { x: dx / length, y: dy / length };
    });
    const sx = vectors[0].x + vectors[1].x;
    const sy = vectors[0].y + vectors[1].y;
    const length = Math.hypot(sx, sy) || 1;
    oxygen.x = carbon.x - (sx / length) * 58;
    oxygen.y = carbon.y - (sy / length) * 58;
    return;
  }
  if (carbonNeighbors.length === 1) {
    const referenceAngle = Math.atan2(carbonNeighbors[0].y - carbon.y, carbonNeighbors[0].x - carbon.x);
    const currentAngle = Math.atan2(oxygen.y - carbon.y, oxygen.x - carbon.x);
    const candidates = [referenceAngle - (120 * Math.PI / 180), referenceAngle + (120 * Math.PI / 180)];
    const bestAngle = angleDistance(currentAngle, candidates[0]) <= angleDistance(currentAngle, candidates[1]) ? candidates[0] : candidates[1];
    placeAtomAtAngle(oxygen, carbon, bestAngle, 58);
  }
}

function keepCarbonylOxygenUpright(graph, carbon, oxygen) {
  if (!carbon || !oxygen) return;
  oxygen.x = carbon.x;
  oxygen.y = carbon.y - 58;
}

function chlorinateHydroxyGroup(starting, options = {}) {
  const acidProduct = convertCarboxylicAcidToAcidChloride(starting);
  if (acidProduct) return acidProduct;
  return replaceAlcoholWithHalide(starting, "Cl", "Thionyl chloride", "alkyl chloride", {
    invert: Boolean(options.invert),
    stereoLabel: options.invert ? "with pyridine, inversion conditions" : "without pyridine, retention/SNi conditions"
  });
}

function brominateHydroxyGroup(starting) {
  return replaceAlcoholWithHalide(starting, "Br", "Phosphorus tribromide", "alkyl bromide", { invert: true });
}

function replaceAlcoholWithHalide(starting, element, reagentName, productClass, options = {}) {
  const graph = cloneGraph(starting.graph);
  const alcohol = findReplaceableAlcoholCenter(graph);
  if (!alcohol) return null;
  const invertsAtStereocenter = createsLikelyStereocenter(graph, alcohol.carbon.id);
  if (invertsAtStereocenter && options.invert) alcohol.bond.stereo = oppositeStereo(alcohol.bond.stereo || randomStereo());
  if (invertsAtStereocenter && !options.invert && !alcohol.bond.stereo) alcohol.bond.stereo = randomStereo();
  alcohol.oxygen.element = element;
  alcohol.oxygen.charge = 0;
  graph.selectedAtomId = alcohol.oxygen.id;
  const stereoNote = invertsAtStereocenter
    ? ` The reacting carbon is stereogenic, so this product is drawn with ${options.invert ? "inversion" : "retention"} of configuration${options.stereoLabel ? ` (${options.stereoLabel})` : ""}.`
    : "";
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} ${productClass} product`,
    functionalClass: productClass,
    note: `${reagentName} replaces the alcohol OH with ${element} to form an ${productClass}.${stereoNote}`
  });
}

function convertCarboxylicAcidToAcidChloride(starting) {
  const graph = cloneGraph(starting.graph);
  const acid = findCarboxylicAcid(graph);
  if (!acid) return null;
  acid.singleO.element = "Cl";
  acid.singleO.charge = 0;
  normalizeAcylChlorideGeometry(graph, acid);
  graph.selectedAtomId = acid.singleO.id;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} acid chloride`,
    functionalClass: "acid chloride",
    note: "Thionyl chloride converts the carboxylic acid OH into Cl, forming the acid chloride."
  });
}

function findReplaceableAlcoholCenter(graph) {
  for (const oxygen of graph.atoms.filter((atom) => atom.element === "O")) {
    if (oxygen.charge) continue;
    const bonds = bondsForAtom(graph, oxygen.id);
    if (bonds.length !== 1 || bonds[0].order !== "single") continue;
    const carbon = otherAtom(graph, bonds[0], oxygen.id);
    if (!carbon || carbon.element !== "C") continue;
    if (carbonylOxygen(graph, carbon.id)) continue;
    if (carbonNeighborCount(graph, carbon.id) >= 3) continue;
    return { oxygen, carbon, bond: bonds[0] };
  }
  return null;
}

function hydrogenateAlkene(starting) {
  const graph = cloneGraph(starting.graph);
  const alkene = findAlkene(graph);
  if (!alkene) return null;
  alkene.bond.order = "single";
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} hydrogenation product`,
    functionalClass: inferMolecule(graph).functionalClass,
    note: "Catalytic hydrogenation reduces the alkene to an alkane."
  });
}

function epoxidizeAlkene(starting) {
  const productA = epoxidationVariant(starting, 1, "wedge");
  if (!productA) return null;
  const stereoCount = productA.graph.bonds.filter((bond) => bond.stereo).length;
  if (!stereoCount) return productA;
  const productB = epoxidationVariant(starting, -1, "dash");
  const preexistingStereo = starting.graph?.bonds?.some((bond) => bond.stereo);
  return annotateMolecule({
    id: createId(),
    name: `${starting.name} ${preexistingStereo ? "epoxide diastereomer mixture" : "racemic epoxide mixture"}`,
    formula: productA.formula,
    functionalClass: productA.functionalClass,
    svg: "composite",
    products: [productA, productB],
    tags: [...new Set([...(productA.tags || []), preexistingStereo ? "diastereomeric mixture" : "racemic mixture"])],
    functionalGroups: productA.functionalGroups || [],
    pKaSites: productA.pKaSites || [],
    note: `Peroxyacid epoxidation can occur from either face of the alkene, giving ${preexistingStereo ? "diastereomeric epoxides" : "an enantiomeric pair"} when new stereocenter(s) are formed.`
  });
}

function epoxidationVariant(starting, side = 1, stereo = "wedge") {
  const graph = cloneGraph(starting.graph);
  const alkene = findAlkene(graph);
  if (!alkene) return null;
  alkene.bond.order = "single";
  alkene.bond.stereo = "";
  const oxygenPosition = epoxideOxygenPosition(graph, alkene.left, alkene.right, side);
  const oxygen = { id: createId(), element: "O", x: oxygenPosition.x, y: oxygenPosition.y };
  graph.atoms.push(oxygen);
  const leftOxygenBond = { id: createId(), from: alkene.left.id, to: oxygen.id, order: "single" };
  const rightOxygenBond = { id: createId(), from: alkene.right.id, to: oxygen.id, order: "single" };
  graph.bonds.push(leftOxygenBond, rightOxygenBond);
  assignEpoxideStereochemistry(graph, alkene.left, alkene.right, leftOxygenBond, rightOxygenBond, stereo);
  graph.selectedAtomId = oxygen.id;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} epoxide`,
    functionalClass: "epoxide",
    note: "mCPBA epoxidizes the alkene by concerted oxygen transfer, preserving the alkene geometry in the three-membered epoxide ring."
  });
}

function assignEpoxideStereochemistry(graph, leftCarbon, rightCarbon, leftOxygenBond, rightOxygenBond, stereo = "wedge") {
  const leftStereo = createsLikelyStereocenter(graph, leftCarbon.id);
  const rightStereo = createsLikelyStereocenter(graph, rightCarbon.id);
  if (leftStereo) leftOxygenBond.stereo = stereo;
  if (rightStereo) rightOxygenBond.stereo = stereo;
  if (!leftStereo) leftOxygenBond.stereo = "";
  if (!rightStereo) rightOxygenBond.stereo = "";
}

function epoxideOxygenPosition(graph, left, right, side = 1) {
  const midX = (left.x + right.x) / 2;
  const midY = (left.y + right.y) / 2;
  const dx = right.x - left.x;
  const dy = right.y - left.y;
  const length = Math.hypot(dx, dy) || 1;
  const normals = [
    { x: -dy / length, y: dx / length },
    { x: dy / length, y: -dx / length }
  ];
  if (side !== 0) {
    const normal = normals[side > 0 ? 0 : 1];
    return { x: midX + normal.x * 48, y: midY + normal.y * 48 };
  }
  const center = graphCenter(graph);
  return normals
    .map((normal) => {
      const x = midX + normal.x * 48;
      const y = midY + normal.y * 48;
      return { x, y, score: Math.hypot(x - center.x, y - center.y) };
    })
    .sort((a, b) => b.score - a.score)[0];
}

function reactEpoxide(starting, reagentId, reagent = null) {
  const graph = cloneGraph(starting.graph);
  const epoxide = findEpoxide(graph);
  if (!epoxide) return null;
  const { acid, basic } = epoxideOpener(reagentId, reagent);
  if (!acid && !basic) return null;

  const leftSubstitution = epoxideCarbonSubstitution(graph, epoxide.left.id, epoxide.right.id);
  const rightSubstitution = epoxideCarbonSubstitution(graph, epoxide.right.id, epoxide.left.id);
  const equalSubstitution = leftSubstitution === rightSubstitution;
  const equivalentCarbons = equalSubstitution && epoxideCarbonsEquivalent(graph, epoxide);
  if (equalSubstitution && !equivalentCarbons) {
    const products = [
      epoxideOpeningVariant(starting, reagentId, reagent, epoxide.left.id),
      epoxideOpeningVariant(starting, reagentId, reagent, epoxide.right.id)
    ].filter(Boolean);
    if (products.length > 1) {
      const opener = acid || basic;
      return annotateMolecule({
        id: createId(),
        name: `${starting.name} epoxide-opening regioisomers`,
        formula: products[0].formula,
        functionalClass: products[0].functionalClass,
        svg: "composite",
        products,
        tags: [...new Set([...(products[0].tags || []), "regioisomeric mixture"])],
        functionalGroups: products[0].functionalGroups || [],
        pKaSites: products[0].pKaSites || [],
        note: `${acid ? "Acid-catalyzed" : "Basic/nucleophilic"} epoxide opening: the epoxide carbons are equally substituted but not equivalent, so ${opener.label} can attack either carbon to give regioisomeric anti-opening products.`
      });
    }
  }
  const attackCarbon = acid
    ? (rightSubstitution > leftSubstitution ? epoxide.right : epoxide.left)
    : (leftSubstitution <= rightSubstitution ? epoxide.left : epoxide.right);
  const regioPhrase = equalSubstitution
    ? (equivalentCarbons ? "either equivalent" : "either equally substituted")
    : (acid ? "more substituted" : "less substituted");
  return epoxideOpeningVariant(starting, reagentId, reagent, attackCarbon.id, regioPhrase);
}

function epoxideOpeningVariant(starting, reagentId, reagent = null, attackCarbonId, regioPhrase = "") {
  const graph = cloneGraph(starting.graph);
  const epoxide = findEpoxide(graph);
  if (!epoxide) return null;
  const { acid, basic } = epoxideOpener(reagentId, reagent);
  const opener = acid || basic;
  if (!opener) return null;
  const attackCarbon = atomById(graph, attackCarbonId);
  if (!attackCarbon) return null;
  const oxygenCarbon = attackCarbon.id === epoxide.left.id ? epoxide.right : epoxide.left;
  const brokenBond = graph.bonds.find((bond) => sameBond(bond, epoxide.oxygen.id, attackCarbon.id));
  graph.bonds = graph.bonds.filter((bond) => bond.id !== brokenBond?.id);
  epoxide.oxygen.charge = acid ? 0 : -1;
  normalizeOpenedEpoxideAlcoholGeometry(graph, epoxide.oxygen, oxygenCarbon, attackCarbon);
  if (!acid && opener.counterIon) addCounterIon(graph, epoxide.oxygen, opener.counterIon);

  let added = null;
  if (opener.element !== "H") {
    added = addEpoxideOpeningSubstituent(graph, attackCarbon, oxygenCarbon, opener.element);
    if (opener.element === "O" && opener.alkylCount) attachAlkylToHeteroAtom(graph, added.atom, opener.alkylCount);
    const attackIsStereo = createsLikelyStereocenter(graph, attackCarbon.id);
    const oxygenCarbonIsStereo = createsLikelyStereocenter(graph, oxygenCarbon.id);
    const originalOxygenBond = graph.bonds.find((bond) => sameBond(bond, epoxide.oxygen.id, oxygenCarbon.id));
    if (attackIsStereo) added.bond.stereo = "dash";
    if (originalOxygenBond && oxygenCarbonIsStereo) originalOxygenBond.stereo = attackIsStereo ? "wedge" : "dash";
    if (originalOxygenBond && !oxygenCarbonIsStereo) originalOxygenBond.stereo = "";
  }
  graph.selectedAtomId = added?.atom.id || epoxide.oxygen.id;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} epoxide-opening product`,
    functionalClass: opener.productClass,
    note: `${acid ? "Acid-catalyzed" : "Basic/nucleophilic"} epoxide opening: ${opener.label} attacks the ${regioPhrase || (acid ? "more substituted" : "less substituted")} epoxide carbon in an anti opening pattern.`
  });
}

function epoxideCarbonsEquivalent(graph, epoxide) {
  return atomEnvironmentSignature(graph, epoxide.left.id, epoxide.right.id, 3) === atomEnvironmentSignature(graph, epoxide.right.id, epoxide.left.id, 3);
}

function epoxideOpener(reagentId, reagent = null) {
  const acidOpeners = {
    h3o: { element: "O", label: "water", productClass: "trans diol" },
    "h2o-h2so4": { element: "O", label: "water", productClass: "trans diol" },
    hbr: { element: "Br", label: "bromide", productClass: "halohydrin" },
    hcl: { element: "Cl", label: "chloride", productClass: "halohydrin" }
  };
  const basicOpeners = {
    naoh: { element: "O", label: "hydroxide", productClass: "alkoxide diol intermediate", counterIon: "Na" },
    naoet: { element: "O", label: "ethoxide", productClass: "beta-ethoxy alkoxide", alkylCount: 2, counterIon: "Na" },
    meoh: { element: "O", label: "methanol", productClass: "beta-methoxy alcohol", alkylCount: 1 },
    etoh: { element: "O", label: "ethanol", productClass: "beta-ethoxy alcohol", alkylCount: 2 },
    lialh4: { element: "H", label: "hydride", productClass: "alkoxide", counterIon: "Li" }
  };
  const acid = acidOpeners[reagentId] || null;
  let basic = basicOpeners[reagentId] || null;
  const alkoxide = reagent?.graph ? findAlkoxideOxygen(reagent.graph) : null;
  if (!basic && alkoxide) {
    const alkylCount = alkylChainLengthFromHetero(reagent.graph, alkoxide);
    basic = {
      element: "O",
      label: reagent.name || "alkoxide",
      productClass: "beta-alkoxy alkoxide",
      alkylCount: Math.max(1, alkylCount),
      counterIon: counterIonForAnion(reagent.graph, alkoxide) || "Na"
    };
  }
  return { acid, basic };
}

function alkylChainLengthFromHetero(graph, heteroAtom) {
  const carbon = carbonNeighborForHeteroAtom(graph, heteroAtom);
  if (!carbon) return 0;
  const visit = (atomId, previousId) => {
    const nextCarbons = carbonNeighbors(graph, atomId).filter((id) => id !== previousId);
    if (!nextCarbons.length) return 1;
    return 1 + Math.max(...nextCarbons.map((id) => visit(id, atomId)));
  };
  return visit(carbon.id, heteroAtom.id);
}

function counterIonForAnion(graph, anionAtom) {
  if (!graph || !anionAtom) return "";
  return graph.atoms.find((atom) => ["Na", "Li", "K", "Mg", "Cu"].includes(atom.element) && atom.charge > 0)?.element || "";
}

function findEpoxide(graph) {
  for (const oxygen of graph.atoms.filter((atom) => atom.element === "O")) {
    const carbonBonds = bondsForAtom(graph, oxygen.id)
      .filter((bond) => bond.order === "single")
      .map((bond) => ({ bond, atom: otherAtom(graph, bond, oxygen.id) }))
      .filter((item) => item.atom?.element === "C");
    if (carbonBonds.length !== 2) continue;
    const [left, right] = carbonBonds.map((item) => item.atom);
    const ccBond = graph.bonds.find((bond) => sameBond(bond, left.id, right.id) && bond.order === "single");
    if (ccBond) return { oxygen, left, right, ccBond, oxygenBonds: carbonBonds.map((item) => item.bond) };
  }
  return null;
}

function isPeroxyacid(graph) {
  if (!graph) return false;
  return graph.atoms.some((carbon) => {
    if (carbon.element !== "C") return false;
    const hasCarbonyl = bondsForAtom(graph, carbon.id).some((bond) => bond.order === "double" && otherAtom(graph, bond, carbon.id)?.element === "O");
    if (!hasCarbonyl) return false;
    const singleO = bondsForAtom(graph, carbon.id)
      .map((bond) => ({ bond, atom: otherAtom(graph, bond, carbon.id) }))
      .find((item) => item.bond.order === "single" && item.atom?.element === "O");
    if (!singleO) return false;
    return bondsForAtom(graph, singleO.atom.id).some((bond) => bond.order === "single" && otherAtom(graph, bond, singleO.atom.id)?.element === "O");
  });
}

function sameBond(bond, firstId, secondId) {
  return (bond.from === firstId && bond.to === secondId) || (bond.from === secondId && bond.to === firstId);
}

function epoxideCarbonSubstitution(graph, carbonId, otherEpoxideCarbonId) {
  return carbonNeighbors(graph, carbonId).filter((id) => id !== otherEpoxideCarbonId).length;
}

function normalizeOpenedEpoxideAlcoholGeometry(graph, oxygen, carbon, attackCarbon) {
  const angle = Math.atan2(attackCarbon.y - carbon.y, attackCarbon.x - carbon.x);
  const candidates = [angle + (120 * Math.PI / 180), angle - (120 * Math.PI / 180)];
  const center = graphCenter(graph);
  const best = candidates
    .map((candidate) => {
      const x = carbon.x + Math.cos(candidate) * 58;
      const y = carbon.y + Math.sin(candidate) * 58;
      const crowdPenalty = minOrDefault(graph.atoms
        .filter((atom) => atom.id !== oxygen.id)
        .map((atom) => Math.hypot(x - atom.x, y - atom.y)), 999) < 44 ? 260 : 0;
      return { angle: candidate, score: Math.hypot(x - center.x, y - center.y) - crowdPenalty };
    })
    .sort((a, b) => b.score - a.score)[0];
  placeAtomAtAngle(oxygen, carbon, best.angle, 58);
}

function addEpoxideOpeningSubstituent(graph, carbon, otherCarbon, element) {
  const position = epoxideOpeningSubstituentPosition(graph, carbon, otherCarbon);
  const atom = { id: createId(), element, x: position.x, y: position.y };
  const bond = { id: createId(), from: carbon.id, to: atom.id, order: "single" };
  graph.atoms.push(atom);
  graph.bonds.push(bond);
  return { atom, bond };
}

function epoxideOpeningSubstituentPosition(graph, carbon, otherCarbon) {
  const referenceAngle = Math.atan2(otherCarbon.y - carbon.y, otherCarbon.x - carbon.x);
  const candidates = [referenceAngle + (120 * Math.PI / 180), referenceAngle - (120 * Math.PI / 180)];
  const center = graphCenter(graph);
  const neighbors = bondsForAtom(graph, carbon.id)
    .map((bond) => otherAtom(graph, bond, carbon.id))
    .filter(Boolean);
  const scored = candidates.map((angle) => {
    const x = carbon.x + Math.cos(angle) * 58;
    const y = carbon.y + Math.sin(angle) * 58;
    const crowdPenalty = minOrDefault(graph.atoms.map((atom) => Math.hypot(x - atom.x, y - atom.y)), 999) < 44 ? 280 : 0;
    const overlapPenalty = neighbors.some((atom) => {
      const neighborAngle = Math.atan2(atom.y - carbon.y, atom.x - carbon.x);
      return Math.abs(Math.cos(angle - neighborAngle)) > 0.94;
    }) ? 240 : 0;
    return { x, y, score: Math.hypot(x - center.x, y - center.y) - crowdPenalty - overlapPenalty };
  }).sort((a, b) => b.score - a.score);
  return { x: scored[0].x, y: scored[0].y };
}

function addAcrossAlkene(starting, reagentId) {
  const graph = cloneGraph(starting.graph);
  const alkene = findAlkene(graph);
  if (!alkene) return null;

  const leftSubstitution = alkeneCarbonSubstitution(graph, alkene.left.id, alkene.right.id);
  const rightSubstitution = alkeneCarbonSubstitution(graph, alkene.right.id, alkene.left.id);
  const leftMoreSubstituted = leftSubstitution > rightSubstitution;
  const rightMoreSubstituted = rightSubstitution > leftSubstitution;
  const equalSubstitution = leftSubstitution === rightSubstitution;
  const moreSubstituted = rightMoreSubstituted ? alkene.right : alkene.left;
  const lessSubstituted = leftMoreSubstituted ? alkene.right : alkene.left;
  const equivalentCarbons = equalSubstitution && alkeneCarbonsEquivalent(graph, alkene);

  if (reagentId === "br2" && producesStereochemicalDibromide(graph, alkene)) {
    return racemicDibromideProduct(starting, alkene);
  }
  if (reagentId === "br2") return dibromideSingleProduct(starting);

  if (["hbr", "hcl", "h2o-h2so4", "bh3-h2o2"].includes(reagentId) && equalSubstitution && !equivalentCarbons) {
    return alkeneRegioisomericMixture(starting, reagentId, alkene);
  }

  const additionPlan = alkeneAdditionPlan(reagentId, {
    graph,
    moreSubstituted,
    lessSubstituted,
    equalSubstitution,
    equivalentCarbons,
    alkene
  });
  if (!additionPlan) return null;
  if (additionPlan.stereogenic && reagentId !== "br2") {
    return racemicAlkeneProduct(starting, reagentId, additionPlan.addTo.id, additionPlan.other.id, additionPlan);
  }

  alkene.bond.order = "single";
  let productLabel = additionPlan.productLabel;
  let note = additionPlan.note;
  if (reagentId !== "br2") {
    addSubstituentToAlkeneCarbon(graph, additionPlan.addTo, additionPlan.other, additionPlan.element, {
      preferCenteredTrigonal: additionPlan.useCenteredGeometry,
      preferTrigonal: additionPlan.stereogenic,
      preferChainZigzag: reagentId === "bh3-h2o2" && !additionPlan.stereogenic,
      preferBranch: false
    });
  }
  if (reagentId === "br2") {
    const leftIsStereo = createsLikelyStereocenter(graph, alkene.left.id);
    const rightIsStereo = createsLikelyStereocenter(graph, alkene.right.id);
    const leftBr = addSubstituentToAlkeneCarbon(graph, alkene.left, alkene.right, "Br", { preferCenteredTrigonal: leftIsStereo, preferChainZigzag: !leftIsStereo });
    const rightBr = addSubstituentToAlkeneCarbon(graph, alkene.right, alkene.left, "Br", { preferCenteredTrigonal: rightIsStereo, preferChainZigzag: !rightIsStereo });
    if (leftIsStereo) leftBr.bond.stereo = "wedge";
    if (rightIsStereo) rightBr.bond.stereo = "dash";
    productLabel = "dibromination product";
    note = "Bromine adds across the alkene to form a vicinal dibromide. Anti stereochemistry is expected.";
  }

  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} ${productLabel}`,
    functionalClass: inferMolecule(graph).functionalClass,
    note
  });
}

function alkeneAdditionPlan(reagentId, context) {
  const { graph, moreSubstituted, lessSubstituted, equalSubstitution, equivalentCarbons, alkene } = context;
  const addTo = {
    hbr: moreSubstituted,
    hcl: moreSubstituted,
    "h2o-h2so4": moreSubstituted,
    "bh3-h2o2": lessSubstituted
  }[reagentId];
  if (!addTo) return null;
  const other = addTo.id === alkene.left.id ? alkene.right : alkene.left;
  const element = reagentId === "hbr" ? "Br" : reagentId === "hcl" ? "Cl" : "O";
  const labels = {
    hbr: ["hydrobromination product", "HBr adds Markovnikov: Br attaches to the more substituted alkene carbon."],
    hcl: ["hydrochlorination product", "HCl adds Markovnikov: Cl attaches to the more substituted alkene carbon."],
    "h2o-h2so4": ["hydration product", "Acid-catalyzed hydration gives the Markovnikov alcohol."],
    "bh3-h2o2": ["hydroboration-oxidation product", "Hydroboration-oxidation gives the anti-Markovnikov alcohol by syn addition."]
  };
  const substituentStereo = willBeStereocenterAfterAddition(graph, addTo.id, other.id, element);
  const synHydrogenStereo = reagentId === "bh3-h2o2" && willBeStereocenterAfterAddition(graph, other.id, addTo.id, "H");
  const stereogenic = substituentStereo || synHydrogenStereo;
  const useCenteredGeometry = ["hbr", "hcl", "h2o-h2so4"].includes(reagentId);
  const equivalenceNote = equalSubstitution
    ? (equivalentCarbons ? " The alkene carbons are equivalent, so only one constitutional product is drawn." : " The alkene carbons are equally substituted but not equivalent, so regioisomeric products may form.")
    : "";
  return { addTo, other, element, productLabel: labels[reagentId][0], note: `${labels[reagentId][1]}${equivalenceNote}`, stereogenic, useCenteredGeometry, substituentStereo, synHydrogenStereo };
}

function alkeneRegioisomericMixture(starting, reagentId, alkene) {
  const products = [];
  [alkene.left, alkene.right].forEach((addTo) => {
    const other = addTo.id === alkene.left.id ? alkene.right : alkene.left;
    const element = reagentId === "hbr" ? "Br" : reagentId === "hcl" ? "Cl" : "O";
    if (willBeStereocenterAfterAddition(starting.graph, addTo.id, other.id, element)) {
      products.push(alkeneAdditionVariant(starting, reagentId, addTo.id, other.id, "wedge"));
      products.push(alkeneAdditionVariant(starting, reagentId, addTo.id, other.id, "dash"));
    } else {
      products.push(alkeneAdditionVariant(starting, reagentId, addTo.id, other.id, ""));
    }
  });
  const uniqueProducts = products;
  if (uniqueProducts.length === 1) return uniqueProducts[0];
  const label = {
    hbr: "hydrobromination",
    hcl: "hydrochlorination",
    "h2o-h2so4": "hydration",
    "bh3-h2o2": "hydroboration-oxidation"
  }[reagentId];
  return annotateMolecule({
    id: createId(),
    name: `${starting.name} ${label} product mixture`,
    formula: uniqueProducts[0].formula,
    functionalClass: uniqueProducts[0].functionalClass,
    svg: "composite",
    products: uniqueProducts,
    tags: [...new Set([...(uniqueProducts[0].tags || []), "regioisomeric mixture"])],
    functionalGroups: uniqueProducts[0].functionalGroups || [],
    pKaSites: uniqueProducts[0].pKaSites || [],
    note: `The alkene carbons are equally substituted but not equivalent, so ${label} can give constitutional products from either placement. Any product that creates a stereocenter is shown as an enantiomeric pair; achiral/meso products are drawn with normal bonds.`
  });
}

function racemicAlkeneProduct(starting, reagentId, addToId, otherId, plan) {
  const productA = alkeneAdditionVariant(starting, reagentId, addToId, otherId, "wedge");
  const productB = alkeneAdditionVariant(starting, reagentId, addToId, otherId, "dash");
  const noteMap = {
    hbr: "HBr forms a planar carbocation; attack from either face gives a racemic mixture.",
    hcl: "HCl forms a planar carbocation; attack from either face gives a racemic mixture.",
    "h2o-h2so4": "Acid-catalyzed hydration forms a planar carbocation; attack from either face gives a racemic alcohol mixture.",
    "bh3-h2o2": "Hydroboration-oxidation is syn and anti-Markovnikov; approach from either face gives an enantiomeric pair when a stereocenter forms."
  };
  return annotateMolecule({
    id: createId(),
    name: `${starting.name} racemic mixture`,
    formula: productA.formula,
    functionalClass: productA.functionalClass,
    svg: "composite",
    products: [productA, productB],
    tags: [...new Set([...(productA.tags || []), "racemic mixture"])],
    functionalGroups: productA.functionalGroups || [],
    pKaSites: productA.pKaSites || [],
    note: `${plan.note} ${noteMap[reagentId] || "This reaction gives a racemic mixture."}`
  });
}

function racemicDibromideProduct(starting, alkene) {
  const productA = dibromideVariant(starting, alkene, "wedge");
  const productB = dibromideVariant(starting, alkene, "dash");
  return annotateMolecule({
    id: createId(),
    name: `${starting.name} racemic dibromide mixture`,
    formula: productA.formula,
    functionalClass: productA.functionalClass,
    svg: "composite",
    products: [productA, productB],
    tags: [...new Set([...(productA.tags || []), "racemic mixture"])],
    functionalGroups: productA.functionalGroups || [],
    pKaSites: productA.pKaSites || [],
    note: "Bromine adds anti across the alkene. Because stereochemical products are possible, the product is drawn as an enantiomeric pair."
  });
}

function dibromideSingleProduct(starting) {
  const graph = cloneGraph(starting.graph);
  const alkene = findAlkene(graph);
  alkene.bond.order = "single";
  addSubstituentToAlkeneCarbon(graph, alkene.left, alkene.right, "Br", { preferChainZigzag: true });
  addSubstituentToAlkeneCarbon(graph, alkene.right, alkene.left, "Br", { preferChainZigzag: true });
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} dibromination product`,
    functionalClass: inferMolecule(graph).functionalClass,
    note: "Bromine adds across the alkene to form a vicinal dibromide."
  });
}

function dibromideVariant(starting, originalAlkene, stereo) {
  const graph = cloneGraph(starting.graph);
  const alkene = findAlkene(graph);
  alkene.bond.order = "single";
  const leftBr = addSubstituentToAlkeneCarbon(graph, alkene.left, alkene.right, "Br", { preferCenteredTrigonal: true });
  const rightBr = addSubstituentToAlkeneCarbon(graph, alkene.right, alkene.left, "Br", { preferCenteredTrigonal: true });
  const leftIsStereo = createsLikelyStereocenter(graph, alkene.left.id);
  const rightIsStereo = createsLikelyStereocenter(graph, alkene.right.id);
  if (!leftIsStereo) straightenNonstereogenicDibromideBond(graph, leftBr.atom, alkene.left, alkene.right);
  if (!rightIsStereo) straightenNonstereogenicDibromideBond(graph, rightBr.atom, alkene.right, alkene.left);
  if (leftIsStereo) leftBr.bond.stereo = stereo;
  if (rightIsStereo) rightBr.bond.stereo = leftIsStereo ? oppositeStereo(stereo) : stereo;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} dibromide enantiomer`,
    functionalClass: inferMolecule(graph).functionalClass,
    note: ""
  });
}

function straightenNonstereogenicDibromideBond(graph, bromine, carbon, otherCarbon) {
  const position = chainZigzagPosition(graph, carbon, otherCarbon);
  bromine.x = position.x;
  bromine.y = position.y;
}

function oppositeStereo(stereo) {
  if (!stereo) return "";
  return stereo === "wedge" ? "dash" : "wedge";
}

function alkeneAdditionVariant(starting, reagentId, addToId, otherId, stereo = "") {
  const graph = cloneGraph(starting.graph);
  const alkene = findAlkene(graph);
  alkene.bond.order = "single";
  const addTo = atomById(graph, addToId);
  const other = atomById(graph, otherId);
  const element = reagentId === "hbr" ? "Br" : reagentId === "hcl" ? "Cl" : "O";
  const added = addSubstituentToAlkeneCarbon(graph, addTo, other, element, {
    preferCenteredTrigonal: Boolean(stereo) || ["hbr", "hcl", "h2o-h2so4"].includes(reagentId),
    preferChainZigzag: reagentId === "bh3-h2o2" && !stereo,
    preferBranch: false
  });
  if (stereo && willBeStereocenterAfterAddition(starting.graph, addToId, otherId, element)) added.bond.stereo = stereo;
  if (reagentId === "bh3-h2o2" && stereo && willBeStereocenterAfterAddition(starting.graph, otherId, addToId, "H")) {
    const hydrogen = addSubstituentToAlkeneCarbon(graph, other, addTo, "H", { preferCenteredTrigonal: true });
    hydrogen.bond.stereo = stereo;
  }
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} enantiomer`,
    functionalClass: inferMolecule(graph).functionalClass,
    note: ""
  });
}

function annotateGraphProduct({ starting, graph, name, functionalClass, note }) {
  const validationErrors = validateProductGraph(graph);
  return annotateMolecule({
    id: createId(),
    name,
    formula: inferFormula(graph),
    functionalClass: functionalClass || inferMolecule(graph).functionalClass,
    svg: "custom",
    graph,
    validationErrors,
    note
  });
}

function findAlkene(graph) {
  const bond = graph.bonds.find((item) => item.order === "double" && bothElements(graph, item, "C", "C") && !isAromaticLikeBond(graph, item));
  if (!bond) return null;
  return { bond, left: atomById(graph, bond.from), right: atomById(graph, bond.to) };
}

function findAlkyne(graph) {
  const bond = graph.bonds.find((item) => item.order === "triple" && bothElements(graph, item, "C", "C"));
  if (!bond) return null;
  return { bond, left: atomById(graph, bond.from), right: atomById(graph, bond.to) };
}

function reactAlkyne(starting, reagentId, equivalents = 1) {
  if (!findAlkyne(starting.graph)) return null;
  if (["h2-pd", "lindlar", "na-nh3"].includes(reagentId)) return reduceAlkyne(starting, reagentId);
  if (reagentId === "bh3-h2o2") return hydroborateAlkyne(starting);
  if (["o3-zn", "o3-h2o2"].includes(reagentId)) return ozonolyzeAlkyne(starting);
  if (["hbr", "hcl"].includes(reagentId)) return hydrohalogenateAlkyne(starting, reagentId, equivalents);
  if (reagentId === "br2") return halogenateAlkyne(starting, equivalents);
  return null;
}

function reduceAlkyne(starting, reagentId) {
  const graph = cloneGraph(starting.graph);
  const alkyne = findAlkyne(graph);
  if (!alkyne) return null;
  alkyne.bond.order = reagentId === "h2-pd" ? "single" : "double";
  if (reagentId === "lindlar") alkyne.bond.stereo = "Z";
  if (reagentId === "na-nh3") alkyne.bond.stereo = "E";
  const labels = {
    "h2-pd": ["alkane hydrogenation product", "Catalytic hydrogenation fully reduces an alkyne to an alkane."],
    lindlar: ["Z alkene product", "Poisoned catalyst hydrogenation stops at the Z alkene."],
    "na-nh3": ["E alkene product", "Dissolving metal reduction converts an alkyne to the E alkene."]
  };
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} ${labels[reagentId][0]}`,
    functionalClass: inferMolecule(graph).functionalClass,
    note: labels[reagentId][1]
  });
}

function hydroborateAlkyne(starting) {
  const graph = cloneGraph(starting.graph);
  const alkyne = findAlkyne(graph);
  if (!alkyne) return null;
  const leftSubstitution = alkyneCarbonSubstitution(graph, alkyne.left.id, alkyne.right.id);
  const rightSubstitution = alkyneCarbonSubstitution(graph, alkyne.right.id, alkyne.left.id);
  const target = leftSubstitution <= rightSubstitution ? alkyne.left : alkyne.right;
  alkyne.bond.order = "single";
  const oxygen = addCarbonylOxygenAtFormerPiPartner(graph, target, target.id === alkyne.left.id ? alkyne.right : alkyne.left);
  if (implicitHydrogenCount(graph, target.id) > 0) addExplicitAldehydeHydrogens(graph, target, oxygen);
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} hydroboration-oxidation product`,
    functionalClass: inferMolecule(graph).functionalClass,
    note: tautomerizationNote("Alkyne hydroboration-oxidation gives anti-Markovnikov addition to form an enol first. The enol tautomerizes to the carbonyl product: terminal alkynes give aldehydes and internal alkynes give ketones.")
  });
}

function tautomerizationNote(note) {
  return `${note} This keto-enol tautomerization is why the final drawing is a carbonyl rather than an alcohol on an alkene.`;
}

function ozonolyzeAlkyne(starting) {
  const graph = cloneGraph(starting.graph);
  const alkyne = findAlkyne(graph);
  if (!alkyne) return null;
  alkyne.bond.order = "double";
  const products = ozonolysisFragments(graph, alkyne, "o3-h2o2").map((fragment, index) => annotateGraphProduct({
    starting,
    graph: fragment,
    name: `${starting.name} alkyne ozonolysis fragment ${index + 1}`,
    functionalClass: inferMolecule(fragment).functionalClass,
    note: ""
  }));
  return annotateMolecule({
    id: createId(),
    name: `${starting.name} alkyne ozonolysis products`,
    formula: products.map((product) => product.formula).join(" + "),
    functionalClass: products.map((product) => product.functionalClass).join(" + "),
    svg: "composite",
    products,
    tags: [...new Set(products.flatMap((product) => product.tags || []))],
    functionalGroups: [...new Set(products.flatMap((product) => product.functionalGroups || []))],
    pKaSites: [...new Set(products.flatMap((product) => product.pKaSites || []).map((site) => `${site.label}|${site.value}`))].map((key) => {
      const [label, value] = key.split("|");
      return { label, value };
    }),
    note: "Alkyne ozonolysis cleaves the C≡C after converting the drawing to a planar alkene-like geometry; terminal alkyne carbons are shown as carboxylic acid fragments in this simplified rule set, and fully substituted alkyne carbons give ketones."
  });
}

function hydrohalogenateAlkyne(starting, reagentId, equivalents = 1) {
  const excess = equivalents > 1 || state.assumeExcess;
  if (!excess) return alkyneVinylHalideProducts(starting, reagentId);
  const graph = cloneGraph(starting.graph);
  const alkyne = findAlkyne(graph);
  if (!alkyne) return null;
  const element = reagentId === "hbr" ? "Br" : "Cl";
  const leftSubstitution = alkyneCarbonSubstitution(graph, alkyne.left.id, alkyne.right.id);
  const rightSubstitution = alkyneCarbonSubstitution(graph, alkyne.right.id, alkyne.left.id);
  const markovnikovCarbon = rightSubstitution > leftSubstitution ? alkyne.right : alkyne.left;
  alkyne.bond.order = "single";
  addTetrahedralSubstituent(graph, markovnikovCarbon, element);
  addTetrahedralSubstituent(graph, markovnikovCarbon, element);
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} geminal dihalide product`,
    functionalClass: inferMolecule(graph).functionalClass,
    note: `Excess ${reagentId.toUpperCase()} adds Markovnikov twice to the alkyne to give a geminal dihalide.`
  });
}

function alkyneVinylHalideProducts(starting, reagentId) {
  const productA = alkyneVinylHalideVariant(starting, reagentId, "Z");
  if (!productA) return null;
  if (!alkyneHydrohalogenationCanGiveEZ(starting.graph)) return productA;
  const productB = alkyneVinylHalideVariant(starting, reagentId, "E");
  return annotateMolecule({
    id: createId(),
    name: `${starting.name} vinyl halide stereoisomers`,
    formula: productA.formula,
    functionalClass: productA.functionalClass,
    svg: "composite",
    products: [productA, productB],
    tags: [...new Set([...(productA.tags || []), "E/Z mixture"])],
    functionalGroups: productA.functionalGroups || [],
    pKaSites: productA.pKaSites || [],
    note: `One equivalent of ${reagentId.toUpperCase()} adds Markovnikov to the alkyne to give vinyl halides. Because this ordinary hydrohalogenation is not strongly stereospecific, both E and Z alkene geometries are shown when both can exist.`
  });
}

function alkyneVinylHalideVariant(starting, reagentId, stereo = "Z") {
  const graph = cloneGraph(starting.graph);
  const alkyne = findAlkyne(graph);
  if (!alkyne) return null;
  const element = reagentId === "hbr" ? "Br" : "Cl";
  const leftSubstitution = alkyneCarbonSubstitution(graph, alkyne.left.id, alkyne.right.id);
  const rightSubstitution = alkyneCarbonSubstitution(graph, alkyne.right.id, alkyne.left.id);
  const markovnikovCarbon = rightSubstitution > leftSubstitution ? alkyne.right : alkyne.left;
  const other = markovnikovCarbon.id === alkyne.left.id ? alkyne.right : alkyne.left;
  const canGiveEZ = alkyneHydrohalogenationCanGiveEZ(graph);
  alkyne.bond.order = "double";
  alkyne.bond.stereo = canGiveEZ ? stereo : "";
  addSubstituentToAlkeneCarbon(graph, markovnikovCarbon, other, element, { preferCenteredTrigonal: true });
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} ${stereo} vinyl halide product`,
    functionalClass: inferMolecule(graph).functionalClass,
    note: `One equivalent of ${reagentId.toUpperCase()} adds Markovnikov to the alkyne to give a vinyl halide.`
  });
}

function alkyneHydrohalogenationCanGiveEZ(graph) {
  const alkyne = findAlkyne(graph);
  if (!alkyne) return false;
  return alkyneCarbonSubstitution(graph, alkyne.left.id, alkyne.right.id) > 0
    && alkyneCarbonSubstitution(graph, alkyne.right.id, alkyne.left.id) > 0;
}

function addTetrahedralSubstituent(graph, carbon, element) {
  const position = tetrahedralSubstituentPosition(graph, carbon);
  const id = createId();
  const atom = { id, element, x: position.x, y: position.y };
  graph.atoms.push(atom);
  graph.bonds.push({ id: createId(), from: carbon.id, to: id, order: "single" });
  graph.selectedAtomId = id;
  return atom;
}

function halogenateAlkyne(starting, equivalents = 1) {
  const graph = cloneGraph(starting.graph);
  const alkyne = findAlkyne(graph);
  if (!alkyne) return null;
  alkyne.bond.order = equivalents > 1 || state.assumeExcess ? "single" : "double";
  addSubstituentToAlkeneCarbon(graph, alkyne.left, alkyne.right, "Br", { preferCenteredTrigonal: true });
  addSubstituentToAlkeneCarbon(graph, alkyne.right, alkyne.left, "Br", { preferCenteredTrigonal: true });
  if (equivalents > 1 || state.assumeExcess) {
    addSubstituentToAlkeneCarbon(graph, alkyne.left, alkyne.right, "Br", { preferBranch: true });
    addSubstituentToAlkeneCarbon(graph, alkyne.right, alkyne.left, "Br", { preferBranch: true });
  }
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} ${equivalents > 1 || state.assumeExcess ? "tetrabromide" : "dibromoalkene"} product`,
    functionalClass: inferMolecule(graph).functionalClass,
    note: `${equivalents > 1 || state.assumeExcess ? "Excess bromine adds twice across the alkyne to form a tetrabromide." : "One equivalent of bromine adds across the alkyne to form a dibromoalkene."}`
  });
}

function addCarbonylOxygenAtFormerPiPartner(graph, carbon, partner) {
  const dx = partner.x - carbon.x;
  const dy = partner.y - carbon.y;
  const length = Math.hypot(dx, dy) || 1;
  const oxygen = { id: createId(), element: "O", x: carbon.x + (dx / length) * 58, y: carbon.y + (dy / length) * 58 };
  graph.atoms.push(oxygen);
  graph.bonds.push({ id: createId(), from: carbon.id, to: oxygen.id, order: "double" });
  return oxygen;
}

function alkyneCarbonSubstitution(graph, carbonId, otherAlkyneCarbonId) {
  return carbonNeighbors(graph, carbonId).filter((id) => id !== otherAlkyneCarbonId).length;
}

function ozonolyzeAlkene(starting, reagentId) {
  const graph = cloneGraph(starting.graph);
  const alkene = findAlkene(graph);
  if (!alkene) return null;
  const products = ozonolysisFragments(graph, alkene, reagentId).map((fragment, index) => annotateGraphProduct({
    starting,
    graph: fragment,
    name: `${starting.name} ozonolysis fragment ${index + 1}`,
    functionalClass: inferMolecule(fragment).functionalClass,
    note: ""
  }));
  if (!products.length) return null;
  const mode = reagentId === "o3-h2o2" ? "oxidative" : "reductive";
  return annotateMolecule({
    id: createId(),
    name: `${starting.name} ${mode} ozonolysis products`,
    formula: products.map((product) => product.formula).join(" + "),
    functionalClass: products.map((product) => product.functionalClass).join(" + "),
    svg: "composite",
    products,
    tags: [...new Set(products.flatMap((product) => product.tags || []))],
    functionalGroups: [...new Set(products.flatMap((product) => product.functionalGroups || []))],
    pKaSites: [...new Set(products.flatMap((product) => product.pKaSites || []).map((site) => `${site.label}|${site.value}`))].map((key) => {
      const [label, value] = key.split("|");
      return { label, value };
    }),
    note: `${mode[0].toUpperCase()}${mode.slice(1)} ozonolysis cleaves the C=C into carbonyl fragments.${reagentId === "o3-h2o2" ? " Aldehyde fragments are oxidized to carboxylic acids." : ""}`
  });
}

function ozonolysisFragments(graph, alkene, reagentId) {
  const partnerPositions = new Map([
    [alkene.left.id, { x: alkene.right.x, y: alkene.right.y }],
    [alkene.right.id, { x: alkene.left.x, y: alkene.left.y }]
  ]);
  const carbonData = [alkene.left, alkene.right].map((carbon) => ({
    carbon,
    hadHydrogen: implicitHydrogenCount(graph, carbon.id) > 0,
    partnerPosition: partnerPositions.get(carbon.id)
  }));
  graph.bonds = graph.bonds.filter((bond) => bond !== alkene.bond);
  carbonData.forEach(({ carbon, hadHydrogen, partnerPosition }) => {
    const dx = partnerPosition.x - carbon.x;
    const dy = partnerPosition.y - carbon.y;
    const length = Math.hypot(dx, dy) || 1;
    const oxygen = { id: createId(), element: "O", x: carbon.x + (dx / length) * 58, y: carbon.y + (dy / length) * 58 };
    graph.atoms.push(oxygen);
    graph.bonds.push({ id: createId(), from: carbon.id, to: oxygen.id, order: "double" });
    if (reagentId === "o3-h2o2" && hadHydrogen) {
      const singleO = addAttachedAtomAtBestAngle(graph, carbon.id, "O", "single");
      normalizeCarboxylateGeometry(graph, { carbon, doubleO: oxygen, singleO: atomById(graph, singleO.to) });
    } else if (hadHydrogen) {
      addExplicitAldehydeHydrogens(graph, carbon, oxygen);
    }
  });
  return connectedComponents(graph).map((ids) => subgraphFromAtomIds(graph, ids));
}

function addExplicitAldehydeHydrogens(graph, carbon, oxygen) {
  const needed = implicitHydrogenCount(graph, carbon.id);
  if (needed <= 0) return;
  const oxygenAngle = Math.atan2(oxygen.y - carbon.y, oxygen.x - carbon.x);
  const carbonNeighbor = bondsForAtom(graph, carbon.id)
    .map((bond) => otherAtom(graph, bond, carbon.id))
    .find((atom) => atom?.element === "C");
  const angles = carbonNeighbor
    ? [oppositeTrigonalAngle(oxygenAngle, Math.atan2(carbonNeighbor.y - carbon.y, carbonNeighbor.x - carbon.x))]
    : [oxygenAngle + (120 * Math.PI / 180), oxygenAngle - (120 * Math.PI / 180)];
  angles.slice(0, needed).forEach((angle) => {
    const id = createId();
    graph.atoms.push({ id, element: "H", x: carbon.x + Math.cos(angle) * 46, y: carbon.y + Math.sin(angle) * 46 });
    graph.bonds.push({ id: createId(), from: carbon.id, to: id, order: "single" });
  });
}

function oppositeTrigonalAngle(firstAngle, secondAngle) {
  const vectors = [
    { x: Math.cos(firstAngle), y: Math.sin(firstAngle) },
    { x: Math.cos(secondAngle), y: Math.sin(secondAngle) }
  ];
  const sx = vectors[0].x + vectors[1].x;
  const sy = vectors[0].y + vectors[1].y;
  return Math.atan2(-sy, -sx);
}

function connectedComponents(graph) {
  const remaining = new Set(graph.atoms.map((atom) => atom.id));
  const components = [];
  while (remaining.size) {
    const start = [...remaining][0];
    const stack = [start];
    const ids = new Set();
    remaining.delete(start);
    while (stack.length) {
      const current = stack.pop();
      ids.add(current);
      bondsForAtom(graph, current).forEach((bond) => {
        const next = otherAtom(graph, bond, current)?.id;
        if (next && remaining.has(next)) {
          remaining.delete(next);
          stack.push(next);
        }
      });
    }
    components.push([...ids]);
  }
  return components;
}

function subgraphFromAtomIds(graph, ids) {
  const idSet = new Set(ids);
  const minX = Math.min(...ids.map((id) => atomById(graph, id).x));
  const minY = Math.min(...ids.map((id) => atomById(graph, id).y));
  const atoms = ids.map((id, index) => {
    const atom = atomById(graph, id);
    return { ...atom, id: `f${index + 1}`, x: atom.x - minX, y: atom.y - minY };
  });
  const idMap = new Map(ids.map((id, index) => [id, `f${index + 1}`]));
  const bonds = graph.bonds
    .filter((bond) => idSet.has(bond.from) && idSet.has(bond.to))
    .map((bond, index) => ({ ...bond, id: `fb${index + 1}`, from: idMap.get(bond.from), to: idMap.get(bond.to) }));
  return { atoms, bonds, selectedAtomId: atoms[0]?.id, history: [] };
}

function isAromaticLikeBond(graph, bond) {
  const ring = aromaticSixMemberRingContainingBond(graph, bond);
  if (!ring) return false;
  const ringBonds = ring.map((atomId, index) => {
    const nextId = ring[(index + 1) % ring.length];
    return graph.bonds.find((item) => sameBond(item, atomId, nextId));
  }).filter(Boolean);
  return ringBonds.length === 6 && ringBonds.filter((item) => item.order === "double").length >= 3;
}

function aromaticSixMemberRingContainingBond(graph, bond) {
  const start = bond.from;
  const target = bond.to;
  const carbonIds = new Set(graph.atoms.filter((atom) => atom.element === "C").map((atom) => atom.id));
  const visit = (currentId, path) => {
    if (path.length > 6) return null;
    const nextIds = carbonNeighbors(graph, currentId).filter((id) => {
      if (!carbonIds.has(id)) return false;
      if (currentId === start && id === target) return false;
      return id === target || !path.includes(id);
    });
    for (const nextId of nextIds) {
      if (nextId === target && path.length === 5) return [...path, target];
      if (nextId !== target) {
        const found = visit(nextId, [...path, nextId]);
        if (found) return found;
      }
    }
    return null;
  };
  return visit(start, [start]);
}

function alkeneCarbonSubstitution(graph, carbonId, otherAlkeneCarbonId) {
  return carbonNeighbors(graph, carbonId).filter((id) => id !== otherAlkeneCarbonId).length;
}

function alkeneCarbonsEquivalent(graph, alkene) {
  return atomEnvironmentSignature(graph, alkene.left.id, alkene.right.id, 3) === atomEnvironmentSignature(graph, alkene.right.id, alkene.left.id, 3);
}

function addSubstituentToAlkeneCarbon(graph, carbon, otherAlkeneCarbon, element, options = {}) {
  const position = substituentPosition(graph, carbon, otherAlkeneCarbon, options);
  const id = createId();
  const bond = { id: createId(), from: carbon.id, to: id, order: "single" };
  graph.atoms.push({ id, element, x: position.x, y: position.y });
  graph.bonds.push(bond);
  graph.selectedAtomId = id;
  return { atom: atomById(graph, id), bond };
}

function substituentPosition(graph, carbon, otherAlkeneCarbon, options = {}) {
  if (options.preferCenteredTrigonal) return centeredTrigonalSubstituentPosition(graph, carbon, otherAlkeneCarbon);
  if (isRingLikeCarbon(graph, carbon)) return radialSubstituentPosition(graph, carbon);
  if (options.preferTrigonal) return trigonalSubstituentPosition(graph, carbon, otherAlkeneCarbon);
  if (options.preferChainZigzag) return chainZigzagPosition(graph, carbon, otherAlkeneCarbon);
  if (options.preferBranch) return zigzagBranchPosition(graph, carbon, otherAlkeneCarbon);
  const bondAngle = Math.atan2(carbon.y - otherAlkeneCarbon.y, carbon.x - otherAlkeneCarbon.x);
  const bondUnit = { x: Math.cos(bondAngle), y: Math.sin(bondAngle) };
  const neighbors = bondsForAtom(graph, carbon.id)
    .map((bond) => otherAtom(graph, bond, carbon.id))
    .filter(Boolean);
  const standardAngles = [-150, -120, -60, -30, 30, 60, 120, 150, 180, 0].map((angle) => angle * Math.PI / 180);
  const candidates = standardAngles.map((angle) => ({ x: Math.cos(angle) * 58, y: Math.sin(angle) * 58, angle }));
  const center = graphCenter(graph);
  const scored = candidates.map((candidate) => {
    const x = carbon.x + candidate.x;
    const y = carbon.y + candidate.y;
    const minDistance = minOrDefault(graph.atoms
      .filter((atom) => atom.id !== carbon.id)
      .map((atom) => Math.hypot(x - atom.x, y - atom.y)), 999);
    const awayFromCenter = Math.hypot(x - center.x, y - center.y);
    const normalized = Math.abs(Math.cos(candidate.angle - bondAngle));
    const branchBonus = normalized < 0.45 ? (options.preferBranch ? 260 : 40) : 0;
    const extensionPenalty = normalized > 0.92 && options.preferBranch ? 180 : 0;
    const usedAnglePenalty = neighbors.some((atom) => {
      const neighborAngle = Math.atan2(atom.y - carbon.y, atom.x - carbon.x);
      return Math.abs(Math.cos(candidate.angle - neighborAngle)) > 0.96;
    }) ? 140 : 0;
    const crowdPenalty = minDistance < 54 ? 420 : minDistance < 68 ? 180 : 0;
    return { x, y, score: minDistance * 2 + awayFromCenter + branchBonus - extensionPenalty - usedAnglePenalty - crowdPenalty };
  }).sort((a, b) => b.score - a.score);
  return { x: scored[0].x, y: scored[0].y };
}

function graphCenter(graph) {
  return {
    x: graph.atoms.reduce((sum, atom) => sum + atom.x, 0) / graph.atoms.length,
    y: graph.atoms.reduce((sum, atom) => sum + atom.y, 0) / graph.atoms.length
  };
}

function minOrDefault(values, fallback) {
  if (!values.length) return fallback;
  return values.reduce((min, value) => Math.min(min, value), values[0]);
}

function centeredTrigonalSubstituentPosition(graph, carbon, preferredNeighbor = null) {
  const neighbors = bondsForAtom(graph, carbon.id)
    .map((bond) => otherAtom(graph, bond, carbon.id))
    .filter(Boolean);
  const carbonNeighbors = neighbors.filter((atom) => atom.element === "C");
  const visibleCarbonNeighbors = [
    ...(preferredNeighbor?.element === "C" ? [preferredNeighbor] : []),
    ...carbonNeighbors.filter((atom) => atom.id !== preferredNeighbor?.id)
  ];
  if (visibleCarbonNeighbors.length >= 2) {
    const vectors = visibleCarbonNeighbors.slice(0, 2).map((atom) => {
      const dx = atom.x - carbon.x;
      const dy = atom.y - carbon.y;
      const length = Math.hypot(dx, dy) || 1;
      return { x: dx / length, y: dy / length };
    });
    const sx = vectors[0].x + vectors[1].x;
    const sy = vectors[0].y + vectors[1].y;
    const length = Math.hypot(sx, sy) || 1;
    return { x: carbon.x - (sx / length) * 58, y: carbon.y - (sy / length) * 58 };
  }
  return trigonalSubstituentPosition(graph, carbon, preferredNeighbor);
}

function trigonalSubstituentPosition(graph, carbon, preferredNeighbor = null) {
  const neighbors = bondsForAtom(graph, carbon.id)
    .map((bond) => otherAtom(graph, bond, carbon.id))
    .filter(Boolean);
  const carbonNeighbors = neighbors.filter((atom) => atom.element === "C");
  const visibleCarbonNeighbors = [
    ...(preferredNeighbor?.element === "C" ? [preferredNeighbor] : []),
    ...carbonNeighbors.filter((atom) => atom.id !== preferredNeighbor?.id)
  ];
  if (visibleCarbonNeighbors.length >= 2) {
    const vectors = visibleCarbonNeighbors.slice(0, 2).map((atom) => {
      const dx = atom.x - carbon.x;
      const dy = atom.y - carbon.y;
      const length = Math.hypot(dx, dy) || 1;
      return { x: dx / length, y: dy / length };
    });
    const sx = vectors[0].x + vectors[1].x;
    const sy = vectors[0].y + vectors[1].y;
    const length = Math.hypot(sx, sy) || 1;
    return { x: carbon.x - (sx / length) * 58, y: carbon.y - (sy / length) * 58 };
  }
  const reference = preferredNeighbor || visibleCarbonNeighbors[0] || neighbors[0];
  if (reference) {
    const angle = Math.atan2(reference.y - carbon.y, reference.x - carbon.x);
    const candidates = [angle + (120 * Math.PI / 180), angle - (120 * Math.PI / 180)];
    const center = graphCenter(graph);
    const best = candidates
      .map((candidate) => {
        const x = carbon.x + Math.cos(candidate) * 58;
        const y = carbon.y + Math.sin(candidate) * 58;
        return { x, y, score: Math.hypot(x - center.x, y - center.y) };
      })
      .sort((a, b) => b.score - a.score)[0];
    return { x: best.x, y: best.y };
  }
  return { x: carbon.x, y: carbon.y - 58 };
}

function isRingLikeCarbon(graph, carbon) {
  if (!carbon || carbon.element !== "C") return false;
  const carbonAtoms = graph.atoms.filter((atom) => atom.element === "C");
  if (carbonAtoms.length < 5) return false;
  const carbonNeighbors = bondsForAtom(graph, carbon.id)
    .map((bond) => otherAtom(graph, bond, carbon.id))
    .filter((atom) => atom?.element === "C");
  return carbonNeighbors.length >= 2;
}

function radialSubstituentPosition(graph, carbon) {
  const ringAtoms = graph.atoms.filter((atom) => atom.element === "C");
  const center = {
    x: ringAtoms.reduce((sum, atom) => sum + atom.x, 0) / ringAtoms.length,
    y: ringAtoms.reduce((sum, atom) => sum + atom.y, 0) / ringAtoms.length
  };
  const dx = carbon.x - center.x;
  const dy = carbon.y - center.y;
  const length = Math.hypot(dx, dy) || 1;
  return {
    x: carbon.x + (dx / length) * 58,
    y: carbon.y + (dy / length) * 58
  };
}

function zigzagBranchPosition(graph, carbon, otherAlkeneCarbon) {
  const standardAngles = [-120, -60, 60, 120].map((angle) => angle * Math.PI / 180);
  const neighborAngles = bondsForAtom(graph, carbon.id)
    .map((bond) => otherAtom(graph, bond, carbon.id))
    .filter(Boolean)
    .map((atom) => Math.atan2(atom.y - carbon.y, atom.x - carbon.x));
  const center = graphCenter(graph);
  const scored = standardAngles.map((angle) => {
    const x = carbon.x + Math.cos(angle) * 58;
    const y = carbon.y + Math.sin(angle) * 58;
    const awayFromCenter = Math.hypot(x - center.x, y - center.y);
    const overlapPenalty = neighborAngles.some((neighborAngle) => Math.abs(Math.cos(angle - neighborAngle)) > 0.92) ? 500 : 0;
    const minDistance = minOrDefault(graph.atoms.map((atom) => Math.hypot(x - atom.x, y - atom.y)), 999);
    const crowdPenalty = minDistance < 54 ? 420 : minDistance < 68 ? 180 : 0;
    return { x, y, score: awayFromCenter - overlapPenalty - crowdPenalty };
  }).sort((a, b) => b.score - a.score);
  return { x: scored[0].x, y: scored[0].y };
}

function chainZigzagPosition(graph, carbon, otherAlkeneCarbon) {
  const otherNeighbors = bondsForAtom(graph, carbon.id)
    .map((bond) => otherAtom(graph, bond, carbon.id))
    .filter((atom) => atom && atom.id !== otherAlkeneCarbon.id);
  const reference = otherNeighbors[0] || otherAlkeneCarbon;
  const angle = Math.atan2(reference.y - carbon.y, reference.x - carbon.x);
  const candidates = [angle + (120 * Math.PI / 180), angle - (120 * Math.PI / 180)];
  const center = graphCenter(graph);
  const scored = candidates.map((candidate) => {
    const x = carbon.x + Math.cos(candidate) * 58;
    const y = carbon.y + Math.sin(candidate) * 58;
    const awayFromCenter = Math.hypot(x - center.x, y - center.y);
    const minDistance = minOrDefault(graph.atoms.map((atom) => Math.hypot(x - atom.x, y - atom.y)), 999);
    const crowdPenalty = minDistance < 54 ? 420 : minDistance < 68 ? 180 : 0;
    return { x, y, score: awayFromCenter - crowdPenalty };
  }).sort((a, b) => b.score - a.score);
  return { x: scored[0].x, y: scored[0].y };
}

function createsLikelyStereocenter(graph, carbonId) {
  const atom = atomById(graph, carbonId);
  if (!atom || atom.element !== "C") return false;
  const neighbors = bondsForAtom(graph, carbonId).map((bond) => otherAtom(graph, bond, carbonId)).filter(Boolean);
  const implicitHydrogens = Math.max(0, VALENCE.C - explicitBondCount(graph, carbonId));
  if (neighbors.length + implicitHydrogens !== 4) return false;
  if (implicitHydrogens > 1) return false;
  const signatures = neighbors.map((neighbor) => atomEnvironmentSignature(graph, neighbor.id, carbonId));
  if (implicitHydrogens === 1) signatures.push("H");
  return new Set(signatures).size === signatures.length;
}

function willBeStereocenterAfterAddition(graph, carbonId, otherAlkeneCarbonId, addedElement) {
  const atom = atomById(graph, carbonId);
  if (!atom || atom.element !== "C") return false;
  const bonds = bondsForAtom(graph, carbonId);
  const explicitValence = bonds.reduce((sum, bond) => sum + BOND_ORDER[bond.order], 0);
  const alkeneBond = bonds.find((bond) => bond.from === otherAlkeneCarbonId || bond.to === otherAlkeneCarbonId);
  const valenceAfterReducingAlkene = explicitValence - (alkeneBond?.order === "double" ? 1 : 0);
  const hydrogensAfter = Math.max(0, VALENCE.C - (valenceAfterReducingAlkene + 1));
  if (hydrogensAfter > 1) return false;
  const signatures = bonds
    .map((bond) => otherAtom(graph, bond, carbonId))
    .filter((neighbor) => neighbor && neighbor.id !== otherAlkeneCarbonId)
    .map((neighbor) => atomEnvironmentSignature(graph, neighbor.id, carbonId));
  signatures.push(atomEnvironmentSignature(graph, otherAlkeneCarbonId, carbonId));
  signatures.push(addedElement);
  if (hydrogensAfter === 1) signatures.push("H");
  return signatures.length === 4 && new Set(signatures).size === signatures.length;
}

function producesStereochemicalDibromide(graph, alkene) {
  const left = willBeStereocenterAfterAddition(graph, alkene.left.id, alkene.right.id, "Br");
  const right = willBeStereocenterAfterAddition(graph, alkene.right.id, alkene.left.id, "Br");
  return left || right;
}

function atomEnvironmentSignature(graph, atomId, previousId, depth = 2) {
  const atom = atomById(graph, atomId);
  if (!atom) return "";
  if (depth <= 0) return atom.element;
  const branches = bondsForAtom(graph, atomId)
    .filter((bond) => bond.from !== previousId && bond.to !== previousId)
    .map((bond) => `${bond.order}${atomEnvironmentSignature(graph, otherAtom(graph, bond, atomId)?.id, atomId, depth - 1)}`)
    .sort()
    .join(".");
  return `${atom.element}(${branches})`;
}

function findCarboxylicAcid(graph) {
  for (const carbon of graph.atoms.filter((atom) => atom.element === "C")) {
    const doubleO = bondsForAtom(graph, carbon.id)
      .map((bond) => ({ bond, atom: otherAtom(graph, bond, carbon.id) }))
      .find((item) => item.bond.order === "double" && item.atom?.element === "O");
    const singleO = bondsForAtom(graph, carbon.id)
      .map((bond) => ({ bond, atom: otherAtom(graph, bond, carbon.id) }))
      .find((item) => item.bond.order === "single" && item.atom?.element === "O" && !item.atom.charge && implicitHydrogenCount(graph, item.atom.id) > 0);
    if (doubleO && singleO) return { carbon, doubleO: doubleO.atom, singleO: singleO.atom };
  }
  return null;
}

function findEster(graph) {
  for (const carbon of graph.atoms.filter((atom) => atom.element === "C")) {
    const doubleO = bondsForAtom(graph, carbon.id)
      .map((bond) => ({ bond, atom: otherAtom(graph, bond, carbon.id) }))
      .find((item) => item.bond.order === "double" && item.atom?.element === "O");
    if (!doubleO) continue;
    const singleO = bondsForAtom(graph, carbon.id)
      .map((bond) => ({ bond, atom: otherAtom(graph, bond, carbon.id) }))
      .find((item) => item.bond.order === "single"
        && item.atom?.element === "O"
        && !item.atom.charge
        && bondsForAtom(graph, item.atom.id).some((oxygenBond) => otherAtom(graph, oxygenBond, item.atom.id)?.element === "C" && otherAtom(graph, oxygenBond, item.atom.id)?.id !== carbon.id));
    if (singleO) return { carbon, doubleO: doubleO.atom, carbonylBond: doubleO.bond, singleO: singleO.atom, alkoxyBond: singleO.bond };
  }
  return null;
}

function removeEsterAlkoxyGroup(graph, ester) {
  if (!graph || !ester?.singleO) return;
  removeBranchesFromAtom(graph, ester.singleO.id, ester.carbon.id);
  removeAtom(graph, ester.singleO.id);
}

function findAcidChloride(graph) {
  for (const carbon of graph.atoms.filter((atom) => atom.element === "C")) {
    const doubleO = bondsForAtom(graph, carbon.id)
      .map((bond) => ({ bond, atom: otherAtom(graph, bond, carbon.id) }))
      .find((item) => item.bond.order === "double" && item.atom?.element === "O");
    const chlorine = bondsForAtom(graph, carbon.id)
      .map((bond) => ({ bond, atom: otherAtom(graph, bond, carbon.id) }))
      .find((item) => item.bond.order === "single" && item.atom?.element === "Cl");
    if (doubleO && chlorine) return { carbon, doubleO: doubleO.atom, bond: doubleO.bond, chlorine: chlorine.atom, chlorideBond: chlorine.bond };
  }
  return null;
}

function findAcidAnhydride(graph) {
  for (const carbon of graph.atoms.filter((atom) => atom.element === "C")) {
    const found = findAcidAnhydrideAtCarbon(graph, carbon.id);
    if (found) return found;
  }
  return null;
}

function findAcidAnhydrideAtCarbon(graph, carbonId) {
  const carbon = atomById(graph, carbonId);
  if (!carbon) return null;
  const doubleO = bondsForAtom(graph, carbon.id)
    .map((bond) => ({ bond, atom: otherAtom(graph, bond, carbon.id) }))
    .find((item) => item.bond.order === "double" && item.atom?.element === "O");
  if (!doubleO) return null;
  const bridge = bondsForAtom(graph, carbon.id)
    .map((bond) => ({ bond, atom: otherAtom(graph, bond, carbon.id) }))
    .find((item) => item.bond.order === "single" && item.atom?.element === "O" && !item.atom.charge);
  if (!bridge) return null;
  const leavingCarbon = bondsForAtom(graph, bridge.atom.id)
    .map((bond) => otherAtom(graph, bond, bridge.atom.id))
    .find((atom) => atom?.element === "C" && atom.id !== carbon.id && carbonylOxygen(graph, atom.id));
  if (!leavingCarbon) return null;
  const leavingDoubleO = bondsForAtom(graph, leavingCarbon.id)
    .map((bond) => ({ bond, atom: otherAtom(graph, bond, leavingCarbon.id) }))
    .find((item) => item.bond.order === "double" && item.atom?.element === "O")?.atom;
  return { carbon, doubleO: doubleO.atom, bridgeO: bridge.atom, leavingCarbon, leavingDoubleO };
}

function findAmide(graph) {
  for (const carbon of graph.atoms.filter((atom) => atom.element === "C")) {
    const doubleO = bondsForAtom(graph, carbon.id)
      .map((bond) => ({ bond, atom: otherAtom(graph, bond, carbon.id) }))
      .find((item) => item.bond.order === "double" && item.atom?.element === "O");
    const nitrogen = bondsForAtom(graph, carbon.id)
      .map((bond) => ({ bond, atom: otherAtom(graph, bond, carbon.id) }))
      .find((item) => item.bond.order === "single" && item.atom?.element === "N");
    if (doubleO && nitrogen) return { carbon, oxygen: doubleO.atom, carbonylBond: doubleO.bond, nitrogen: nitrogen.atom, nitrogenBond: nitrogen.bond };
  }
  return null;
}

function findEnolizableCarbonyl(graph) {
  return findEnolizableCarbonylSites(graph)[0] || null;
}

function findEnolizableCarbonylSites(graph) {
  const sites = [];
  for (const carbon of graph.atoms.filter((atom) => atom.element === "C")) {
    const carbonyl = bondsForAtom(graph, carbon.id)
      .map((bond) => ({ bond, atom: otherAtom(graph, bond, carbon.id) }))
      .find((item) => item.bond.order === "double" && item.atom?.element === "O");
    if (!carbonyl) continue;
    if (singleBondNitrogen(graph, carbon.id) || singleBondHalogen(graph, carbon.id) || singleBondOxygen(graph, carbon.id, { charged: true })) continue;
    const hasEsterOxygen = singleBondOxygen(graph, carbon.id, { charged: false, carbonAttached: true });
    if (singleBondHydroxyOxygen(graph, carbon.id)) continue;
    const alphaCandidates = bondsForAtom(graph, carbon.id)
      .map((bond) => ({ bond, atom: otherAtom(graph, bond, carbon.id) }))
      .filter((item) => item.atom?.element === "C" && item.bond.order === "single" && implicitHydrogenCount(graph, item.atom.id) > 0)
      .sort((a, b) => carbonNeighborCount(graph, a.atom.id) - carbonNeighborCount(graph, b.atom.id));
    alphaCandidates.forEach((candidate) => {
      sites.push({
        carbon,
        oxygen: carbonyl.atom,
        carbonylBond: carbonyl.bond,
        alpha: candidate.atom,
        alphaBond: candidate.bond,
        type: hasEsterOxygen ? "ester" : "carbonyl"
      });
    });
  }
  return sites;
}

function singleBondHydroxyOxygen(graph, carbonId) {
  return bondsForAtom(graph, carbonId).some((bond) => {
    const oxygen = otherAtom(graph, bond, carbonId);
    if (bond.order !== "single" || oxygen?.element !== "O" || oxygen.charge) return false;
    return implicitHydrogenCount(graph, oxygen.id) > 0;
  });
}

function findEnolate(graph) {
  const alphaBonds = new Set();
  graph.atoms.forEach((oxygen) => {
    if (oxygen.element !== "O" || oxygen.charge >= 0) return;
    const carbon = bondsForAtom(graph, oxygen.id).map((bond) => otherAtom(graph, bond, oxygen.id)).find((atom) => atom?.element === "C");
    if (!carbon) return;
    bondsForAtom(graph, carbon.id).forEach((bond) => {
      if (bond.order === "double" && bothElements(graph, bond, "C", "C")) alphaBonds.add(bond);
    });
  });
  return alphaBonds.size ? { alphaBonds } : null;
}

function implicitHydrogenCount(graph, atomId) {
  const atom = atomById(graph, atomId);
  if (!atom || atom.charge < 0) return 0;
  const explicit = explicitBondCount(graph, atomId);
  if (atom.element === "S") {
    if (atom.charge > 0) return 0;
    return explicit <= 1 ? 1 : 0;
  }
  if (atom.element === "N") {
    const valence = atom.charge > 0 ? 4 : 3;
    return Math.max(0, valence - explicit);
  }
  if (["Na", "Li", "K", "Mg", "Cu"].includes(atom.element)) return 0;
  return Math.max(0, (VALENCE[atom.element] || 0) - explicit);
}

function removeBranchesFromAtom(graph, atomId, keepNeighborId) {
  const branchRoots = bondsForAtom(graph, atomId)
    .map((bond) => otherAtom(graph, bond, atomId))
    .filter((atom) => atom && atom.id !== keepNeighborId)
    .map((atom) => atom.id);
  const toRemove = new Set();
  const collect = (currentId, previousId) => {
    toRemove.add(currentId);
    bondsForAtom(graph, currentId)
      .map((bond) => otherAtom(graph, bond, currentId))
      .filter((atom) => atom && atom.id !== previousId && atom.id !== atomId && atom.id !== keepNeighborId)
      .forEach((atom) => collect(atom.id, currentId));
  };
  branchRoots.forEach((id) => collect(id, atomId));
  [...toRemove].forEach((id) => removeAtom(graph, id));
}

function removeAtom(graph, atomId) {
  const branchIds = bondsForAtom(graph, atomId)
    .map((bond) => otherAtom(graph, bond, atomId))
    .filter(Boolean)
    .map((atom) => atom.id);
  graph.bonds = graph.bonds.filter((bond) => bond.from !== atomId && bond.to !== atomId);
  graph.atoms = graph.atoms.filter((atom) => atom.id !== atomId);
  branchIds.forEach((id) => {
    if (bondsForAtom(graph, id).length === 0 && atomById(graph, id)?.element !== "C") removeAtom(graph, id);
  });
}

function attachAlkylToHeteroAtom(graph, heteroAtom, carbonCount) {
  if (!carbonCount) return;
  const firstPosition = heteroAlkylAttachmentPosition(graph, heteroAtom);
  const firstId = createId();
  graph.atoms.push({ id: firstId, element: "C", x: firstPosition.x, y: firstPosition.y });
  graph.bonds.push({ id: createId(), from: heteroAtom.id, to: firstId, order: "single" });
  let previous = atomById(graph, firstId);
  let reference = heteroAtom;
  for (let index = 2; index <= carbonCount; index += 1) {
    const id = createId();
    const position = nextZigzagExtensionPosition(graph, previous, reference);
    graph.atoms.push({ id, element: "C", x: position.x, y: position.y });
    graph.bonds.push({ id: createId(), from: previous.id, to: id, order: "single" });
    reference = previous;
    previous = atomById(graph, id);
  }
}

function heteroAlkylAttachmentPosition(graph, heteroAtom) {
  const attachedAtomsList = bondsForAtom(graph, heteroAtom.id)
    .map((bond) => otherAtom(graph, bond, heteroAtom.id))
    .filter(Boolean);
  const anchor = attachedAtomsList.find((atom) => atom.element === "C");
  const baseAngle = anchor
    ? Math.atan2(heteroAtom.y - anchor.y, heteroAtom.x - anchor.x)
    : 0;
  const candidates = [
    baseAngle,
    baseAngle + (55 * Math.PI / 180),
    baseAngle - (55 * Math.PI / 180),
    baseAngle + (110 * Math.PI / 180),
    baseAngle - (110 * Math.PI / 180),
    baseAngle + Math.PI
  ];
  const existingAngles = attachedAtomsList.map((atom) => Math.atan2(atom.y - heteroAtom.y, atom.x - heteroAtom.x));
  return candidates
    .map((angle) => {
      const x = heteroAtom.x + Math.cos(angle) * 52;
      const y = heteroAtom.y + Math.sin(angle) * 52;
      const minDistance = minOrDefault(graph.atoms
        .filter((atom) => atom.id !== heteroAtom.id)
        .map((atom) => Math.hypot(x - atom.x, y - atom.y)), 999);
      const anglePenalty = existingAngles.some((used) => angleDistance(angle, used) < 0.72) ? 420 : 0;
      const overlapPenalty = minDistance < 42 ? 620 : minDistance < 58 ? 240 : 0;
      const outwardBonus = anchor ? Math.hypot(x - anchor.x, y - anchor.y) : 0;
      return { x, y, score: minDistance * 2 + outwardBonus - anglePenalty - overlapPenalty };
    })
    .sort((a, b) => b.score - a.score)[0];
}

function normalizeCarboxylateGeometry(graph, acid) {
  const carbonNeighbor = bondsForAtom(graph, acid.carbon.id)
    .map((bond) => otherAtom(graph, bond, acid.carbon.id))
    .find((atom) => atom?.element === "C");
  const referenceAngle = carbonNeighbor
    ? Math.atan2(carbonNeighbor.y - acid.carbon.y, carbonNeighbor.x - acid.carbon.x)
    : 150 * Math.PI / 180;
  const candidates = [referenceAngle - (120 * Math.PI / 180), referenceAngle + (120 * Math.PI / 180)];
  const currentDoubleAngle = Math.atan2(acid.doubleO.y - acid.carbon.y, acid.doubleO.x - acid.carbon.x);
  const doubleIndex = angleDistance(currentDoubleAngle, candidates[0]) <= angleDistance(currentDoubleAngle, candidates[1]) ? 0 : 1;
  const singleIndex = doubleIndex === 0 ? 1 : 0;
  placeAtomAtAngle(acid.doubleO, acid.carbon, candidates[doubleIndex], 58);
  placeAtomAtAngle(acid.singleO, acid.carbon, candidates[singleIndex], 58);
}

function normalizeAcylChlorideGeometry(graph, acid) {
  const carbonNeighbor = bondsForAtom(graph, acid.carbon.id)
    .map((bond) => otherAtom(graph, bond, acid.carbon.id))
    .find((atom) => atom?.element === "C");
  const referenceAngle = carbonNeighbor
    ? Math.atan2(carbonNeighbor.y - acid.carbon.y, carbonNeighbor.x - acid.carbon.x)
    : 150 * Math.PI / 180;
  const candidates = [referenceAngle - (120 * Math.PI / 180), referenceAngle + (120 * Math.PI / 180)];
  const currentDoubleAngle = Math.atan2(acid.doubleO.y - acid.carbon.y, acid.doubleO.x - acid.carbon.x);
  const doubleIndex = angleDistance(currentDoubleAngle, candidates[0]) <= angleDistance(currentDoubleAngle, candidates[1]) ? 0 : 1;
  const chlorideIndex = doubleIndex === 0 ? 1 : 0;
  placeAtomAtAngle(acid.doubleO, acid.carbon, candidates[doubleIndex], 58);
  placeAtomAtAngle(acid.singleO, acid.carbon, candidates[chlorideIndex], 58);
}

function normalizeAcylSubstitutionGeometry(graph, acyl) {
  const carbonNeighbor = bondsForAtom(graph, acyl.carbon.id)
    .map((bond) => otherAtom(graph, bond, acyl.carbon.id))
    .find((atom) => atom?.element === "C");
  const referenceAngle = carbonNeighbor
    ? Math.atan2(carbonNeighbor.y - acyl.carbon.y, carbonNeighbor.x - acyl.carbon.x)
    : 150 * Math.PI / 180;
  const candidates = [referenceAngle - (120 * Math.PI / 180), referenceAngle + (120 * Math.PI / 180)];
  const currentDoubleAngle = Math.atan2(acyl.doubleO.y - acyl.carbon.y, acyl.doubleO.x - acyl.carbon.x);
  const doubleIndex = angleDistance(currentDoubleAngle, candidates[0]) <= angleDistance(currentDoubleAngle, candidates[1]) ? 0 : 1;
  const substituentIndex = doubleIndex === 0 ? 1 : 0;
  placeAtomAtAngle(acyl.doubleO, acyl.carbon, candidates[doubleIndex], 58);
  placeAtomAtAngle(acyl.substituent, acyl.carbon, candidates[substituentIndex], 58);
  normalizeHeteroSubstituentBranch(graph, acyl.substituent, acyl.carbon);
}

function normalizeHeteroSubstituentBranch(graph, heteroAtom, acylCarbon) {
  const branch = bondsForAtom(graph, heteroAtom.id)
    .map((bond) => otherAtom(graph, bond, heteroAtom.id))
    .find((atom) => atom?.element === "C" && atom.id !== acylCarbon.id);
  if (!branch) return;
  const baseAngle = Math.atan2(heteroAtom.y - acylCarbon.y, heteroAtom.x - acylCarbon.x);
  const candidates = [baseAngle - (115 * Math.PI / 180), baseAngle + (115 * Math.PI / 180), baseAngle + Math.PI];
  const center = graphCenter(graph);
  const best = candidates
    .map((angle) => {
      const x = heteroAtom.x + Math.cos(angle) * 54;
      const y = heteroAtom.y + Math.sin(angle) * 54;
      const minDistance = minOrDefault(graph.atoms
        .filter((atom) => atom.id !== branch.id && atom.id !== heteroAtom.id)
        .map((atom) => Math.hypot(x - atom.x, y - atom.y)), 999);
      const away = Math.hypot(x - center.x, y - center.y);
      return { x, y, score: minDistance * 2 + away };
    })
    .sort((a, b) => b.score - a.score)[0];
  branch.x = best.x;
  branch.y = best.y;
  layoutBranchesFromAtom(graph, branch.id, new Set([acylCarbon.id, heteroAtom.id, branch.id]));
}

function placeAtomAtAngle(atom, origin, angle, length) {
  atom.x = origin.x + Math.cos(angle) * length;
  atom.y = origin.y + Math.sin(angle) * length;
}

function angleDistance(first, second) {
  return Math.abs(Math.atan2(Math.sin(first - second), Math.cos(first - second)));
}

function addCounterIon(graph, chargedAtom, element) {
  const id = `${element.toLowerCase()}${graph.atoms.length + 1}`;
  const offsets = [
    [44, -30],
    [44, 30],
    [-44, -30],
    [-44, 30],
    [0, -54],
    [0, 54],
    [60, 0],
    [-60, 0],
    [62, -46],
    [-62, -46],
    [62, 46],
    [-62, 46]
  ];
  const best = offsets
    .map(([dx, dy], index) => {
      const x = chargedAtom.x + dx;
      const y = chargedAtom.y + dy;
      const minDistance = minOrDefault(graph.atoms
        .filter((atom) => atom.id !== chargedAtom.id)
        .map((atom) => Math.hypot(x - atom.x, y - atom.y)), 999);
      const overlapPenalty = minDistance < 32 ? 500 : 0;
      const closeIonBonus = Math.hypot(dx, dy) < 66 ? 35 : 0;
      const firstChoiceBonus = index === 0 ? 18 : 0;
      return { x, y, score: minDistance * 3 + closeIonBonus + firstChoiceBonus - overlapPenalty };
    })
    .sort((a, b) => b.score - a.score)[0];
  graph.atoms.push({ id, element, charge: 1, x: best.x, y: best.y });
}

function findPrimaryAlkylHalide(graph) {
  return findAlkylLeavingGroup(graph, 1);
}

function findSn2AlkylLeavingGroup(graph) {
  return findAlkylLeavingGroup(graph, 2);
}

function findAlkylLeavingGroup(graph, maxCarbonNeighbors = 1) {
  for (const atom of graph.atoms.filter((item) => ["Cl", "Br", "I"].includes(item.element))) {
    const bonds = bondsForAtom(graph, atom.id);
    if (bonds.length !== 1 || bonds[0].order !== "single") continue;
    const carbon = otherAtom(graph, bonds[0], atom.id);
    if (!carbon || carbon.element !== "C") continue;
    if (carbonylOxygen(graph, carbon.id)) continue;
    if (isVinylicOrArylLeavingGroupCarbon(graph, carbon.id)) continue;
    if (carbonNeighborCount(graph, carbon.id) <= maxCarbonNeighbors) return { atom, carbon, bond: bonds[0] };
  }
  for (const oxygen of graph.atoms.filter((item) => item.element === "O")) {
    const bonds = bondsForAtom(graph, oxygen.id);
    const carbonBond = bonds.find((bond) => otherAtom(graph, bond, oxygen.id)?.element === "C");
    const sulfurBond = bonds.find((bond) => otherAtom(graph, bond, oxygen.id)?.element === "S");
    if (!carbonBond || !sulfurBond) continue;
    const carbon = otherAtom(graph, carbonBond, oxygen.id);
    if (carbonylOxygen(graph, carbon.id)) continue;
    if (isVinylicOrArylLeavingGroupCarbon(graph, carbon.id)) continue;
    if (carbonNeighborCount(graph, carbon.id) <= maxCarbonNeighbors) return { atom: oxygen, carbon, bond: carbonBond };
  }
  return null;
}

function isVinylicOrArylLeavingGroupCarbon(graph, carbonId) {
  return bondsForAtom(graph, carbonId).some((bond) => {
    if (bond.order !== "double" || !bothElements(graph, bond, "C", "C")) return false;
    return true;
  }) || graph.bonds.some((bond) => {
    return (bond.from === carbonId || bond.to === carbonId) && isAromaticLikeBond(graph, bond);
  });
}

function findReducibleCarbonyl(graph) {
  for (const carbon of graph.atoms.filter((atom) => atom.element === "C")) {
    const carbonyl = bondsForAtom(graph, carbon.id)
      .map((bond) => ({ bond, atom: otherAtom(graph, bond, carbon.id) }))
      .find((item) => item.bond.order === "double" && item.atom?.element === "O");
    if (!carbonyl) continue;
    if (singleBondOxygen(graph, carbon.id)) continue;
    if (singleBondNitrogen(graph, carbon.id)) continue;
    const carbonNeighbors = carbonNeighborCount(graph, carbon.id);
    return {
      carbon,
      oxygen: carbonyl.atom,
      bond: carbonyl.bond,
      type: carbonNeighbors >= 2 ? "ketone" : "aldehyde"
    };
  }
  return null;
}

function deprotonateAlcoholWithLiAlH4(starting) {
  const graph = cloneGraph(starting.graph);
  const site = findAlcoholAcidSites(graph)[0];
  if (!site) return null;
  site.oxygen.charge = -1;
  addCounterIon(graph, site.oxygen, "Li");
  graph.selectedAtomId = site.oxygen.id;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} lithium alkoxide`,
    functionalClass: "alkoxide",
    note: "Lithium aluminum hydride is basic enough to deprotonate an alcohol; under the one-equivalent rule the alcohol proton is removed first."
  });
}

function jonesOxidation(starting) {
  const aldehydeProduct = jonesOxidizeAldehyde(starting);
  if (aldehydeProduct) return aldehydeProduct;
  const graph = cloneGraph(starting.graph);
  const alcohol = findAlcoholCenter(graph);
  if (!alcohol || alcohol.carbonNeighbors >= 3) return null;
  const bond = graph.bonds.find((item) => sameBond(item, alcohol.carbon.id, alcohol.oxygen.id));
  if (!bond) return null;
  bond.order = "double";
  bond.stereo = "";
  alcohol.oxygen.charge = 0;
  if (alcohol.carbonNeighbors <= 1) {
    const singleOBond = addAttachedAtomAtBestAngle(graph, alcohol.carbon.id, "O", "single");
    const singleO = atomById(graph, singleOBond.to);
    normalizeCarboxylateGeometry(graph, { carbon: alcohol.carbon, doubleO: alcohol.oxygen, singleO });
    graph.selectedAtomId = singleO.id;
    return annotateGraphProduct({
      starting,
      graph,
      name: `${starting.name} Jones oxidation product`,
      functionalClass: "carboxylic acid",
      note: "Jones oxidation in aqueous acid oxidizes a primary alcohol through the aldehyde to a carboxylic acid."
    });
  }
  graph.selectedAtomId = alcohol.carbon.id;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} Jones oxidation product`,
    functionalClass: "ketone",
    note: "Jones oxidation converts a secondary alcohol to a ketone."
  });
}

function jonesOxidizeAldehyde(starting) {
  const graph = cloneGraph(starting.graph);
  const carbonyl = findReducibleCarbonyl(graph);
  if (!carbonyl || carbonyl.type !== "aldehyde") return null;
  removeExplicitHydrogenOnCarbon(graph, carbonyl.carbon.id);
  const singleOBond = addAttachedAtomAtBestAngle(graph, carbonyl.carbon.id, "O", "single");
  const singleO = atomById(graph, singleOBond.to);
  normalizeCarboxylateGeometry(graph, { carbon: carbonyl.carbon, doubleO: carbonyl.oxygen, singleO });
  graph.selectedAtomId = singleO.id;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} Jones oxidation product`,
    functionalClass: "carboxylic acid",
    note: "Jones oxidation in aqueous sulfuric acid oxidizes aldehydes to carboxylic acids."
  });
}

function formSulfonateEster(starting, reagentId, options = {}) {
  const graph = cloneGraph(starting.graph);
  const alkoxide = findAlkoxideOxygen(graph);
  if (alkoxide) {
    alkoxide.charge = 0;
    const sulfur = addSulfonylGroup(graph, alkoxide, reagentId);
    removeCounterIonsIfNeutral(graph);
    graph.selectedAtomId = sulfur.id;
    const labels = {
      mesylate: ["mesylate", "Ms"],
      tosylate: ["tosylate", "Ts"]
    };
    return annotateGraphProduct({
      starting,
      graph,
      name: `${starting.name} ${labels[reagentId][0]}`,
      functionalClass: "sulfonate ester",
      note: `${labels[reagentId][1]} chloride reacts with the alkoxide: oxygen attacks sulfur, chloride leaves, and the two pieces join as a sulfonate ester.`
    });
  }
  const alcohol = findReplaceableAlcoholCenter(graph);
  if (!alcohol || alcohol.oxygen.charge) return null;
  if (!options.hasBase) return noReactionProduct("Sulfonate ester formation from a neutral alcohol requires a base such as pyridine or triethylamine.");
  const labels = {
    mesylate: ["mesylate", "Ms"],
    tosylate: ["tosylate", "Ts"]
  };
  const sulfur = addSulfonylGroup(graph, alcohol.oxygen, reagentId);
  graph.selectedAtomId = sulfur.id;
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} ${labels[reagentId][0]}`,
    functionalClass: "sulfonate ester",
    note: `${labels[reagentId][1]} formation converts the alcohol into a sulfonate ester, making the former OH a good leaving group without breaking the C-O bond.`
  });
}

function addSulfonylGroup(graph, oxygen, reagentId) {
  const carbon = carbonNeighborForHeteroAtom(graph, oxygen);
  const anchor = carbon || oxygen;
  const baseAngle = Math.atan2(oxygen.y - anchor.y, oxygen.x - anchor.x);
  const sulfur = { id: createId(), element: "S", x: oxygen.x + Math.cos(baseAngle) * 56, y: oxygen.y + Math.sin(baseAngle) * 56 };
  graph.atoms.push(sulfur);
  graph.bonds.push({ id: createId(), from: oxygen.id, to: sulfur.id, order: "single" });
  const incomingAngle = Math.atan2(oxygen.y - sulfur.y, oxygen.x - sulfur.x);
  const oxygenAngles = [incomingAngle + (112 * Math.PI / 180), incomingAngle - (112 * Math.PI / 180)];
  oxygenAngles.forEach((angle) => {
    const atom = { id: createId(), element: "O", x: sulfur.x + Math.cos(angle) * 52, y: sulfur.y + Math.sin(angle) * 52 };
    graph.atoms.push(atom);
    graph.bonds.push({ id: createId(), from: sulfur.id, to: atom.id, order: "double" });
  });
  const substituentAngle = incomingAngle + Math.PI;
  if (reagentId === "tosylate") {
    addTolylGroup(graph, sulfur, substituentAngle);
  } else {
    const substituent = { id: createId(), element: "C", label: "CH3", x: sulfur.x + Math.cos(substituentAngle) * 68, y: sulfur.y + Math.sin(substituentAngle) * 68 };
    graph.atoms.push(substituent);
    graph.bonds.push({ id: createId(), from: sulfur.id, to: substituent.id, order: "single" });
  }
  return sulfur;
}

function addTolylGroup(graph, sulfur, angle) {
  const radius = 58;
  const center = {
    x: sulfur.x + Math.cos(angle) * (radius + 58),
    y: sulfur.y + Math.sin(angle) * (radius + 58)
  };
  const startAngle = angle + Math.PI;
  const ids = [];
  for (let index = 0; index < 6; index += 1) {
    const theta = startAngle + index * Math.PI / 3;
    const id = createId();
    ids.push(id);
    graph.atoms.push({
      id,
      element: "C",
      x: center.x + Math.cos(theta) * radius,
      y: center.y + Math.sin(theta) * radius
    });
  }
  for (let index = 0; index < 6; index += 1) {
    graph.bonds.push({
      id: createId(),
      from: ids[index],
      to: ids[(index + 1) % 6],
      order: index % 2 === 0 ? "double" : "single"
    });
  }
  const ipso = atomById(graph, ids[0]);
  graph.bonds.push({ id: createId(), from: sulfur.id, to: ipso.id, order: "single" });
  const para = atomById(graph, ids[3]);
  const methylAngle = Math.atan2(para.y - center.y, para.x - center.x);
  const methyl = {
    id: createId(),
    element: "C",
    label: "CH3",
    x: para.x + Math.cos(methylAngle) * 58,
    y: para.y + Math.sin(methylAngle) * 58
  };
  graph.atoms.push(methyl);
  graph.bonds.push({ id: createId(), from: para.id, to: methyl.id, order: "single" });
}

function oxidizeAlcohol(starting, reagentId) {
  const graph = cloneGraph(starting.graph);
  const alcohol = findAlcoholCenter(graph);
  if (!alcohol) return null;
  if (alcohol.carbonNeighbors >= 3) {
    return {
      noProduct: true,
      note: "Tertiary alcohols do not oxidize under Swern/PCC conditions in this rule set."
    };
  }
  const bond = graph.bonds.find((item) => {
    return (item.from === alcohol.carbon.id && item.to === alcohol.oxygen.id)
      || (item.from === alcohol.oxygen.id && item.to === alcohol.carbon.id);
  });
  bond.order = "double";
  bond.stereo = "";
  if (alcohol.carbonNeighbors <= 1) addExplicitAldehydeHydrogens(graph, alcohol.carbon, alcohol.oxygen);
  graph.selectedAtomId = alcohol.carbon.id;
  const reagentName = reagentId === "swern" ? "Swern oxidation" : "PCC oxidation";
  return annotateGraphProduct({
    starting,
    graph,
    name: `${starting.name} oxidation product`,
    functionalClass: inferMolecule(graph).functionalClass,
    note: `${reagentName}: ${alcohol.carbonNeighbors <= 1 ? "a primary alcohol oxidizes to an aldehyde" : "a secondary alcohol oxidizes to a ketone"}.`
  });
}

function findAlcoholCenter(graph) {
  for (const oxygen of graph.atoms.filter((atom) => atom.element === "O")) {
    if (oxygen.charge) continue;
    const bonds = graph.bonds.filter((bond) => bond.from === oxygen.id || bond.to === oxygen.id);
    if (bonds.length !== 1 || bonds[0].order !== "single") continue;
    const carbon = graph.atoms.find((atom) => atom.id === (bonds[0].from === oxygen.id ? bonds[0].to : bonds[0].from) && atom.element === "C");
    if (!carbon) continue;
    if (carbonylOxygen(graph, carbon.id)) continue;
    const carbonNeighbors = graph.bonds
      .filter((bond) => bond.from === carbon.id || bond.to === carbon.id)
      .map((bond) => graph.atoms.find((atom) => atom.id === (bond.from === carbon.id ? bond.to : bond.from)))
      .filter((atom) => atom?.element === "C").length;
    return { oxygen, carbon, carbonNeighbors };
  }
  return null;
}

function resetLab() {
  state.molecules = [];
  state.starting = null;
  state.arrowReagents = [];
  state.stepwiseReagents = { top: [], bottom: [] };
  state.arrowHover = false;
  state.arrowStepHover = null;
  state.startingHover = false;
  state.lastRunKey = "";
  state.secondary.starting = null;
  state.secondary.arrowReagents = [];
  state.secondary.stepwiseReagents = { top: [], bottom: [] };
  state.secondary.arrowHover = false;
  state.secondary.arrowStepHover = null;
  state.secondary.startingHover = false;
  state.secondary.lastRunKey = "";
  state.stepwiseMode = false;
  if (stepwiseModeInput) stepwiseModeInput.checked = false;
  setOutput("Drop a starting reagent into the left box, then add arrow reagents directly onto the arrow.");
  renderWorkspace();
  renderLibrary();
}

async function resolvePubChemName(smiles) {
  const url = `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/smiles/${encodeURIComponent(smiles)}/property/IUPACName,Title,MolecularFormula/JSON`;
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    const data = await response.json();
    const props = data?.PropertyTable?.Properties?.[0];
    if (!props?.IUPACName) return null;
    const title = props.Title && props.Title.toLowerCase() !== props.IUPACName.toLowerCase()
      ? ` (${props.Title})`
      : "";
    return {
      name: `${props.IUPACName}${title}`,
      formula: props.MolecularFormula || smiles
    };
  } catch {
    return null;
  }
}

async function saveCustomMolecule() {
  if (state.jsmeApplet) {
    const smiles = getSketcherSmiles();
    if (!smiles) {
      setOutput("Draw a molecule in the sketcher before adding it to the library.", "warning");
      return;
    }
    setOutput("Resolving the molecule name from the drawn structure...");
    const resolved = await resolvePubChemName(smiles);
    const label = resolved?.name || `SMILES: ${smiles}`;
    const destination = document.querySelector("#customDestination").value;
    const molfile = getSketcherMolfile();
    const graph = parseMolfileToGraph(molfile);
    const normalizedSketch = normalizeSketcherMolecule({ graph, smiles, resolved });
    const custom = annotateMolecule({
      id: createId(),
      name: normalizedSketch.name || label,
      formula: normalizedSketch.formula || resolved?.formula || smiles,
      functionalClass: normalizedSketch.functionalClass || "sketched molecule",
      svg: graph ? "custom" : "sketch",
      smiles,
      molfile,
      jme: getSketcherJme(),
      graph,
      structureSvg: graph ? "" : getSketcherSvg()
    });
    if (destination === "material") startingMaterials.push(custom);
    else addCustomReagentToDestination(custom, destination);
    renderLibrary();
    builderOverlay.hidden = true;
    setOutput(`${label} was added to ${destinationLabel(destination)}.`);
    return;
  }
  if (!graphIsValid(state.builder)) {
    setOutput("Fix the valence warning before adding this molecule to the library.", "warning");
    return;
  }
  const inferred = inferMolecule(state.builder);
  const custom = annotateMolecule({
    id: createId(),
    name: inferred.name,
    formula: inferred.formula,
    functionalClass: inferred.functionalClass,
    svg: "custom",
    graph: { ...cloneGraph(state.builder), history: [] }
  });
  const destination = document.querySelector("#customDestination").value;
  if (destination === "material") startingMaterials.push(custom);
  else addCustomReagentToDestination(custom, destination);
  renderLibrary();
  builderOverlay.hidden = true;
  setOutput(`${custom.name} was added to ${destinationLabel(destination)}.`);
}

function normalizeSketcherMolecule({ graph, smiles, resolved }) {
  if (isBareWaterGraph(graph) || normalizeSearch(smiles) === "o") {
    return { name: "Water", formula: "H2O", functionalClass: "oxygen reagent" };
  }
  if (graph) {
    const inferred = inferMolecule(graph);
    return {
      name: resolved?.name || inferred.name,
      formula: resolved?.formula === "O" && inferred.formula === "H2O" ? "H2O" : (resolved?.formula || inferred.formula),
      functionalClass: inferred.functionalClass
    };
  }
  return { name: resolved?.name || "", formula: resolved?.formula || "", functionalClass: "" };
}

function isBareWaterGraph(graph) {
  return Boolean(graph && graph.atoms.length === 1 && graph.atoms[0].element === "O" && graph.bonds.length === 0 && !graph.atoms[0].charge);
}

function destinationLabel(destination) {
  return {
    material: "starting reagents",
    reagent: "arrow reagents",
    bases: "Bases",
    acyl: "Alcohol + Acyl"
  }[destination] || "the library";
}

workspace.addEventListener("dragover", (event) => {
  event.preventDefault();
  const arrowLane = dropLaneFor(event, "arrow");
  const startingLane = dropLaneFor(event, "starting");
  const nextPrimaryArrow = arrowLane === "primary";
  const nextSecondaryArrow = arrowLane === "secondary";
  const nextPrimaryStep = nextPrimaryArrow ? arrowStepFor(event, "primary") : null;
  const nextSecondaryStep = nextSecondaryArrow ? arrowStepFor(event, "secondary") : null;
  const nextPrimaryStarting = startingLane === "primary";
  const nextSecondaryStarting = startingLane === "secondary";
  if (nextPrimaryArrow !== state.arrowHover
    || nextPrimaryStep !== state.arrowStepHover
    || nextPrimaryStarting !== state.startingHover
    || nextSecondaryArrow !== state.secondary.arrowHover
    || nextSecondaryStep !== state.secondary.arrowStepHover
    || nextSecondaryStarting !== state.secondary.startingHover) {
    state.arrowHover = nextPrimaryArrow;
    state.arrowStepHover = nextPrimaryStep;
    state.startingHover = nextPrimaryStarting;
    state.secondary.arrowHover = nextSecondaryArrow;
    state.secondary.arrowStepHover = nextSecondaryStep;
    state.secondary.startingHover = nextSecondaryStarting;
    renderWorkspace();
  }
  workspace.classList.add("drag-over");
});

workspace.addEventListener("dragleave", () => {
  state.arrowHover = false;
  state.arrowStepHover = null;
  state.startingHover = false;
  state.secondary.arrowHover = false;
  state.secondary.arrowStepHover = null;
  state.secondary.startingHover = false;
  workspace.classList.remove("drag-over");
  renderWorkspace();
});

workspace.addEventListener("drop", (event) => {
  event.preventDefault();
  workspace.classList.remove("drag-over");
  const raw = event.dataTransfer.getData("application/json");
  if (!raw) return;
  const payload = JSON.parse(raw);
  const arrowLane = dropLaneFor(event, "arrow");
  const arrowStep = arrowLane ? arrowStepFor(event, arrowLane) : null;
  const startingLane = dropLaneFor(event, "starting");
  state.arrowHover = false;
  state.arrowStepHover = null;
  state.startingHover = false;
  state.secondary.arrowHover = false;
  state.secondary.arrowStepHover = null;
  state.secondary.startingHover = false;

  if (payload.source === "workspace") {
    const workspaceItem = workspaceItemByInstance(payload.instanceId);
    const item = productPartFromComposite(workspaceItem, payload.productIndex);
    if (item && startingLane) {
      removeWorkspaceItem(payload.instanceId);
      setStartingFromItem(item, startingLane);
      return;
    }
    if (item && arrowLane) {
      removeWorkspaceItem(payload.instanceId);
      if (item.id && !reagents.some((reagent) => reagent.id === item.id)) reagents.push(item);
      addReagentToArrow(item.id, arrowLane, arrowStep);
      return;
    }
    if (workspaceItem) moveItem(payload.instanceId, getDropPosition(event));
    return;
  }
  if (payload.source === "arrow") {
    if (startingLane) {
      const item = findLibraryItem(payload.id);
      if (item) {
        removeArrowReagent(payload.id, payload.lane || "primary", payload.step || null);
        setStartingFromItem(item, startingLane);
      }
      return;
    }
    if (arrowLane) {
      removeArrowReagent(payload.id, payload.lane || "primary", payload.step || null);
      addReagentToArrow(payload.id, arrowLane, arrowStep);
      return;
    }
    setOutput("Drop that arrow reagent into the starting-material box or back onto the arrow.", "warning");
    renderWorkspace();
    return;
  }
  if (startingLane) {
    addStartingToBox(payload.id, startingLane);
    return;
  }
  if (arrowLane) {
    addReagentToArrow(payload.id, arrowLane, arrowStep);
    return;
  }
  setOutput("Drop molecules or reagents into the starting-material box or onto the arrow.", "warning");
  renderWorkspace();
});

library.addEventListener("dragover", (event) => {
  event.preventDefault();
  library.classList.add("remove-target");
});

library.addEventListener("dragleave", () => {
  library.classList.remove("remove-target");
});

library.addEventListener("drop", (event) => {
  event.preventDefault();
  library.classList.remove("remove-target");
  const raw = event.dataTransfer.getData("application/json");
  if (!raw) return;
  const payload = JSON.parse(raw);
  if (payload.source === "workspace") removeWorkspaceItem(payload.instanceId);
  if (payload.source === "arrow") {
    removeArrowReagent(payload.id, payload.lane || "primary", payload.step || null);
    setOutput("Removed from the arrow.");
    renderWorkspace();
  }
});

const THEME_STORAGE_KEY = "orgoPaperLabTheme";
if (window.localStorage.getItem(THEME_STORAGE_KEY) === "dark") {
  document.body.classList.add("dark-mode");
}

themeToggle?.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-mode");
  window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
});

checkReactionButton.addEventListener("click", runReaction);
document.querySelector("#resetLab").addEventListener("click", resetLab);
document.querySelector("#openBuilder").addEventListener("click", () => {
  builderOverlay.hidden = false;
  window.requestAnimationFrame(() => {
    waitForJSMEEditor();
    renderBuilder();
  });
});
document.querySelectorAll("[data-close='builder']").forEach((item) => item.addEventListener("click", () => { builderOverlay.hidden = true; }));
document.querySelectorAll(".atom-button").forEach((button) => button.addEventListener("click", () => setBuilderElement(button.dataset.atom)));
document.querySelectorAll(".bond-button").forEach((button) => button.addEventListener("click", () => setBuilderBond(button.dataset.bond)));
document.querySelectorAll(".direction-button").forEach((button) => button.addEventListener("click", () => setBuilderDirection(button.dataset.direction)));
document.querySelector("#addBranch")?.addEventListener("click", () => addAtomToBuilder());
document.querySelector("#undoBuilder")?.addEventListener("click", undoBuilder);
document.querySelector("#deleteAtom")?.addEventListener("click", deleteSelectedAtom);
document.querySelector("#clearBuilder").addEventListener("click", clearBuilder);
document.querySelector("#buildFromName").addEventListener("click", buildFromName);
nameInput.addEventListener("change", () => {
  if (state.jsmeApplet) updateSketcherSummary();
  else buildFromName();
});
nameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") buildFromName();
});
document.querySelector("#saveCustom").addEventListener("click", saveCustomMolecule);
librarySearch.addEventListener("input", () => {
  state.librarySearch = librarySearch.value;
  renderLibrary();
});
assumeExcessInput?.addEventListener("change", () => {
  state.assumeExcess = assumeExcessInput.checked;
  state.lastRunKey = "";
  state.secondary.lastRunKey = "";
  renderWorkspace();
  renderLibrary();
});
showCompatibleReagentsInput?.addEventListener("change", () => {
  state.showCompatibleReagents = showCompatibleReagentsInput.checked;
  renderLibrary();
});
stepwiseModeInput?.addEventListener("change", () => {
  const nextStepwise = stepwiseModeInput.checked;
  if (nextStepwise && !state.stepwiseMode) {
    state.stepwiseReagents = { top: [...state.arrowReagents], bottom: [] };
    state.secondary.stepwiseReagents = { top: [...state.secondary.arrowReagents], bottom: [] };
  }
  if (!nextStepwise && state.stepwiseMode) {
    state.arrowReagents = [...state.stepwiseReagents.top, ...state.stepwiseReagents.bottom];
    state.secondary.arrowReagents = [...state.secondary.stepwiseReagents.top, ...state.secondary.stepwiseReagents.bottom];
  }
  state.stepwiseMode = nextStepwise;
  state.lastRunKey = "";
  state.secondary.lastRunKey = "";
  renderWorkspace();
});
document.addEventListener("keydown", (event) => {
  const typingTarget = ["INPUT", "TEXTAREA", "SELECT", "BUTTON"].includes(event.target?.tagName);
  if (event.code !== "Space" || typingTarget || !builderOverlay.hidden) return;
  if (!checkReactionButton.classList.contains("ready")) return;
  event.preventDefault();
  runReaction();
});

setBuilderElement("C");
renderLibrary();
renderBuilder();
renderWorkspace();
