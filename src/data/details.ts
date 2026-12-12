/**
 * The long version of each project: brief, people, numbers, dates, a caption for every
 * gallery photo, what was kept and changed, and the specification with its makers.
 * `rooms` follows the order of the project's `images` in projects.ts.
 */
export interface Details {
  client: string;
  brief: string;
  team: { name: string; role: string }[];
  partners: { role: string; name: string }[];
  numbers: { value: string; label: string }[];
  timeline: { date: string; text: string }[];
  rooms: { name: string; text: string }[];
  kept: string[];
  changed: string[];
  spec: { item: string; detail: string; source: string }[];
  press?: string;
}

export const details: Record<string, Details> = {
  'bayview-saltbox': {
    client: 'Claire and Tom Whitcomb, a retired schoolteacher and a boatbuilder',
    brief: 'More light, a kitchen that faces the water, and a house that still feels like the 1840s saltbox they bought. Two grandchildren visit most weekends, and Tom wanted somewhere to dry sails.',
    team: [
      { name: 'Maren Hale', role: 'Principal in charge' },
      { name: 'Ada Kowalczyk', role: 'Project lead' },
      { name: 'Josiah Thibodeau', role: 'Joinery design' },
      { name: 'Nell Sprague', role: 'Furniture and textiles' },
    ],
    partners: [
      { role: 'Builder', name: 'Penobscot Joinery, Rockport' },
      { role: 'Plaster', name: 'Coastal Lime Works, Belfast' },
      { role: 'Structural engineer', name: 'Bay Point Engineering' },
      { role: 'Wool curtains', name: 'Sanford Mill Textiles' },
    ],
    numbers: [
      { value: '2,400', label: 'square feet' },
      { value: '14', label: 'months, first visit to install' },
      { value: '2', label: 'partition walls removed' },
      { value: '31 ft', label: 'of white oak cabinetry' },
    ],
    timeline: [
      { date: 'Mar 2024', text: 'First visit. Measured survey and a day of photographs in winter light.' },
      { date: 'May 2024', text: 'Plans agreed: kitchen moves to the south, chimney mass stays.' },
      { date: 'Sep 2024', text: 'Partitions out, dropped ceiling down, original beams found intact.' },
      { date: 'Feb 2025', text: 'Limewash goes on the chimney in three coats over two weeks.' },
      { date: 'May 2025', text: 'Install in five days. The Whitcombs moved back in on a Friday.' },
    ],
    rooms: [
      { name: 'Kitchen', text: 'One run of quarter-sawn white oak ends at a window seat over the harbor. The counter is honed Deer Isle granite, 1¼ inches thick, with a pencil-round edge so it does not chip.' },
      { name: 'Chimney and stair', text: 'The central chimney is wrapped in **hand-troweled limewash that turns pink at sunset.** The new oak stair curls around it on the line of the old one.' },
      { name: 'Window seat', text: '**Eighteen inches deep**, with drawers for charts and binoculars underneath. The cushion is a Sanford wool in oatmeal, piped in spruce.' },
      { name: 'Primary bedroom', text: '**Kept small and low.** Heavy wool curtains, a reading lamp on each side and a deep sill that holds a mug.' },
      { name: 'Mudroom', text: 'Beadboard painted spruce, an oak bench and **fourteen pegs** at two heights. There is a rail at the back for Tom’s sails.' },
    ],
    kept: ['The central chimney and its three fireboxes', 'Wide pine floors upstairs', 'Low ceilings in the bedrooms', 'Original window sashes, reglazed'],
    changed: ['Kitchen moved from the north lean-to to the south side', 'Two partitions and a dropped ceiling removed', 'New stair around the chimney', 'Mudroom made from the old pantry'],
    spec: [
      { item: 'Cabinetry', detail: 'Quarter-sawn white oak, oil finish, brass cup pulls', source: 'Penobscot Joinery' },
      { item: 'Counters', detail: 'Honed Deer Isle granite', source: 'Freshwater Stone, Orland' },
      { item: 'Walls', detail: 'Lime plaster with natural limewash', source: 'Coastal Lime Works' },
      { item: 'Curtains', detail: 'Undyed and spruce wool, interlined', source: 'Sanford Mill Textiles' },
      { item: 'Lighting', detail: 'Unlacquered brass sconces and pendants', source: 'Belfast Forge' },
      { item: 'Stoneware', detail: 'Open-shelf tableware in oatmeal glaze', source: 'Blue Hill Pottery' },
    ],
    press: 'Featured in Maine Home + Design, autumn 2025',
  },
  'the-alder-inn': {
    client: 'Imogen Barrows, who left a London hotel group to run her own inn',
    brief: 'Fourteen rooms that feel like a friend’s house, a parlor guests actually sit in, and a small bar locals will walk to. Open for Memorial Day, eleven months away.',
    team: [
      { name: 'Josiah Thibodeau', role: 'Project lead' },
      { name: 'Maren Hale', role: 'Principal in charge' },
      { name: 'Nell Sprague', role: 'Sourcing and art' },
      { name: 'Rafe Delisle', role: 'Procurement and schedule' },
    ],
    partners: [
      { role: 'Builder', name: 'Kennebunk River Builders' },
      { role: 'Bar counter', name: 'Saco Sheet Metal, zinc' },
      { role: 'Graphic identity', name: 'Field Notes Studio, Portland' },
      { role: 'Upholstery', name: 'Westbrook Upholstery Co.' },
    ],
    numbers: [
      { value: '14', label: 'guest rooms' },
      { value: '11', label: 'months to opening' },
      { value: '412', label: 'pieces of furniture specified' },
      { value: '87%', label: 'sourced within a day’s drive' },
    ],
    timeline: [
      { date: 'Jun 2023', text: 'Walked the house with Imogen. Fourteen rooms, eight shared baths, one hidden fireplace.' },
      { date: 'Aug 2023', text: 'Four floor palettes agreed: marsh, pine, harbor and fog.' },
      { date: 'Oct 2023', text: 'Work started at the top floor so three floors could stay closed and clean.' },
      { date: 'Mar 2024', text: 'Carriage house fireplace opened up behind 1994 drywall.' },
      { date: 'May 2024', text: 'Opened on Memorial Day weekend, fully booked.' },
    ],
    rooms: [
      { name: 'Reading parlor', text: 'Spruce walls, **the reopened fireplace** and two rust velvet chairs. Guests borrow books on an honor system that has lost four books in two years.' },
      { name: 'Guest rooms', text: 'Painted pine floors, oak four-posters and a desk under every window. Each floor takes **its quilt color from the view.**' },
      { name: 'Carriage house bar', text: 'Twelve seats at a zinc counter, a fire and lamps at elbow height. The menu **changes on Thursdays.**' },
      { name: 'Breakfast room', text: 'One long scrubbed table and mismatched Windsor chairs, so **strangers end up talking.**' },
      { name: 'Baths', text: 'Honed marble ledges, unlacquered brass taps and painted panelling. **Every fitting can be repaired by a local plumber.**' },
    ],
    kept: ['Federal mantels in six rooms', 'Original pine floorboards under the carpet', 'The carriage house frame', 'The front stair and its handrail'],
    changed: ['Shared baths replaced with private ones', 'Carpet, swags and TVs removed', 'Carriage house turned into a bar', 'Breakfast room moved to the garden side'],
    spec: [
      { item: 'Bar top', detail: 'Hand-folded zinc over oak', source: 'Saco Sheet Metal' },
      { item: 'Beds', detail: 'Oak four-posters with turned posts', source: 'Auburn Chairworks' },
      { item: 'Quilts', detail: 'Four floor colorways in wool', source: 'Maine Woolens, Brunswick' },
      { item: 'Bath stone', detail: 'Honed Danby marble', source: 'Freshwater Stone, Orland' },
      { item: 'Taps', detail: 'Unlacquered brass, two-handle', source: 'Belfast Forge' },
      { item: 'Art', detail: '62 works by Maine painters and printmakers', source: 'Collected by Nell Sprague' },
    ],
    press: 'Down East, “Where to stay”, summer 2024',
  },
  'rangeley-lake-camp': {
    client: 'Dana Okafor and her three cousins, who inherited the camp together',
    brief: 'Make it warm enough for February without losing a single board of the pine. Sleep eleven. Give the dogs somewhere to dry off.',
    team: [
      { name: 'Ada Kowalczyk', role: 'Project lead' },
      { name: 'Maren Hale', role: 'Principal in charge' },
      { name: 'Nell Sprague', role: 'Furniture and textiles' },
    ],
    partners: [
      { role: 'Builder', name: 'Western Mountains Builders, Rangeley' },
      { role: 'Mason', name: 'Dead River Stoneworks' },
      { role: 'Energy consultant', name: 'Tight House Maine' },
      { role: 'Blankets', name: 'Dirigo Woolen Mill' },
    ],
    numbers: [
      { value: '1,850', label: 'square feet' },
      { value: '612', label: 'pine boards numbered and refitted' },
      { value: '11', label: 'beds' },
      { value: '−20°F', label: 'and still warm inside' },
    ],
    timeline: [
      { date: 'Aug 2021', text: 'First visit by boat. The road was washed out.' },
      { date: 'Oct 2021', text: 'Every pine board numbered and photographed before it came down.' },
      { date: 'Dec 2021', text: 'Insulation, new wiring and a heated slab in the boot room.' },
      { date: 'Feb 2022', text: 'Boards back up in the same order. Fireplace rebuilt.' },
      { date: 'Jun 2022', text: 'Furnished and handed over in time for the cousins’ summer.' },
    ],
    rooms: [
      { name: 'Great room', text: '**The 1924 pine** is cleaned and oiled pale. The fireplace was taken down to the hearth and rebuilt so it draws properly **for the first time in decades.**' },
      { name: 'Bunk room', text: '**Six built-in bunks**, each with a curtain, a shelf and a reading light. The cousins’ children drew lots for them.' },
      { name: 'Boot room', text: 'Heated slate with a floor drain, **forty pegs** and a bench long enough for four people taking off ski boots.' },
      { name: 'Screened porch', text: 'Kept as it was, with storm panels that drop into the screens in November.' },
      { name: 'Kitchen', text: 'A knotty pine island on iron legs and open shelves of enamelware. The window over the sink faces the ice.' },
    ],
    kept: ['Every board of the 1924 knotty pine', 'The fieldstone fireplace, rebuilt with its own stones', 'The screened porch', 'The camp’s original name board'],
    changed: ['Walls and roof insulated to winter standard', 'Boot room added at the road door', 'Bunk room built in the old storage loft', 'New wiring, heating and plumbing throughout'],
    spec: [
      { item: 'Walls', detail: 'Original knotty pine, cleaned and oiled', source: 'Western Mountains Builders' },
      { item: 'Hearth', detail: 'Fieldstone, rebuilt with a new flue liner', source: 'Dead River Stoneworks' },
      { item: 'Boot room floor', detail: 'Heated Monson slate', source: 'Sheldon Slate, Monson' },
      { item: 'Blankets', detail: 'Red and cream camp wool', source: 'Dirigo Woolen Mill' },
      { item: 'Lighting', detail: 'Black iron lamps and sconces', source: 'Belfast Forge' },
      { item: 'Sofa', detail: '10 ft, wool upholstery, kiln-dried maple frame', source: 'Westbrook Upholstery Co.' },
    ],
    press: 'Remodelista house tour, 2023',
  },
  'ledge-house': {
    client: 'Priya and Sam Lindqvist, a surgeon and a software engineer, with two Bernese mountain dogs',
    brief: 'The architecture is finished and they love it. They do not love living in it yet. Make it warm, quiet and impossible for two large dogs to ruin.',
    team: [
      { name: 'Maren Hale', role: 'Project lead' },
      { name: 'Josiah Thibodeau', role: 'Built-ins and joinery' },
      { name: 'Nell Sprague', role: 'Furniture, rugs and art' },
    ],
    partners: [
      { role: 'Architect', name: 'Halsey Field Architects' },
      { role: 'Builder', name: 'Cape Shore Construction' },
      { role: 'Walnut joinery', name: 'Kennebec Woodworks' },
      { role: 'Rugs', name: 'Hand-tufted by Old Port Rug Co.' },
    ],
    numbers: [
      { value: '3,600', label: 'square feet' },
      { value: '18', label: 'months' },
      { value: '42 ft', label: 'of walnut shelving' },
      { value: '−9 dB', label: 'echo in the living room after rugs and panels' },
    ],
    timeline: [
      { date: 'Jan 2020', text: 'Brought in as the concrete shell was being finished.' },
      { date: 'Apr 2020', text: 'Acoustic test in the empty living room. It rang like a church.' },
      { date: 'Sep 2020', text: 'Walnut library and kitchen built-ins drawn and approved.' },
      { date: 'Mar 2021', text: 'Rugs, curtains and upholstery samples tested with the dogs.' },
      { date: 'Jun 2021', text: 'Final install. The dogs chose their bed by the glass on day one.' },
    ],
    rooms: [
      { name: 'Living room', text: 'A long wool sofa, a hand-tufted rug thick enough to absorb sound, and a walnut bench under the glass where everyone ends up.' },
      { name: 'Library wall', text: 'Oiled walnut floor to ceiling, with a blackened steel ladder. It hides acoustic panels behind the books.' },
      { name: 'Dining', text: 'A solid walnut table under the skylight, seating ten, with leather chairs that wipe clean.' },
      { name: 'Primary suite', text: 'A low oak bed facing the sea, linen in gray and a single rust throw. Curtains close the glass wall completely.' },
    ],
    kept: ['The architect’s board-formed concrete, untouched', 'Every view line through the glass', 'The polished concrete floors'],
    changed: ['Acoustic panels hidden behind shelving', 'Wool rugs and curtains in every room', 'Built-ins for books, dogs and boots', 'Lighting dropped to sitting height'],
    spec: [
      { item: 'Library', detail: 'Oiled black walnut, blackened steel ladder', source: 'Kennebec Woodworks' },
      { item: 'Rugs', detail: 'Hand-tufted New Zealand wool, 1 in pile', source: 'Old Port Rug Co.' },
      { item: 'Sofa', detail: 'Performance wool, removable covers', source: 'Westbrook Upholstery Co.' },
      { item: 'Curtains', detail: 'Full-height undyed linen on ceiling track', source: 'Sanford Mill Textiles' },
      { item: 'Dining chairs', detail: 'Steel frames, saddle leather', source: 'Portland Leatherworks' },
      { item: 'Lamps', detail: 'Hand-thrown ceramic bases, linen shades', source: 'Blue Hill Pottery' },
    ],
  },
  'blue-hill-barn': {
    client: 'Ruth Achterberg, a ceramicist who sells through galleries in Boston and New York',
    brief: 'A studio that can take clay, water and a kiln, and a guest loft above that feels nothing like a workshop. Do not hide the frame.',
    team: [
      { name: 'Maren Hale', role: 'Project lead' },
      { name: 'Ada Kowalczyk', role: 'Drawings and site' },
      { name: 'Nell Sprague', role: 'Loft furnishing' },
    ],
    partners: [
      { role: 'Builder', name: 'Peninsula Timber Frames, Brooksville' },
      { role: 'Kiln installation', name: 'Downeast Kiln Service' },
      { role: 'Clay plaster', name: 'Green Mountain Clay, applied by Ruth' },
      { role: 'Concrete floor', name: 'Granite State Polishing' },
    ],
    numbers: [
      { value: '1,600', label: 'square feet' },
      { value: '1870s', label: 'frame, every beam visible' },
      { value: '28 ft', label: 'north roof window' },
      { value: '2,300°F', label: 'kiln, vented through the roof' },
    ],
    timeline: [
      { date: 'Oct 2018', text: 'First visit. The barn had a boat in it and daylight between every board.' },
      { date: 'Jan 2019', text: 'Frame survey. Two sills replaced, everything else sound.' },
      { date: 'Apr 2019', text: 'Insulated box built inside the frame, wall by wall.' },
      { date: 'Aug 2019', text: 'Kiln room and wash-up sink commissioned.' },
      { date: 'Oct 2019', text: 'First firing. The loft took its first guest the same weekend.' },
    ],
    rooms: [
      { name: 'Studio', text: 'Polished concrete, two wheels, ware boards on rails and even north light from a 28-foot roof window.' },
      { name: 'Guest loft', text: 'Tucked between the upper beams with a low bed, a wool rug and a round window that catches sunrise over the bay.' },
      { name: 'Glaze shelves', text: 'Open oak shelving for test tiles, organized by firing. It doubles as a room divider.' },
      { name: 'The barn at dusk', text: 'From the field the barn looks as it always has, except for the light coming through the roof.' },
    ],
    kept: ['The hand-hewn post-and-beam frame', 'The weathered shingle exterior', 'The hay door, now a window'],
    changed: ['An insulated, heated box set inside the frame', 'Dirt floor replaced with polished concrete', 'Kiln room and wash-up added', 'Guest loft built between the upper beams'],
    spec: [
      { item: 'Frame', detail: 'Original hemlock and oak, limewashed', source: 'Peninsula Timber Frames' },
      { item: 'Walls', detail: 'Clay plaster, applied by the client', source: 'Green Mountain Clay' },
      { item: 'Floor', detail: 'Polished concrete with radiant heat', source: 'Granite State Polishing' },
      { item: 'Roof window', detail: 'North-facing, 28 ft, laminated glass', source: 'Peninsula Timber Frames' },
      { item: 'Loft rug', detail: 'Flatweave in undyed wool', source: 'Maine Woolens' },
      { item: 'Shelving', detail: 'Rough-sawn white oak', source: 'Kennebec Woodworks' },
    ],
  },
  'harbor-rye-bakery': {
    client: 'Mateo Ruiz and Hannah Lowell, two bakers from Brunswick',
    brief: 'A room built around the oven. Bakers start at 3 a.m., the queue starts at 7, and both have to work. Twenty seats, no more.',
    team: [
      { name: 'Maren Hale', role: 'Project lead' },
      { name: 'Nell Sprague', role: 'Furniture and lighting' },
    ],
    partners: [
      { role: 'Builder', name: 'Fore Street Builders' },
      { role: 'Oven', name: 'Deck oven from Vermont, installed by Bakery Systems NE' },
      { role: 'Terrazzo', name: 'Casco Terrazzo' },
      { role: 'Signage', name: 'Hand-painted by Ellie Sawyer' },
    ],
    numbers: [
      { value: '20', label: 'seats' },
      { value: '6', label: 'months to opening' },
      { value: '90 sec', label: 'average wait at the counter' },
      { value: '1911', label: 'pressed-tin ceiling, uncovered' },
    ],
    timeline: [
      { date: 'Feb 2018', text: 'Two mornings at the bakers’ old space with a stopwatch.' },
      { date: 'Apr 2018', text: 'Plan agreed: oven on show, queue along the wall.' },
      { date: 'Jun 2018', text: 'Drop ceiling down. The 1911 pressed tin was there and intact.' },
      { date: 'Aug 2018', text: 'Oven craned in through the front window.' },
      { date: 'Oct 2018', text: 'Opened. The line went round the corner by 7:15.' },
    ],
    rooms: [
      { name: 'Bake floor', text: 'Behind a glass wall, so the street watches the bread go in. Flour dust catches the morning sun.' },
      { name: 'Communal table', text: 'One long oak table under the windows. It seats twelve, and everyone shares the butter.' },
      { name: 'Pastry counter', text: 'Shallow and long, at eye level, so customers decide before they reach the till.' },
      { name: 'The morning queue', text: 'The line runs along the wall and never blocks the door. Regulars know which floor tile means “next”.' },
    ],
    kept: ['The 1911 pressed-tin ceiling', 'The chandlery’s tall front windows', 'Granite sills and the cast-iron columns'],
    changed: ['Drop ceiling and fluorescent tubes removed', 'Glass wall to the bake floor', 'Counter moved from the door to the side wall', 'Terrazzo floor poured over the old carpet tiles'],
    spec: [
      { item: 'Floor', detail: 'Poured terrazzo with granite chips', source: 'Casco Terrazzo' },
      { item: 'Counter', detail: 'White oak with a zinc top', source: 'Kennebec Woodworks' },
      { item: 'Communal table', detail: 'Solid white oak, 14 ft', source: 'Kennebec Woodworks' },
      { item: 'Stools', detail: 'Bentwood, ash', source: 'Vintage, sourced by Nell Sprague' },
      { item: 'Tiles', detail: 'Glazed handmade tile behind the oven', source: 'Blue Hill Pottery' },
      { item: 'Lighting', detail: 'Enamel pendants, warm 2700K', source: 'Belfast Forge' },
    ],
    press: 'Portland Press Herald, opening review, 2018',
  },
  'munjoy-hill-flat': {
    client: 'Hollis Grant, a retired Portland harbor pilot',
    brief: 'Get the bay window back, and find room for 31 shelf-feet of paperbacks and 18 of charts and atlases in 910 square feet.',
    team: [
      { name: 'Maren Hale', role: 'Project lead and joinery' },
      { name: 'Nell Sprague', role: 'Furnishing' },
    ],
    partners: [
      { role: 'Builder', name: 'Eastern Prom Building Co.' },
      { role: 'Ash joinery', name: 'Kennebec Woodworks' },
      { role: 'Floor painting', name: 'Munjoy Painting' },
    ],
    numbers: [
      { value: '910', label: 'square feet' },
      { value: '49', label: 'shelf-feet of books and charts' },
      { value: '7', label: 'months' },
      { value: '3', label: 'bay windows, whole again' },
    ],
    timeline: [
      { date: 'Nov 2016', text: 'Hollis arrives at the first meeting with his library measured.' },
      { date: 'Jan 2017', text: 'Joinery drawn first, rooms second.' },
      { date: 'Mar 2017', text: 'The 1972 partition comes down. The bay is whole again.' },
      { date: 'May 2017', text: 'Ash built-ins installed in nine days.' },
      { date: 'Jun 2017', text: 'Books shelved, charts filed. Hollis hosted his old crew.' },
    ],
    rooms: [
      { name: 'Window bench', text: 'Built across all three bay windows, with books stored beneath. From here you can see the ferries come in.' },
      { name: 'Kitchen wall', text: 'The whole kitchen fits along one wall of pale ash. The kettle is the one rust-orange thing in the flat.' },
      { name: 'Fold-away desk', text: 'Built into the ash wall. It folds down for chart work and closes flush when guests come.' },
      { name: 'Bedroom alcove', text: 'A built-in bed nook at the quiet back of the flat, with linen curtains and shelves at the head.' },
    ],
    kept: ['The 1894 bay window and its trim', 'Painted fir floors', 'The original front door and transom'],
    changed: ['The 1972 partition removed', 'Bedroom moved to the back', 'Storage built into every wall without a view', 'Kitchen fitted along a single wall'],
    spec: [
      { item: 'Joinery', detail: 'White ash, clear finish, push latches', source: 'Kennebec Woodworks' },
      { item: 'Floor', detail: 'Original fir, painted fog gray', source: 'Munjoy Painting' },
      { item: 'Chart drawers', detail: 'Flat files under the window bench', source: 'Kennebec Woodworks' },
      { item: 'Bench cushions', detail: 'Wool in bay fog', source: 'Sanford Mill Textiles' },
      { item: 'Kettle', detail: 'Enamel, buoy orange', source: 'Hollis’s own' },
      { item: 'Lighting', detail: 'Brass swing-arm lamps', source: 'Belfast Forge' },
    ],
  },
  'peaks-island-cottage': {
    client: 'Gwen Pelletier, who inherited her grandfather’s cottage',
    brief: 'Make it light, make it easy, and have it ready by the Fourth of July. Everything has to arrive on a ferry.',
    team: [{ name: 'Maren Hale', role: 'Design, sourcing and install' }],
    partners: [
      { role: 'Freight', name: 'The Peaks Island car ferry' },
      { role: 'Painting', name: 'Island Paint and Repair' },
      { role: 'Slipcovers', name: 'Westbrook Upholstery Co.' },
    ],
    numbers: [
      { value: '1,300', label: 'square feet' },
      { value: '4', label: 'days to install' },
      { value: '1', label: 'ferry delivery' },
      { value: '146', label: 'items, labelled by room' },
    ],
    timeline: [
      { date: 'Jan 2015', text: 'Northlight’s first commission. Measured in the snow.' },
      { date: 'Mar 2015', text: 'Every piece chosen to fit through a cottage door after a ferry ride.' },
      { date: 'May 2015', text: 'Paneling painted and the porch storm windows removed.' },
      { date: 'Jun 2015', text: 'One ferry, one truck and four days of install.' },
      { date: 'Jul 2015', text: 'Gwen arrived for the Fourth. The beds were made.' },
    ],
    rooms: [
      { name: 'The porch', text: 'Storm windows off, the rail repainted and six wicker chairs facing Portland across the water.' },
      { name: 'Living room', text: 'Exposed studs and the backs of the shingles, painted salt white. One long slipcovered sofa faces the sea.' },
      { name: 'Bunk nook', text: 'Built-in beds under the eaves with ticking pillows. The grandchildren claim it before the bags are in.' },
      { name: 'Outdoor shower', text: 'A cedar enclosure with a brass head, hydrangeas and towel hooks. Everyone uses it, even in September.' },
    ],
    kept: ['The 1908 shingle shell', 'Exposed stud walls', 'The captain’s porch rail'],
    changed: ['Paneling painted salt white', 'Porch reopened to the sea', 'Seven armchairs became one long sofa', 'Outdoor shower added'],
    spec: [
      { item: 'Sofa', detail: '9 ft, washable linen slipcover', source: 'Westbrook Upholstery Co.' },
      { item: 'Paint', detail: 'Salt white walls, sea-glass trim', source: 'Island Paint and Repair' },
      { item: 'Porch chairs', detail: 'Salvaged wicker, restored', source: 'Found by Maren on the mainland' },
      { item: 'Rugs', detail: 'Jute flatweave', source: 'Portland Rug Co.' },
      { item: 'Bedding', detail: 'Blue ticking and white linen', source: 'Maine Woolens' },
      { item: 'Shower', detail: 'Cedar, unlacquered brass head', source: 'Island Paint and Repair' },
    ],
  },
};
