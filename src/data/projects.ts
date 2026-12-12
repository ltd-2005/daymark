export type Tone = 'oak' | 'spruce' | 'granite' | 'fog' | 'ember' | 'tide';
export type Category = 'Residential' | 'Hospitality' | 'Renovation';

export interface Project {
  slug: string;
  title: string;
  category: Category;
  year: number;
  town: string;
  tone: Tone;
  summary: string;
  intro: string;
  facts: { label: string; value: string }[];
  chapters: { heading: string; body: string }[];
  palette: { name: string; hex: string }[];
  quote: { text: string; name: string; role: string };
  images: { label: string; tone: Tone }[];
  beforeAfter?: { label: string };
}

export interface Showcase {
  built: string;
  style: { name: string; line: string; traits: string[] };
  history: { year: string; text: string }[];
  before: { label: string; was: string; now: string };
  story: string[];
}


export const projects: Project[] = [
  {
    slug: 'bayview-saltbox',
    title: 'Bayview Saltbox',
    category: 'Renovation',
    year: 2025,
    town: 'Camden',
    tone: 'oak',
    summary: 'An 1840s saltbox above the harbor, opened up without losing its low, sheltering rooms.',
    intro:
      'The owners wanted more light and fewer walls. The house wanted to stay a saltbox. We kept the original chimney mass at the center, took out two partitions that blocked the south windows, and let the kitchen run the full depth of the house so the harbor is visible from the stove.',
    facts: [
      { label: 'Scope', value: 'Full interior renovation' },
      { label: 'Size', value: '2,400 sq ft' },
      { label: 'Duration', value: '14 months' },
      { label: 'Builder', value: 'Penobscot Joinery' },
    ],
    chapters: [
      {
        heading: 'Keeping the center',
        body: 'Saltboxes are built around a central chimney. **Rather than remove it**, we wrapped it in a limewashed plaster that changes color through the day and built the new stair around it.',
      },
      {
        heading: 'A kitchen that faces the water',
        body: '**The kitchen moved from the dark north side** to the full depth of the house. A single run of white oak cabinetry ends at a window seat over the harbor.',
      },
      {
        heading: 'Winter rooms',
        body: 'Upstairs, **the bedrooms stay small and warm.** Wool curtains from a Sanford mill, deep sills and a low reading light at every bed.',
      },
    ],
    palette: [
      { name: 'Limewash', hex: '#E4DFD4' },
      { name: 'White oak', hex: '#B89A74' },
      { name: 'Harbor slate', hex: '#4E5A5C' },
      { name: 'Spruce', hex: '#24443A' },
    ],
    quote: {
      text: 'We can see **the boats from the stove** now. The house still feels like **the one we fell for.**',
      name: 'Claire and Tom Whitcomb',
      role: 'Homeowners, Camden',
    },
    images: [
      { label: 'Kitchen toward harbor window', tone: 'oak' },
      { label: 'Limewashed chimney and stair', tone: 'fog' },
      { label: 'Window seat detail', tone: 'oak' },
      { label: 'Primary bedroom, morning', tone: 'granite' },
      { label: 'Mudroom bench and pegs', tone: 'spruce' },
    ],
  },
  {
    slug: 'the-alder-inn',
    title: 'The Alder Inn',
    category: 'Hospitality',
    year: 2024,
    town: 'Kennebunkport',
    tone: 'spruce',
    summary: 'Fourteen rooms, a reading parlor and a bar, in a sea captain’s house turned inn.',
    intro:
      'The Alder had good bones and a tired 1990s fit-out. The new owners wanted an inn that feels like staying with a friend who has excellent taste and a very good bar. We redesigned every room, the parlor, the breakfast room and a small bar in the old carriage house.',
    facts: [
      { label: 'Scope', value: 'Interiors, FF&E, branding support' },
      { label: 'Rooms', value: '14 guest rooms' },
      { label: 'Duration', value: '11 months' },
      { label: 'Opened', value: 'May 2024' },
    ],
    chapters: [
      {
        heading: 'Fourteen rooms, four moods',
        body: 'Each floor has its own palette, taken from the view out its windows: marsh, pine, harbor and fog. Guests return asking for a floor, not a room number.',
      },
      {
        heading: 'The carriage house bar',
        body: 'Twelve seats, a zinc counter and a fireplace we found behind drywall. The lighting is low enough that the fire does most of the work.',
      },
      {
        heading: 'Built to be used',
        body: 'Hospitality interiors take a beating. Everything a guest touches is solid, repairable and sourced within a day’s drive.',
      },
    ],
    palette: [
      { name: 'Marsh', hex: '#8A8F6E' },
      { name: 'Pine', hex: '#2F4A3E' },
      { name: 'Zinc', hex: '#A3A8A6' },
      { name: 'Ember', hex: '#B5532C' },
    ],
    quote: {
      text: 'Our guests **photograph the hallways**. Nobody photographs hallways.',
      name: 'Imogen Barrows',
      role: 'Owner, The Alder Inn',
    },
    images: [
      { label: 'Reading parlor', tone: 'spruce' },
      { label: 'Guest room, pine floor', tone: 'oak' },
      { label: 'Carriage house bar', tone: 'ember' },
      { label: 'Breakfast room table', tone: 'fog' },
      { label: 'Bath with marble ledge', tone: 'granite' },
    ],
  },
  {
    slug: 'rangeley-lake-camp',
    title: 'Rangeley Lake Camp',
    category: 'Renovation',
    year: 2022,
    town: 'Rangeley',
    tone: 'tide',
    summary: 'A 1920s sporting camp, winterised for a family who now spends February there.',
    intro:
      'The camp was built for summer. The family wanted to use it in the snow. We insulated, re-wired and re-planned it, keeping the knotty pine and the big stone fireplace, and adding a proper boot room and a bunk room for the cousins.',
    facts: [
      { label: 'Scope', value: 'Renovation and furnishing' },
      { label: 'Size', value: '1,850 sq ft' },
      { label: 'Duration', value: '10 months' },
      { label: 'Builder', value: 'Western Mountains Builders' },
    ],
    chapters: [
      {
        heading: 'Pine stays',
        body: 'We cleaned and oiled the original knotty pine rather than painting it. Against it, everything else is quiet: wool, linen, black iron.',
      },
      {
        heading: 'The boot room',
        body: 'Heated slate floor, a drain, a bench for every person and hooks at child height. It is the most-used room in the house.',
      },
      {
        heading: 'Bunks for six',
        body: 'Built-in bunks with their own lights, shelves and curtains. Each one has a small window to the lake.',
      },
    ],
    palette: [
      { name: 'Knotty pine', hex: '#C29A62' },
      { name: 'Lake', hex: '#3C5866' },
      { name: 'Iron', hex: '#2A2D2C' },
      { name: 'Wool', hex: '#D9D4C7' },
    ],
    quote: {
      text: 'We used to close it up in October. Now **the kids beg to go up in February.**',
      name: 'Dana Okafor',
      role: 'Homeowner, Rangeley',
    },
    images: [
      { label: 'Great room with stone fireplace', tone: 'oak' },
      { label: 'Built-in bunk room', tone: 'tide' },
      { label: 'Boot room, slate floor', tone: 'granite' },
      { label: 'Screened porch in snow', tone: 'fog' },
      { label: 'Kitchen island in pine', tone: 'oak' },
    ],
  },
  {
    slug: 'ledge-house',
    title: 'Ledge House',
    category: 'Residential',
    year: 2021,
    town: 'Cape Elizabeth',
    tone: 'granite',
    summary: 'A new house on granite ledge, furnished to feel as settled as the rock it sits on.',
    intro:
      'The architecture was finished when we arrived: concrete, glass and a lot of sky. Our job was to make it a home for a couple and two large dogs. We specified every surface inside, designed the built-ins and furnished it room by room.',
    facts: [
      { label: 'Scope', value: 'Interior architecture and furnishing' },
      { label: 'Size', value: '3,600 sq ft' },
      { label: 'Duration', value: '18 months' },
      { label: 'Architect', value: 'Halsey Field Architects' },
    ],
    chapters: [
      {
        heading: 'Softening concrete',
        body: 'Heavy wool rugs, oiled walnut and deep upholstered seating sit against the concrete so that the house feels warm even on gray days.',
      },
      {
        heading: 'Dog-proof, not dog-themed',
        body: 'Performance fabrics that look like linen, a dog wash in the mudroom and floors that forgive claws.',
      },
    ],
    palette: [
      { name: 'Ledge', hex: '#7D817D' },
      { name: 'Walnut', hex: '#5B4334' },
      { name: 'Sea fog', hex: '#C9CFCB' },
      { name: 'Rust', hex: '#A4532F' },
    ],
    quote: {
      text: 'It feels like **the house has always been here.**',
      name: 'Priya and Sam Lindqvist',
      role: 'Homeowners, Cape Elizabeth',
    },
    images: [
      { label: 'Living room toward the ledge', tone: 'granite' },
      { label: 'Walnut library wall', tone: 'oak' },
      { label: 'Dining under skylight', tone: 'fog' },
      { label: 'Primary suite', tone: 'tide' },
    ],
  },
  {
    slug: 'munjoy-hill-flat',
    title: 'Munjoy Hill Flat',
    category: 'Residential',
    year: 2017,
    town: 'Portland',
    tone: 'fog',
    summary: 'A top-floor flat in a triple-decker, planned around one long view of Casco Bay.',
    intro:
      'Nine hundred square feet, one very good window. We moved the bedroom to the back, opened the front to the bay and built storage into every wall that did not have a view.',
    facts: [
      { label: 'Scope', value: 'Renovation and furnishing' },
      { label: 'Size', value: '910 sq ft' },
      { label: 'Duration', value: '7 months' },
      { label: 'Builder', value: 'Eastern Prom Building Co.' },
    ],
    chapters: [
      {
        heading: 'One room, many jobs',
        body: 'Kitchen, dining and living share a single room. A long bench under the window is seating, storage and a place to watch the ferries.',
      },
      {
        heading: 'Storage in the walls',
        body: 'Every wall without a view holds something: books, coats, a desk that folds away, the vacuum.',
      },
    ],
    palette: [
      { name: 'Bay fog', hex: '#D3D8D4' },
      { name: 'Ash', hex: '#BFAF96' },
      { name: 'Ink', hex: '#1E2522' },
      { name: 'Buoy', hex: '#CF5B2A' },
    ],
    quote: {
      text: 'It is **the smallest place I have lived** and the first one that never feels cluttered.',
      name: 'Hollis Grant',
      role: 'Homeowner, Portland',
    },
    images: [
      { label: 'Window bench over Casco Bay', tone: 'fog' },
      { label: 'Kitchen wall of ash', tone: 'oak' },
      { label: 'Fold-away desk', tone: 'granite' },
      { label: 'Bedroom alcove', tone: 'tide' },
    ],
  },
  {
    slug: 'harbor-rye-bakery',
    title: 'Harbor Rye Bakery',
    category: 'Hospitality',
    year: 2018,
    town: 'Portland',
    tone: 'ember',
    summary: 'A bakery and twenty-seat café, built around the oven and the morning queue.',
    intro:
      'The bakers start at three in the morning, the queue starts at seven. We designed a room that works for both: an open bake floor behind glass, a counter that moves the line quickly and a long communal table under the windows.',
    facts: [
      { label: 'Scope', value: 'Interiors and lighting' },
      { label: 'Seats', value: '20' },
      { label: 'Duration', value: '6 months' },
      { label: 'Opened', value: 'October 2018' },
    ],
    chapters: [
      {
        heading: 'The oven as the stage',
        body: 'The deck oven sits behind a glass wall at the back, so the first thing you see on entering is bread coming out.',
      },
      {
        heading: 'A queue that moves',
        body: 'The counter is long and shallow, with the menu above and the pastries at eye level. Orders are taken at one end and collected at the other.',
      },
    ],
    palette: [
      { name: 'Rye', hex: '#9B7A52' },
      { name: 'Flour', hex: '#E7E3DA' },
      { name: 'Ember', hex: '#B8552B' },
      { name: 'Soot', hex: '#262423' },
    ],
    quote: {
      text: 'The line **moves twice as fast** and people actually stay to eat.',
      name: 'Mateo Ruiz',
      role: 'Head baker, Harbor Rye',
    },
    images: [
      { label: 'Bake floor behind glass', tone: 'ember' },
      { label: 'Communal table', tone: 'oak' },
      { label: 'Pastry counter', tone: 'fog' },
      { label: 'Morning queue', tone: 'granite' },
    ],
  },
  {
    slug: 'blue-hill-barn',
    title: 'Blue Hill Barn',
    category: 'Renovation',
    year: 2019,
    town: 'Blue Hill',
    tone: 'spruce',
    summary: 'A post-and-beam barn turned studio and guest house for a ceramicist.',
    intro:
      'The barn had a sound frame and nothing else. We kept the frame exposed, slipped a warm, insulated box inside it and divided it into a pottery studio downstairs and a guest loft above.',
    facts: [
      { label: 'Scope', value: 'Interior architecture' },
      { label: 'Size', value: '1,600 sq ft' },
      { label: 'Duration', value: '12 months' },
      { label: 'Builder', value: 'Peninsula Timber Frames' },
    ],
    chapters: [
      {
        heading: 'A box in a barn',
        body: 'The new insulated shell sits inside the old frame, so the beams read as furniture rather than structure.',
      },
      {
        heading: 'Clay and light',
        body: 'North-facing clerestories give the studio even daylight for glazing work. The loft gets the sunrise.',
      },
    ],
    palette: [
      { name: 'Hemlock', hex: '#8B6A4B' },
      { name: 'Clay', hex: '#C3A68C' },
      { name: 'Spruce', hex: '#24443A' },
      { name: 'Kiln white', hex: '#E9E8E3' },
    ],
    quote: {
      text: '**I throw better pots in this light.** I am not joking.',
      name: 'Ruth Achterberg',
      role: 'Ceramicist, Blue Hill',
    },
    images: [
      { label: 'Pottery studio under clerestory', tone: 'fog' },
      { label: 'Guest loft in the frame', tone: 'oak' },
      { label: 'Glaze shelves', tone: 'spruce' },
      { label: 'Barn at dusk', tone: 'ember' },
    ],
  },
  {
    slug: 'peaks-island-cottage',
    title: 'Peaks Island Cottage',
    category: 'Residential',
    year: 2015,
    town: 'Peaks Island',
    tone: 'tide',
    summary: 'A shingled summer cottage, furnished in a single ferry delivery.',
    intro:
      'Everything on Peaks arrives by ferry. We planned the whole cottage, sourced every piece in advance and installed it in four days, so the family arrived to a finished house with the beds made.',
    facts: [
      { label: 'Scope', value: 'Furnishing and styling' },
      { label: 'Size', value: '1,300 sq ft' },
      { label: 'Duration', value: '4 months' },
      { label: 'Install', value: '4 days' },
    ],
    chapters: [
      {
        heading: 'One ferry',
        body: 'Every piece was measured, labelled by room and loaded in order, so the install could run room by room from the dock.',
      },
      {
        heading: 'Salt-proof',
        body: 'Outdoor-grade fabrics indoors, unlacquered brass that is meant to tarnish, and nothing precious.',
      },
    ],
    palette: [
      { name: 'Shingle', hex: '#8E8A80' },
      { name: 'Sea glass', hex: '#9DB5AE' },
      { name: 'Sail', hex: '#ECEAE3' },
      { name: 'Brass', hex: '#A88A55' },
    ],
    quote: {
      text: 'We stepped off the ferry and **the kettle was on.**',
      name: 'Gwen Pelletier',
      role: 'Homeowner, Peaks Island',
    },
    images: [
      { label: 'Porch with sea view', tone: 'tide' },
      { label: 'Living room, shingle walls', tone: 'fog' },
      { label: 'Bunk nook', tone: 'oak' },
      { label: 'Outdoor shower', tone: 'granite' },
    ],
  },
];

