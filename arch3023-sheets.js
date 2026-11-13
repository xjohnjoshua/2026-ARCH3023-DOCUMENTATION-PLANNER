const courseFiles = {
  outline: "ARCH%203023%20-%20Fall%202026%20Studio%20Outline.pdf",
  w9: "../L/SL%20W9%20-%20Presentation%20Prep%20and%20Construction%20Drawing%20Requirements.pdf",
  w10: "../L/SL%20W10%20-%20Site%20Plans%20Floor%20Plans%20and%20Drawing%20Organization.pdf",
  life: "../L/CL%20W9%20-%20Life%20Safety%20Legends%20and%20Code%20Diagrams%20in%20Revit.pdf",
  matrix: "../L/CL%20W10%20-%20The%20OBC%20Matrix%20in%20Revit.pdf",
  memo1: "../M/26F%20ARCH3023%20Project%20Memorandum%2001.pdf",
  memo2: "../M/26F%20ARCH3023%20Project%20Memorandum%2002.pdf"
};
const references = {
  kenora: "https://www.ontarioaboriginalhousing.ca/wp-content/uploads/2021/12/Architectural-1953-KENORA-SUPPORTIVE-HOUSING-Issued-For-Tender-2021-12-9_r2.pdf",
  hastings: "https://hastingscounty.civicweb.net/document/187594/20%20South%20St-%20Arch%20Issued%20for%20Tender.pdf?handle=E64F988BB9C8440FBFDF686E460FDC34",
  code: ["Ontario Building Code Compendium", "https://www.ontario.ca/document/2024-building-code-compendium", "Look up the applicable provision and confirm its trigger for this building."],
  wall: ["ROCKWOOL exterior wall application guide", "https://www.rockwool.com/north-america/resources-and-tools/guides/exterior-wall-application-guide/", "For a rainscreen option, study insulation placement, attachment and continuity at interfaces."]
};

const weeks = [
  { number:11, label:"Set up", date:"NOV 16", title:"Create the set and place the views", type:"04a · 5% OF COURSE",
    intro:"Work from the current design model. Set the common grid, datum, view scales and title block first. Create every numbered sheet, assign its author and place its intended views before drafting for detail.",
    gate:[["Mon Nov 16 · 23:59","One combined PDF. Arch D (24 × 36), metric, numeric order and named authors."],["20 marks","Sheet set /10 and intended views at the correct scale /10. A000 shows the work split."]] },
  { number:12, label:"Build content", date:"NOV 23", title:"Build the information the drawings share", type:"STUDIO REVIEW · WEEK OF NOV 23",
    intro:"Get A001, A002, A003 and A010–A013 ready for studio. Advance plans, elevations and sections against the same model. Establish tag names and assembly types before repeating them across the set.",
    gate:[["Bring to studio","Notes, legends, schedules and life-safety sheets. Include questions about unresolved assemblies or code inputs."],["Marks","This milestone contributes to Reviews. Individual sheet targets are suggested production checkpoints."]] },
  { number:13, label:"Print & mark up", date:"NOV 30", title:"Print a full set someone else can mark up", type:"STUDIO REVIEW · WEEK OF NOV 30",
    intro:"Print every sheet with enough information for a peer or instructor to spot missing dimensions, unresolved junctions and disagreements. Trace changes across views during markup and assign each correction to a sheet author.",
    gate:[["Bring to studio","Full printed set for markup. Put plans beside elevations and sections, and compare tags against schedules and A003."],["Marks","This milestone contributes to Reviews. Use the markup to protect both Week 14 rubric categories."]] },
  { number:14, label:"Issue draft", date:"DEC 07", title:"Issue a complete, coordinated draft", type:"04b · 5% OF COURSE",
    intro:"Close Week 13 comments and recheck every affected sheet. Export one combined PDF and check authors, order, scales, grids, datums, heights and references in the exported file.",
    gate:[["Mon Dec 7 · 23:59","One combined PDF. Sheet completeness /10 and coordination /10. Bring the draft to studio for markup."],["Final handoff · Mon Dec 14 · 23:59","04c is Week 15 (25%). Correct the Week 14 markup, proof graphics and details, and reissue the full PDF. Working drawings /40 + code, assemblies and details /20."]] }
];

