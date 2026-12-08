// Machine lists and capacities from the capability deck (Nov 2026).

export type Table = {
  columns: string[];
  /** Columns whose values are figures, set in mono and right-aligned where numeric. */
  numeric?: number[];
  rows: string[][];
};

export const cncTurning: Table = {
  columns: ["Type", "Make and model", "Control", "Max. Ø", "Chuck", "Length"],
  numeric: [3, 4, 5],
  rows: [
    ["VTL", "BFW Sudarshan BVL 700H", "Fanuc 0i-TF Plus", "Ø640 mm", "Ø550 mm", "700 mm"],
    ["VTL", "Diedesheim (Germany)", "Siemens 808", "Ø700 mm", "Ø400 mm", "800 mm"],
    ["VTL, twin spindle", "Saginaw (USA) ACC 300", "Fanuc 18i", "Ø450 mm", "Ø400 mm", "600 mm"],
    ["Turning centre", "Okuma LB300 Space Turn", "OSP 200L", "Ø550 mm", "Ø315 mm", "500 mm"],
    ["CNC chucker", "HMT Autocomp-55", "–", "Ø550 mm", "Ø400 mm", "–"],
    ["Turning centre", "Okuma LCS-25", "–", "Ø500 mm", "Ø315 mm", "–"],
    ["Turning centre", "Okuma LCS 250", "OSP 10", "Ø500 mm", "Ø165 mm", "200 mm"],
    ["CNC lathe", "HMT Econo CNC-26", "–", "Ø400 mm", "Ø400 mm", "1,000 mm"],
    ["Turning centre", "LMW LX20T L5", "Fanuc", "Ø320 mm", "Ø210 mm", "500 mm"],
    ["Turning centre", "HMT Praga PTC 200", "Siemens 828D", "Ø250 mm", "Ø165 mm", "300 mm"],
    ["Turning centre", "Ace Super Jobber XL", "Fanuc 0TF", "Ø200 mm", "Ø200 mm", "650 mm"],
    ["Turning centre", "Ace Super Jobber", "Fanuc 0i Mate", "Ø200 mm", "Ø200 mm", "600 mm"],
    ["Turning centre", "Ace LT 2", "Fanuc 0T", "Ø200 mm", "Ø200 mm", "600 mm"],
  ],
};

export const machiningCentres: Table = {
  columns: ["Machine", "Qty", "Tools"],
  numeric: [1, 2],
  rows: [
    ["BFW BMV 45 Agni+ VMC", "6", "24"],
    ["Chiron FZ 12 W VMC, twin pallet", "1", "8"],
    ["Leadwell VMC, twin pallet", "1", "24"],
    ["Famup M400 HMC, twin pallet", "1", "40"],
    ["Fanuc Drill Mate 10 drill-tap", "1", "10"],
    ["Yang SMT 500 drill-tap", "1", "10"],
  ],
};

export const conventionalMachines = [
  "18 milling machines, vertical, horizontal and universal",
  "16 drilling machines, up to Ø50 mm in steel",
  "3 automatic tapping machines, up to M24",
];

export const grinding: Table = {
  columns: ["Machine", "Qty", "Make", "Capacity"],
  numeric: [1, 3],
  rows: [
    ["Angular-head grinder, Marposs gauging", "1", "Landis", "Ø150 × 450 mm"],
    ["Cylindrical grinder", "2", "Fortuna", "Ø270 mm"],
    ["Cylindrical grinder", "1", "Studer", "Ø270 mm"],
    ["Cylindrical grinder", "1", "Bhagwan", "–"],
    ["Centreless grinder", "4", "Toss, HMT, SMT", "8–12 in wheel"],
    ["Surface grinder", "1", "Premac", "200 × 500 mm"],
  ],
};

export const splineRolling: Table = {
  columns: ["Machine", "Qty", "Make", "Capacity"],
  numeric: [1, 3],
  rows: [
    ["Hydraulic spline rolling", "1", "Praga", "180 t, to Ø63 mm"],
    ["Vertical broaching", "2", "Klöckner", "To Ø60 × 1,000 mm"],
  ],
};

export const heatTreatment: Table = {
  columns: ["Machine", "Qty", "Make", "Capacity"],
  numeric: [1, 3],
  rows: [
    ["CNC induction hardening", "2", "Inductotherm", "100 kW, 10/30 kHz"],
    ["CNC induction hardening", "1", "Supertherm", "100 kW, 30 kHz"],
    ["Tempering furnace", "1", "Sarna", "5 kW"],
    ["Phosphating line", "1", "In-house", "–"],
  ],
};