projects.sort((a, b) => b.year - a.year);

export const categories: Category[] = ['Residential', 'Hospitality', 'Renovation'];

export const featured = ['bayview-saltbox', 'the-alder-inn', 'rangeley-lake-camp', 'ledge-house', 'blue-hill-barn', 'harbor-rye-bakery', 'munjoy-hill-flat', 'peaks-island-cottage']
  .map((s) => projects.find((p) => p.slug === s)!);

export const showcase: Record<string, Showcase> = {
  'peaks-island-cottage': {
    built: '1908',
    style: {
      name: 'Island summer',
      line: 'Bare shingle, painted floors and furniture light enough to carry off a ferry.',
      traits: ['Painted pine floors', 'Linen and ticking', 'Salvaged wicker', 'Nothing precious'],
    },
    history: [
      { year: '1908', text: 'Built as a two-room summer camp for a Portland ferry captain, with a porch facing Whitehead Passage.' },
      { year: '1956', text: 'A kitchen wing and a sleeping porch were added. The porch was later closed in with storm windows.' },
      { year: '2014', text: 'Gwen Pelletier inherited the cottage, full of sixty years of mismatched furniture and very little light.' },
      { year: '2015', text: 'Northlight’s **first commission**. Planned over a winter, delivered on one ferry and **installed in four days**.' },
    ],
    before: {
      label: 'Living room',
      was: 'Brown paneling, seven armchairs and a storm-windowed porch that kept the sea out of sight.',
      now: 'Paneling painted salt white, the porch reopened and one long sofa facing the water.',
    },
    story: [
      'Maren had been back in Maine for six months when Gwen called. The brief fit on a napkin: make it light, make it easy, and **have it ready by the Fourth of July**.',
      'Every piece had to fit through a cottage door after a ferry ride, so the whole house was planned around what two people can carry. That constraint became the studio’s habit: **design for how a thing arrives**, not only how it looks once it is there.',
    ],
  },
  'munjoy-hill-flat': {
    built: '1894',
    style: {
      name: 'City galley',
      line: 'A boat-tight plan where every wall without a view stores something.',
      traits: ['Wall-to-wall joinery', 'Ash and painted fir', 'One long view', 'Pocket doors'],
    },
    history: [
      { year: '1894', text: 'Built as a triple-decker for families working the Grand Trunk rail yards below the hill.' },
      { year: '1972', text: 'Split into a rental flat. The front room was divided into two bedrooms, cutting off the bay window.' },
      { year: '2016', text: 'Bought by a retired harbor pilot who wanted the view back and a place for 400 books.' },
      { year: '2017', text: 'Northlight took the partitions down and built storage into every wall that did not face the bay.' },
    ],
    before: {
      label: 'Front room',
      was: 'Two small bedrooms with the bay window split down the middle by a stud wall.',
      now: 'One room the width of the house, the window whole again and books on three walls.',
    },
    story: [
      'The client measured his library before our first meeting: **31 shelf-feet of paperbacks, 18 of atlases and charts**. Those numbers set the plan.',
      'This was the project where we learned to **draw joinery first and rooms second**. It is still one of the smallest homes we have worked on, and one of the most photographed.',
    ],
  },
  'harbor-rye-bakery': {
    built: '1911',
    style: {
      name: 'Working room',
      line: 'Tough surfaces, open sightlines and the oven as the centerpiece.',
      traits: ['Glazed tile', 'Zinc and steel', 'Communal table', 'Light from the street'],
    },
    history: [
      { year: '1911', text: 'Opened as a ship chandlery on Fore Street, selling rope, lamps and tinned goods to the fishing fleet.' },
      { year: '1988', text: 'Became a print shop. A drop ceiling and fluorescent tubes hid the original pressed tin.' },
      { year: '2017', text: 'Two bakers from Brunswick signed the lease with an oven already on order from Vermont.' },
      { year: '2018', text: 'Northlight’s first hospitality project. Opened in October with a queue down the block.' },
    ],
    before: {
      label: 'Shopfront',
      was: 'A drop ceiling, blacked-out windows and a counter that blocked the door.',
      now: 'Pressed tin uncovered, the bake floor behind glass and the line moving along the wall.',
    },
    story: [
      'We spent two mornings at the bakers’ old space at 5 a.m. with a stopwatch, **timing how long the line took** and where people stood while they waited.',
      'The plan followed what we saw. The oven sits where the street can see it, and the counter runs along the wall so the queue never blocks the door. It taught us to design hospitality rooms around **the busiest ten minutes of the day**.',
    ],
  },
  'blue-hill-barn': {
    built: '1870s',
    style: {
      name: 'Barn modern',
      line: 'The old frame left bare, with a warm, plain box set inside it.',
      traits: ['Exposed post and beam', 'Limewash and clay', 'Concrete floor', 'Studio light'],
    },
    history: [
      { year: '1870s', text: 'Raised as a hay and dairy barn on a saltwater farm above Blue Hill Bay.' },
      { year: '1940s', text: 'The dairy closed. The barn stored boats and hay for the next eighty years.' },
      { year: '2018', text: 'A ceramicist bought the farm for the barn, which had a sound frame and nothing else.' },
      { year: '2019', text: 'Northlight set an insulated studio and guest loft inside the frame without hiding a single beam.' },
    ],
    before: {
      label: 'Threshing floor',
      was: 'Daylight through the boards, a dirt floor and a frame no one had looked at in decades.',
      now: 'A heated studio floor, the frame limewashed and north light from a long roof window.',
    },
    story: [
      'The client throws pots, so the studio had to take clay dust, water and a kiln. The guest loft above had to feel nothing like a workshop.',
      'Our answer was **a box inside a barn**. It meant every beam stayed visible, and it gave us a rule we have used in every renovation since: **leave the old structure honest and make the new parts quiet**.',
    ],
  },
  'ledge-house': {
    built: '2020',
    style: {
      name: 'Warm minimal',
      line: 'Few things, all of them heavy, soft or old enough to hold up next to concrete.',
      traits: ['Board-formed concrete', 'Wool and shearling', 'Oiled walnut', 'Dog-proof everything'],
    },
    history: [
      { year: '1890s', text: 'The ledge was part of a granite quarry that shipped curbing to Boston. The cut faces are still visible.' },
      { year: '2019', text: 'A Portland architect designed the house to sit low on the rock with one glass wall facing the sea.' },
      { year: '2020', text: 'The shell was finished: concrete, glass and no furniture, built-ins or curtains.' },
      { year: '2021', text: 'Northlight specified every surface inside and furnished it room by room for a couple and two dogs.' },
    ],
    before: {
      label: 'Living room',
      was: 'A bare concrete shell with an echo, cold floors and nowhere for anyone to sit.',
      now: 'Wool rugs, a long walnut bench under the glass and a sofa the dogs are allowed on.',
    },
    story: [
      'The house photographed beautifully empty, which was the problem. The owners told us it **felt like visiting a gallery after closing time**.',
      '**We added weight rather than objects**: deep rugs to soften the sound, timber that will darken with use and lamps at sitting height. It is the project that taught us how to warm up modern architecture without fighting it.',
    ],
  },
  'rangeley-lake-camp': {
    built: '1924',
    style: {
      name: 'Sporting camp',
      line: 'Knotty pine, stone and plaid, kept and made warm enough for February.',
      traits: ['Original knotty pine', 'Fieldstone hearth', 'Wool blankets', 'Boot room first'],
    },
    history: [
      { year: '1924', text: 'Built as one of six cabins for a sporting camp that rowed fishermen out on Rangeley Lake.' },
      { year: '1961', text: 'Sold off when the camp closed. It became a family’s summer place, with no insulation and a hand pump.' },
      { year: '2021', text: 'The grandchildren inherited it and wanted to ski from it, which meant surviving minus 20.' },
      { year: '2022', text: 'Northlight insulated, re-planned and furnished it while keeping every board of the pine.' },
    ],
    before: {
      label: 'Great room',
      was: 'Drafty pine walls, a smoking fireplace and furniture from five decades of yard sales.',
      now: 'The same pine, cleaned and oiled, a rebuilt hearth and a sofa long enough to sleep on.',
    },
    story: [
      'Winterising a summer camp usually means losing it behind drywall. **We numbered every pine board**, took the walls down, insulated and put the boards back in the same order.',
      'The family now spends school holidays there. The boot room by the door, with heated floors and **forty pegs**, is the room they mention first.',
    ],
  },
  'the-alder-inn': {
    built: '1852',
    style: {
      name: 'Coastal inn',
      line: 'A friend’s house with very good taste: layered, collected and built for heavy use.',
      traits: ['Floor-by-floor palettes', 'Zinc bar', 'Antique and new mixed', 'Repairable everything'],
    },
    history: [
      { year: '1852', text: 'Built for a sea captain who sailed out of the Kennebunk River, with a carriage house behind.' },
      { year: '1938', text: 'Converted to a guest house after the captain’s family sold it. Eight rooms, shared baths.' },
      { year: '1994', text: 'Refitted with floral carpet, brass beds and a fireplace hidden behind drywall.' },
      { year: '2024', text: 'Northlight redesigned all fourteen rooms, the parlor and a twelve-seat bar in the carriage house.' },
    ],
    before: {
      label: 'Reading parlor',
      was: 'Floral carpet, heavy swags and a television where the fireplace had been.',
      now: 'The fireplace reopened, pine floors back and deep chairs facing the fire.',
    },
    story: [
      'Imogen Barrows bought the inn with a clear idea and a hard deadline: **open for Memorial Day, eleven months away**. We worked floor by floor so the builder never had more than one level torn up.',
      'Each floor takes its colors from what you see out of its windows. Guests started **booking floors, not rooms**, within the first summer.',
    ],
  },
  'bayview-saltbox': {
    built: '1840s',
    style: {
      name: 'New England plain',
      line: 'Low rooms, limewash and oak, opened only where the light asked for it.',
      traits: ['Limewashed chimney', 'White oak run', 'Wool from Sanford', 'Deep window seats'],
    },
    history: [
      { year: '1840s', text: 'Built for a Camden shipwright, its long back roof turned to the north wind off the hills.' },
      { year: '1910', text: 'A lean-to kitchen was added on the dark north side, where it stayed for over a century.' },
      { year: '1970s', text: 'Partitions and a dropped ceiling went in, blocking two south windows that look over the harbor.' },
      { year: '2025', text: 'Northlight restored the chimney mass, moved the kitchen to the light and finished the studio’s latest house.' },
    ],
    before: {
      label: 'Kitchen',
      was: 'A dark lean-to kitchen on the north side, with the harbor behind two walls.',
      now: 'White oak cabinetry the full depth of the house, ending at a window seat over the water.',
    },
    story: [
      'The Whitcombs fell for the house and then spent a winter in it. They loved the low rooms and hated cooking with their backs to the only view.',
      'Ten years of old Maine houses told us what to keep. **The chimney stayed at the center**, the stair wraps around it and **the kitchen faces the boats**. It is the project that sums up how we work now.',
    ],
  },
};

/** The eight best works, oldest first. */
export const timeline = [...projects].sort((a, b) => a.year - b.year);
export const showcaseOf = (slug: string) => showcase[slug];