// Features are cumulative. Each points to a region of the schematic example.
const families = {
  cover: { name:"Front matter", image:"cover", page:22, example:"A-000 and A-002", study:"Read the sheet index first, then compare its code matrix to the corresponding plans.", mark:"04a checks the index and work split. 04b checks completeness and coordination. The OBC matrix supports the code and integrated drawing criteria in 04c.",
    steps:[[
      ["base","Place the project title, group work split and live sheet list."],["left","Place the OBC matrix, location map and exterior 3D view. Start the matrix rows."]
    ],[
      ["marks","Populate occupancy, construction, height and area, sprinklers and occupant-load entries from your model and code analysis."]
    ],[
      ["notes","Trace matrix conclusions to the life-safety plans, assembly legend and elevation studies. Flag conflicting values before markup."]
    ],[
      ["proof","Reconcile code totals, group/author names and sheet index with the exported PDF."]
    ]] },
  notes: { name:"Front matter", image:"notes", page:22, example:"A-002 and A-701", study:"See how symbols and notes are grouped and how technical requirements are kept findable.", mark:"A001 supports architectural graphics and integration in 04c. Consistent symbols help the Week 14 coordination check.",
    steps:[[
      ["base","Place a general-notes view and the symbols and abbreviations legend."]
    ],[
      ["left","Draft project-specific general notes and abbreviations."],["marks","Draw the annotation key for grids, levels, sections, callouts and plan tags."]
    ],[
      ["notes","Compare the printed notes and key to actual symbols used across the set. Add the sustainability notes tied to locations on plans."]
    ],[
      ["proof","Resolve conflicting notes and remove unused symbols. Check names, references and print legibility."]
    ]] },
  schedules: { name:"Front matter", image:"schedule", page:22, example:"A-601, A-603 and A-604", study:"Compare the door, window and finish schedule columns to the marks used on the plans.", mark:"Schedules support architectural graphics and integration in 04c. Missing or conflicting marks affect Week 14 coordination.",
    steps:[[
      ["base","Place door, window and room finish schedule views."]
    ],[
      ["left","Populate door and window marks, types and sizes. Populate room names, numbers and finishes."]
    ],[
      ["marks","Trace representative plan tags to their rows. Check rated doors against A010 and glazing against elevations."]
    ],[
      ["proof","Clear unassigned or duplicate marks and reconcile dimensions and room names across the set."]
    ]] },
  assembly: { name:"Front matter", image:"assembly", page:22, example:"A-402 and A-405", study:"Follow material callouts at the wall section and enlarged junction. Record how your A003 will organize those layers.", mark:"A003 is /5 in the final 04c rubric. The draft also checks consistent assembly tags across sheets.",
    steps:[[
      ["base","Place the shared assembly legend and allocate space for five assembly categories."]
    ],[
      ["left","Draw wall, floor, roof and ceiling compositions; label layers and add a common tag key."],["marks","Record FRR, STC and R-value with appropriate assembly evidence and identify open values."]
    ],[
      ["notes","Trace printed tags to A200, A300, A400, A500, A010 and A700. Compare section layers against the legend."]
    ],[
      ["proof","Correct mismatches and confirm that the cited evidence matches each assembly as drawn."]
    ]] },
  life: { name:"Life safety plans", image:"life", page:22, example:"A-003", study:"Look for the relationship between rated separations, exit routing and the legend.", scale:"1:100 · lecture example", mark:"A010 and A700 share /10 in 04c. Week 12 reviews the life-safety sheets with the notes, legends and schedules.",
    steps:[[
      ["base","Place the level-specific life-safety view on the A200 base plan with its legend space."]
    ],[
      ["left","Draw egress routes, travel distances, exit widths and occupant loads."],["marks","Add fire separations, ratings keyed to A003, exit signage and the common legend. Keep lighting on A700."]
    ],[
      ["notes","Trace the printed routes to discharge. Verify widths, loads, distances and wall/door ratings against the matrix and plan."]
    ],[
      ["proof","Resolve all path and rating discrepancies. Check the PDF still distinguishes rated line styles."]
    ]] },
  site: { name:"Site plans", image:"site", page:22, example:"A-100", study:"Read the survey boundary, building footprint, approach and notes as separate graphic layers.", mark:"Site plans count in Working Drawings /40 in 04c. Cross-sheet agreement between site, plans, elevations and sections protects the draft coordination marks.",
    steps:[[
      ["base","Place the proposed site view from the survey. Confirm north arrow and property boundary; omit building grids."]
    ],[
      ["left","Show footprint, lot, setbacks, entrance grades, parking and access; start the site statistics."],["marks","Diagram the selected loading option and truck movement per Memo 02. Carry the change into plans and sections."]
    ],[
      ["notes","Show a reviewable statistics table, key plan and legend. Check grades, loading and counts against A200/A201 and the zoning work."]
    ],[
      ["proof","Recheck property vs. setback lines, site dimensions, north arrow and the movement diagram in the PDF."]
    ]] },
  demo: { name:"Site plans", image:"demo", page:22, example:"C-1 (existing site)", study:"Use the survey-based existing site as a model for context and grade information; see Studio W10 for demolition graphics.", mark:"The lecture variant includes this sheet in setup and draft completeness. Use the Week 10 existing/demolition requirements to coordinate it with Proposed.",
    steps:[[
      ["base","Place a separate existing/demolition site view with survey boundary, north and phase filter."]
    ],[
      ["left","Show existing building, curbs, paving, trees, fences, spot elevations and street services."],["marks","Use dashed or hatched graphics and keyed notes for items to remove."]
    ],[
      ["notes","Check the printed legend, existing grade labels and property dimensions against the survey and proposed view."]
    ],[
      ["proof","Reconcile retained elements and property lines with A101; verify phase graphics and omit building grids."]
    ]] },
  plan: { name:"Floor plans", image:"plan", page:22, example:"A-201 to A-203", study:"Read from overall and grid dimensions to openings, room identifiers and section marks.", scale:"1:100 · ARCH 3023", mark:"The floor plans are part of Working Drawings /40. They anchor design function, graphic conventions and Week 14 coordination.",
    steps:[[
      ["base","Place the level plan at 1:100 with a consistent crop, grid and view title."]
    ],[
      ["left","Resolve columns, walls, doors and windows from the shared model; add overall, grid and opening dimension strings."],["marks","Add grid IDs, room names/numbers and wall, door and window tags keyed to A002/A003."]
    ],[
      ["notes","Print section, elevation and enlarged-view callouts. Check rooms, structure, door swings and wall tags across the related views."]
    ],[
      ["proof","Close markup and reconcile plan geometry, names, dimensions and tags with schedules, elevations, sections and dependent plans."]
    ]] },
  elevation: { name:"Elevations", image:"elevation", page:23, example:"A-301 and A-302", study:"On Kenora A-301, compare the east elevation’s grid heads, opening marks, level datums and section references. Apply ARCH 3023 conventions and metric scales to your sheet.", mark:"Elevations are part of Working Drawings /40 in 04c. Week 14 directly tests whether elevations agree with plans, grids and datums.",
    steps:[[
      ["base","Place the named exterior elevation at the agreed scale and place the matching small massing view."]
    ],[
      ["left","Show the exterior walls, doors, windows, roof and visible grade. Match opening positions to the plans."],["marks","Tag the model grids and set the level datums using the shared elevations."]
    ],[
      ["notes","Add vertical dimensions and exterior wall type tags keyed to A003. Reference roof assembly where it appears at the parapet or roofline."],["extra","Make the small matching 3D massing view legible in the printed review set. Keep horizontal dimensions on the plans."]
    ],[
      ["proof","Check every opening, datum and roof or grade break against plans and sections. Close markup and clean overlaps in the exported draft."]
    ]] },
  section: { name:"Building sections", image:"section", page:23, example:"A-401", study:"Follow grids, floor datums and cut structure. Compare the section cut and wall-section references to the plan.", mark:"Building sections count in Working Drawings /40. Agreement with the plans they cut is an explicit Week 14 criterion.",
    steps:[[
      ["base","Place the intended cut from the plan at the agreed scale with a matching small 3D cut view."]
    ],[
      ["left","Draw the cut foundation, slabs, beams, columns and relevant stairs and shafts."],["marks","Use shared grids and datum levels. Establish floor-to-floor heights and the grade relationship."]
    ],[
      ["notes","Dimension the heights, tag cut assemblies to A003, and reference wall sections. Show the section cut in the small 3D view."]
    ],[
      ["proof","Check the cut against A200 plans and elevation levels. Reconcile structure and assembly depths with the details."]
    ]] },
  wall: { name:"Wall sections & details", image:"wall", page:23, example:"A-402, A-403 and A-405", study:"Follow the parent section into a junction detail. Compare the drawing’s layer callouts, dimensions and reference bubbles.", scale:"1:25 section · 1:5 detail · teaching views", mark:"A500 is /5 in 04c for accurate layers, materials, dimensions and scale. Unresolved tags also affect Week 14 coordination.",
    steps:[[
      ["base","Place the wall section (1:20 or 1:25), two intended detail views (1:5 or 1:10) and the assembly 3D view."]
    ],[
      ["left","Build the vertical cut from roof to base. Select and discuss two detail locations with studio; coordinate wall build-ups with A003."],["marks","Draft the material layers and locate the enlarged cuts in the parent wall section."]
    ],[
      ["notes","Show both enlarged details, with layers called out, key dimensions, and FRR/STC/R-value references to A003."],["extra","Place the small 3D assembly view and show how the cut relates to the façade."]
    ],[
      ["proof","Close markup. Check the two detail references, material order, continuity and dimensions against A003, the building section and elevation."]
    ]] },
  enlarged: { name:"Enlarged plans", image:"enlarged", page:23, example:"A-204 to A-206", study:"Compare the enlarged plan with its interior elevations and fixture and clearance annotations.", scale:"1:50 · ARCH 3023", mark:"A600 is part of Working Drawings /40, including design function, detailing and accessibility evidence.",
    steps:[[
      ["base","Place the 1:50 plan, key interior elevations and 3D isometric. Place the parent callout on the floor plan."]
    ],[
      ["left","Lay out fixtures, equipment, door swings and clearances appropriate to the room or suite."]
    ],[
      ["marks","Dimension and label the plan and key interior elevations; tag relevant assemblies to A003."],["extra","Make the 3D view and the parent callout usable in the printed review set."]
    ],[
      ["proof","Check clearances and fixtures in plan and elevation, then reconcile tags and dimensions with the parent plan."]
    ]] },
  shaft: { name:"Enlarged plans", image:"shaft", page:24, example:"A-501 to A-503", study:"Compare enlarged plans to vertical cuts. Follow landings, doors or the shaft through the levels.", scale:"1:50 enlarged plans · Studio W10", mark:"A600 remains in Working Drawings /40. Studio W10 replaces the drawing topics and defines the shaft and stair views.",
    steps:[[
      ["base","Place the full-height cut and a 1:50 enlarged plan at each floor. Place a 3D view."]
    ],[
      ["left","Resolve the shaft footprint, openings, landings or service access at each level. Locate rated walls and connect their types to A003."]
    ],[
      ["marks","Dimension shaft, openings, floor-to-floor heights and the sheet-specific technical clearances."],["extra","Show how the plans and 3D view line up with the full-height section from P1 to roof."]
    ],[
      ["proof","Reconcile the cut, level plans and enclosure ratings with A200, A400, A003 and A010. Close the studio markup."]
    ]] },
  rcp: { name:"Reflected ceiling plans", image:"rcp", page:24, example:"A-210", study:"Separate the reflected ceiling outline, ceiling heights, lighting and other ceiling device symbols.", mark:"A700 shares /10 with life safety in 04c. Ceiling ratings must agree with A003 and the rated boundaries on A010.",
    steps:[[
      ["base","Place the level RCP using the same base and crop as the corresponding life-safety plan."]
    ],[
      ["left","Lay out ceiling types, bulkheads and heights. Tag the rated ceiling assemblies to A003."]
    ],[
      ["marks","Add light locations and fixture types plus sprinkler heads, diffusers and access panels where they affect the ceiling."],["notes","Check device locations against ceiling boundaries and use a readable legend."]
    ],[
      ["proof","Reconcile ceiling heights, ratings and device layouts against sections, A003 and the floor plan."]
    ]] },
  ffe: { name:"Furniture, fixtures & equipment", image:"ffe", page:24, example:"A-204 and A-206", study:"Look at fixture and furniture placement in the enlarged tender plans as a graphic precedent; use the Design Phase layouts for the ARCH 3023 FFE plans.", mark:"FFE is required in the set and counts toward Week 11 and Week 14 sheet completeness. The final rubric provides no separate FFE line item.",
    steps:[[
      ["base","Place the corresponding Design Phase furnished layout on the coordinated level base."]
    ],[
      ["left","Update furniture, fixtures and equipment to the current walls, room names and grid."]
    ],[
      ["marks","Tag fixtures and equipment, furnish the required spaces and verify circulation with the furniture shown."]
    ],[
      ["proof","Reconcile updated equipment and room layouts against A200 and the relevant enlarged views."]
    ]] }
};