export const castingMachining: Table = {
  columns: ["Parameter", "Value", "Method"],
  numeric: [1],
  rows: [
    ["Operations", "Turn, face, bore, mill, drill, tap", "CNC VTLs, lathes, machining centres"],
    ["Max. turned diameter", "Ø700 mm swing", "CNC VTL, Diedesheim"],
    ["Max. turned height", "800 mm vertical travel", "CNC VTL, Diedesheim"],
    ["Milled envelope", "800 × 450 × 500 mm", "VMCs; HMC with 400 × 400 mm pallet"],
    ["Materials", "SG iron incl. 550/6, cast steel", "Current production"],
    ["Cast parts machined", "Hubs, hanger brackets, valve bodies, flanges", "Current production"],
    ["Bore diameter", "IT7 (0.035 mm on Ø100 mm)", "Finish boring on CNC VTL; bore gauge"],
    ["Bore surface finish", "Ra 1.6 µm", "Finish boring on CNC VTL"],
    ["Face runout to bore", "0.03 mm", "Face and bore in one VTL setup; CMM"],
    ["Hole position on PCD", "Ø0.10 mm true position", "VMC with dedicated fixture; CMM"],
    ["Measuring volume", "800 × 1,000 × 600 mm", "CNC CMM, Electronica"],
    ["Fixtures", "Designed and built in-house", "Tool room"],
    ["Casting supply", "Customer-supplied or partner foundries", "–"],
  ],
};

export const sheetMetal: Table = {
  columns: ["Process", "Machine", "Make", "Qty", "Capacity"],
  numeric: [3, 4],
  rows: [
    ["Cutting", "CNC fibre laser, 6 kW", "Bodor", "1", "2,500 × 2,000 mm bed"],
    ["Cutting", "CNC fibre laser, 1.5 kW", "Bodor (IPG source)", "1", "4,000 × 2,000 mm bed"],
    ["Cutting", "High-definition plasma", "Hypertherm", "2", "3 × 6 m bed, to 40 mm plate"],
    ["Cutting", "CNC hydraulic shear", "GS 3110", "1", "10 mm × 3,100 mm"],
    ["Bending", "CNC hydraulic press brake", "Hindustan Hydraulics CHP 160", "1", "160 t; 8 mm × 3 m"],
    ["Pressing", "Mechanical press with cushion", "Verson", "1", "400 t; 2,500 × 1,500 mm table"],
    ["Pressing", "H-frame power presses", "Rattan Hammer, Sekhon, Deep", "5", "300, 250, 150, 100, 20 t"],
    ["Pressing", "C-frame power presses", "Rattan Hammer and other", "3", "200, 30, 20 t"],
    ["Tube", "CNC 5-axis tube bender", "Naveen Hydrocontrol", "1", "Tube to Ø70 mm"],
    ["Tube", "Pipe cutting", "–", "1", "Pipe to Ø50 mm"],
    ["Forming", "Sheet stretching", "–", "1", "8 t horizontal load"],
  ],
};

export const welding: Table = {
  columns: ["Process", "Make", "Qty", "Capacity"],
  numeric: [2, 3],
  rows: [
    ["MIG welding", "ESAB", "30", "250 A"],
    ["TIG welding", "ESAB", "2", "400 A"],
    ["Spot welding, long reach", "–", "1", "250 kVA"],
  ],
};

export const assembliesSupplied = [
  "Steering columns and column assemblies",
  "Clutch, brake and accelerator pedal assemblies",
  "Hinges, brackets and welded structures",
  "Sub-assemblies with bought-out sheet-metal, rubber and plastic parts",
];

export const measuringEquipment: Table = {
  columns: ["Instrument", "Make", "Range", "Least count", "Qty"],
  numeric: [2, 3, 4],
  rows: [
    ["CNC coordinate measuring machine", "Electronica Emerald 8106", "800 × 1,000 × 600 mm", "0.0001 mm", "1"],
    ["Bore gauges", "Mitutoyo, Nag", "10–250 mm", "0.001 mm", "4"],
    ["Bore setting rings", "–", "Ø42, 52, 204.5 mm", "–", "3"],
    ["Outside micrometers", "Mitutoyo and other", "0–100 mm", "0.01 mm", "6"],
    ["Vernier callipers", "Mitutoyo", "0–300 mm", "0.02 mm", "4"],
    ["Height gauge", "Forbes", "0–500 mm", "0.01 mm", "1"],
    ["Dial indicators", "Forbes, Baker", "0–10 mm", "0.001 / 0.01 mm", "6"],
    ["Granite surface plates", "GMT", "To 1,000 × 1,000 mm", "–", "2"],
    ["Slip gauge set", "Mitutoyo", "–", "–", "1"],
    ["Thread, radius, feeler gauges", "Mitutoyo", "R0–7; 0–0.5 mm", "–", "3"],
  ],
};