// Individual targets address conditions that differ within a sheet family.
function makeSheet(id, title, family, dependencies, week, area, target, source) {
  return {id,title,family,dependencies:dependencies.split(" "),week,area,target,source};
}
const s = makeSheet;
const front = [
  s("A000","Cover sheet","cover","A001 A002 A003 A010 A011 A012 A013",1,"marks","Compare the code matrix and floor-by-floor occupant-load totals.","matrix"),
  s("A001","Notes","notes","A002 A003 A200 A204",1,"marks","Show the same callout heads, tags and level markers that appear on the drawings.","w10"),
  s("A002","Schedules","schedules","A200 A201 A202 A203 A301",1,"left","Reconcile room finish names with the plans and door/window marks with actual openings.","w10"),
  s("A003","Assembly legends","assembly","A010 A200 A301 A401 A501 A701",1,"marks","Collect all four members’ interior/exterior wall contributions and their assigned floor, roof or ceiling types.","w9"),
  s("A010","Life safety · Parking","life","A000 A003 A200 A700",1,"left","Show the parking egress route to the intended discharge, the vestibules and the barrier-free route.","life"),
  s("A011","Life safety · Ground","life","A000 A003 A201 A701",1,"marks","Show the commercial/residential separation, the ground-floor discharge and fire department access information.","life"),
  s("A012","Life safety · Typical","life","A000 A003 A202 A702",1,"left","Mark suite and corridor separations, dead ends, paths to exits and barrier-free suites.","life"),
  s("A013","Life safety · Top level","life","A000 A003 A203 A204 A703",1,"marks","Check roof and penthouse access in addition to the suite-floor separations.","life")
];
const outlineSite = s("A100","Proposed site plan","site","A200 A201 A301 A401",1,"marks","Show the chosen Castelo loading option and reconcile parking totals after the change.","memo2");
const lectureSites = [
  s("A100","Existing & demolition site plan","demo","A101 A200 A201",1,"marks","Distinguish demolition from retained work and key each demolition note.","w10"),
  {...outlineSite,id:"A101",dependencies:["A100",...outlineSite.dependencies]}
];
const plans = [
  s("A200","Parking plan","plan","A010 A201 A401 A700 A800",1,"left","Dimension stalls, aisles and the Castelo ramp. Coordinate the garbage and service rooms and loading path.","w10"),
  s("A201","Ground floor plan","plan","A011 A200 A301 A601 A701 A801",1,"left","Show four Kendal commercial units, entry hall, common space and the barrier-free entrance route.","w10"),
  s("A202","Typical floor plan","plan","A012 A002 A302 A602 A702 A802",1,"marks","Identify suite number, type and area; tag barrier-free suites and show balcony guards.","w10"),
  s("A203","Top level below roof plan","plan","A013 A204 A303 A603 A703 A803",1,"marks","Identify top-level suite types and check the core and roof access against A204.","w10"),
  s("A204","Roof plan","plan","A203 A013 A301 A401 A503",1,"left","Show penthouse, stairs and elevator overrun, slopes, drains and parapets. Label green roof or PV areas where used.","w10")
];
const directions = ["South","East","North","West"];
const elevations = directions.map((direction,i) => s(
  "A30"+i, direction+" elevation","elevation","A003 A201 A202 A204 A40"+i+" A50"+i,2,"notes",[
    "Show the MacPherson frontage and reconcile the corner loading change if Option 1 was selected.",
    "At Castelo, show how the selected loading option changes the façade. Cross-check opening heads, parapet and grade with the east section and plans.",
    "Coordinate the lane-side grade and the northern loading recess if Option 4 was selected.",
    "Cross-check the four Kendal storefront openings, entry and ground-floor grade with A201."
  ][i],i===1?"memo2":"w9"
));
const sections = directions.map((direction,i) => s(
  "A40"+i, direction+" building section","section","A003 A200 A201 A204 A30"+i+" A50"+i,2,"notes",[
    "Check the south grade and floor relationship at the MacPherson frontage.",
    "If this is the selected cut through loading, show the clear height from the loading surface to the obstruction above. Otherwise coordinate with the section that cuts it.",
    "Check north-side grade and the below-grade condition against the survey and plans.",
    "Check the Kendal entrance level and any core elements cut by the section against A201."
  ][i],"w9"
));
const walls = directions.map((direction,i) => s(
  "A50"+i, direction+" wall section & two details","wall","A003 A30"+i+" A40"+i,2,"notes",
  "Make both bubbles land on the "+direction.toLowerCase()+" wall section and check the actual adjoining assemblies at those locations.","w9"
));
const rooms = [
  s("A600","Garbage room & bicycle room","enlarged","A200 A002 A003",2,"marks","Show storage and equipment footprints, access and the route from garbage room to pickup.","w9"),
  s("A601","Lobby & barrier-free washroom","enlarged","A201 A011 A003",2,"marks","Draw the fixture clearances, door approach and clear route into the washroom.","w9"),
  s("A602","Suite 1 & common area kitchen elevations","enlarged","A202 A802 A002 A003",2,"marks","Align the kitchen equipment, millwork and dimensions between plan and interior elevations.","w9"),
  s("A603","Suite 2 & barrier-free washroom in suite","enlarged","A203 A013 A803 A003",2,"marks","Show fixture and approach clearances with the real door swing and furniture layout.","w9")
];
const shafts = [
  s("A600","Exit stair 1","shaft","A010 A011 A200 A201 A400 A003",2,"marks","Show risers, treads, landings, headroom, handrails, guards and discharge for Stair 1.","w10"),
  s("A601","Exit stair 2","shaft","A010 A011 A200 A201 A401 A003",2,"marks","Show risers, treads, landings, headroom, handrails, guards and discharge for Stair 2.","w10"),
  s("A602","Elevator","shaft","A200 A201 A204 A402 A003",2,"marks","Coordinate shaft and door dimensions, stretcher accommodation, pit and overrun.","w10"),
  s("A603","Garbage chute","shaft","A200 A201 A204 A403 A003",2,"marks","Coordinate chute access rooms, the discharge room and the vent at roof.","w10")
];
const levels = ["Parking","Ground","Typical","Top level"];
const ceilings = levels.map((level,i)=>s(
  "A70"+i,"Reflected ceiling plan · "+level,"rcp","A003 A01"+i+" A20"+i+" A40"+i,2,"notes",[
    "Compare overhead services and any rated ceilings with parking clearances and structure.",
    "Check ceiling transitions between retail, entrance and common space.",
    "Check suite and corridor ceiling transitions and device locations.",
    "Coordinate top-floor ceiling conditions with the roof and shaft locations."
  ][i],"w9"
));
const equipment = levels.map((level,i)=>s(
  "A80"+i,"FFE plan · "+level,"ffe","A20"+i+" A60"+i,2,"marks",[
    "Show bicycle, storage and service equipment and their access zones.",
    "Show furniture and equipment in the common space and commercial units.",
    "Furnish the suite types and confirm that furniture clears entries and circulation.",
    "Check top-level layouts against any changes to suite shapes, doors or the core."
  ][i],"w9"
));

const sheetLists = {
  outline:[...front,outlineSite,...plans,...elevations,...sections,...walls,...rooms,...ceilings,...equipment],
  lecture:[...front,...lectureSites,...plans,...elevations,...sections,...walls,...shafts,...ceilings,...equipment]
};

function weeklyFeatures(sheet, index) {
  const features = families[sheet.family].steps[index].slice();
  if (sheet.week === index) features.push([sheet.area,sheet.target]);
  return features;
}

function studyLinks(sheet) {
  const family = families[sheet.family];
  const study = sheet.id === "A301"
    ? "On view 2/A-301, find the grid heads, opening marks, rooftop equipment note and references into A-401. Compare how the elevation sends the reader to a section for information the façade cannot show."
    : family.study;
  const links = [
    ["Kenora tender set · "+family.example,references.kenora,study],
    ["Studio Outline · p. "+family.page,courseFiles.outline+"#page="+family.page,"Sheet organization and content in Section J."]
  ];
  const lectureLinks = {
    w9:["Studio Week 9 · sheet requirements",courseFiles.w9+"#page="+({assembly:17,elevation:19,section:19,wall:20,enlarged:21,rcp:21,ffe:21}[sheet.family] || 15)],
    w10:["Studio Week 10 · site, plans and drawing organization",courseFiles.w10+"#page="+({plan:12,demo:6,notes:20,schedules:13,shaft:15}[sheet.family] || 7)],
    life:["Code Week 9 · life-safety plans",courseFiles.life+"#page=24"],
    matrix:["Code Week 10 · OBC matrix",courseFiles.matrix+"#page=2"],
    memo2:["Project Memo 02 · selected loading option",courseFiles.memo2+"#page=5"]
  };
  links.push(lectureLinks[sheet.source]);
  if (["site","plan","elevation","section"].includes(sheet.family)) links.push(["Project Memo 01 · model and site clarifications",courseFiles.memo1]);
  if (["A200","A201","A401"].includes(sheet.id)) links.push(["Project Memo 02 · show the loading option on plans and the section through the bay",courseFiles.memo2+"#page=6"]);
  if (["cover","life","assembly","elevation","wall","enlarged","shaft","rcp"].includes(sheet.family)) links.push(references.code);
  if (["wall","assembly"].includes(sheet.family)) links.push(references.wall);
  return links;
}

function technicalGuidance(sheet,stage) {
  if(stage===0) return "";
  if(sheet.id==="A301") return "At Castelo, use the elevation to show the opening and change in grade, then show loading headroom on the section that actually cuts the bay. If glazing changes during review, update both the window schedule and the A000 spatial-separation study where it applies.";
  return {
    wall:"Choose the junction that explains your wall system. For a rainscreen at a slab edge, trace the insulation and air/water control layers through the slab line and check the manufacturer’s attachments. If a balcony slab extends outside, study a thermal-break detail and show its relationship to the structure. Confirm the selected conditions with studio.",
    assembly:"Use evidence for the assembly you actually draw. A product data sheet can describe the insulation or another component. For an FRR or STC value, compare the complete tested or listed assembly to your layers, thicknesses and supports.",
    life:"Draw from occupied space to exit discharge and check the route against actual doors and rated enclosures. Verify the governing limits against the applicable code and make the source of the values traceable through A000 and A003.",
    shaft:"Read the enlarged plans and vertical cut together. A door location or landing can work in plan and conflict with an obstruction above. Show the clearance in the view that proves it.",
    enlarged:"Use plan to show approaches and door swings. Use interior elevations to show mounting relationships and the vertical dimensions that cannot be read in plan."
  }[sheet.family] || "";
}
