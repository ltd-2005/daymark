import type { Tone } from './projects';

export const team = [
  {
    name: 'Maren Hale',
    role: 'Founder and principal',
    bio: 'Maren trained in architecture in Boston and moved home to Maine in **2014** to start Northlight. She **leads every project** from first visit to install.',
    tone: 'oak' as Tone,
  },
  {
    name: 'Josiah Thibodeau',
    role: 'Design director',
    bio: 'Josiah spent **ten years designing hotels** in New York. He runs our hospitality work and **draws most of our joinery**.',
    tone: 'spruce' as Tone,
  },
  {
    name: 'Ada Kowalczyk',
    role: 'Senior designer',
    bio: 'Ada manages residential projects day to day and knows **every builder between Kittery and Bar Harbor** by first name.',
    tone: 'fog' as Tone,
  },
  {
    name: 'Nell Sprague',
    role: 'Sourcing and styling',
    bio: 'Nell finds the furniture, art and makers. Her warehouse in Westbrook is **part workshop, part library of chairs**.',
    tone: 'ember' as Tone,
  },
  {
    name: 'Rafe Delisle',
    role: 'Studio manager',
    bio: 'Rafe keeps budgets, orders and schedules on track, and **answers the phone** when you call.',
    tone: 'granite' as Tone,
  },
];

export const services = [
  {
    slug: 'full-interiors',
    title: 'Full interiors',
    short: 'New builds and whole-house projects, from layout to the last lamp.',
    body: 'We work alongside your architect and builder **from early drawings**, planning layouts, lighting and joinery, then **specify every finish and piece of furniture**.',
    includes: ['Space planning and lighting', 'Custom joinery and kitchens', 'Finishes and materials', 'Furniture, art and install'],
    tone: 'oak' as Tone,
  },
  {
    slug: 'renovation',
    title: 'Renovation',
    short: 'Old Maine houses, opened up carefully and made warm for winter.',
    body: 'Capes, saltboxes, farmhouses and camps. We **find what is worth keeping**, plan what changes and manage the drawings your builder needs.',
    includes: ['Existing conditions survey', 'Layout and kitchen redesign', 'Builder drawings and site visits', 'Winterising advice'],
    tone: 'granite' as Tone,
  },
  {
    slug: 'furnishing',
    title: 'Furnishing',
    short: 'For finished houses that need furniture, rugs, lighting and art.',
    body: 'We design a furniture plan, source pieces from makers and dealers, and **install everything in one visit**, down to the books on the shelves.',
    includes: ['Furniture plan and moodboards', 'Sourcing from Maine makers', 'Window treatments and rugs', 'One-visit install'],
    tone: 'fog' as Tone,
  },
  {
    slug: 'hospitality',
    title: 'Hospitality',
    short: 'Inns, restaurants and cafés that guests remember and staff can run.',
    body: 'We design rooms that photograph well and **survive a busy season**: durable, repairable and true to the place.',
    includes: ['Concept and brand alignment', 'FF&E specification', 'Lighting and acoustics', 'Procurement and install'],
    tone: 'spruce' as Tone,
  },
];

/** Process steps are a real sequence, so they are numbered. */
export const process = [
  {
    title: 'Listen',
    body: 'We visit, walk the rooms with you and **ask how you actually live**: who cooks, where the boots go, which chair gets fought over.',
    time: 'Week 1 to 2',
    tone: 'fog' as Tone,
  },
  {
    title: 'Draw',
    body: 'Layouts, lighting and joinery, **drawn and redrawn until they fit**. You see plans, elevations and material boards for every room.',
    time: 'Week 3 to 10',
    tone: 'oak' as Tone,
  },
  {
    title: 'Source',
    body: 'We specify and order everything, working with **Maine makers** wherever we can, and track every piece until it arrives.',
    time: 'Month 3 to 6',
    tone: 'granite' as Tone,
  },
  {
    title: 'Build',
    body: 'We **visit site weekly**, answer the builder’s questions and **catch problems while they are still cheap to fix**.',
    time: 'Through construction',
    tone: 'spruce' as Tone,
  },
  {
    title: 'Install',
    body: 'Furniture, art, linens and lamps go in over a few days. **You come home to a finished house.**',
    time: 'Final week',
    tone: 'ember' as Tone,
  },
];

export const materials = [
  { title: 'Granite', body: 'Cut in Hallowell and on the islands for **two hundred years**. We use it for counters, thresholds and hearths.', tone: 'granite' as Tone },
  { title: 'White oak and ash', body: 'Milled **within a day’s drive** for floors, cabinetry and stair treads.', tone: 'oak' as Tone },
  { title: 'Wool', body: 'Blankets, curtains and upholstery from Maine mills, **warm enough for February**.', tone: 'fog' as Tone },
  { title: 'Clay', body: 'Tiles and tableware **thrown by potters** on the Blue Hill peninsula.', tone: 'ember' as Tone },
  { title: 'Iron and brass', body: 'Hardware forged in Belfast and **left to age with the house**.', tone: 'spruce' as Tone },
];

export const towns = [
  'Camden', 'Kennebunkport', 'Rangeley', 'Cape Elizabeth', 'Portland', 'Blue Hill',
  'Peaks Island', 'Bar Harbor', 'Yarmouth', 'Bath', 'Rockport', 'Freeport',
];

export const testimonials = [
  { text: 'We can see **the boats from the stove** now. The house still feels like **the one we fell for.**', name: 'Claire and Tom Whitcomb', role: 'Homeowners, Camden' },
  { text: 'Our guests **photograph the hallways**. Nobody photographs hallways.', name: 'Imogen Barrows', role: 'Owner, The Alder Inn' },
  { text: 'We used to close it up in October. Now **the kids beg to go up in February.**', name: 'Dana Okafor', role: 'Homeowner, Rangeley' },
];

export const faqs = [
  { q: 'Where do you work?', a: '**Mostly in Maine**, from York County up to Mount Desert Island and inland to the lakes and mountains. We take a few projects in New Hampshire and Massachusetts each year.' },
  { q: 'How do you charge?', a: 'Design is billed as **a fixed fee per phase**, agreed before we start. Furniture and materials are passed on at trade price plus a published procurement fee. **No surprises on the invoice.**' },
  { q: 'What is the smallest project you take on?', a: '**A single room is fine** if it matters to you. For furnishing-only work we usually start at two or three rooms.' },
  { q: 'Do you work with my architect and builder?', a: 'Yes, and **we prefer to join early.** If you do not have a team yet, we can introduce you to builders we trust.' },
  { q: 'How long does a project take?', a: 'A furnishing project takes **three to five months**, mostly lead times. A whole-house renovation usually takes **a year or more**, depending on construction.' },
  { q: 'Can you work on a seasonal house while we are away?', a: '**Often that is the best time.** We handle deliveries, site visits and install, and send you photos every week.' },
];

export interface Post {
  slug: string;
  title: string;
  date: string;
  topic: string;
  minutes: number;
  excerpt: string;
  tone: Tone;
  body: { heading?: string; text: string }[];
}

export const posts: Post[] = [
  {
    slug: 'designing-for-february',
    title: 'Designing for February',
    date: '2026-11-18',
    topic: 'Light',
    minutes: 6,
    excerpt: 'Maine gets **nine hours of daylight** in midwinter. Here is how we plan rooms around that.',
    tone: 'fog',
    body: [
      { text: 'Most rooms are photographed in July. Most of the time in Maine, they are lived in under a low gray sky, with the sun setting before four. We start every project by **asking where the winter light falls.**' },
      { heading: 'Follow the sun, not the street', text: 'In older houses, the formal rooms often face the road and the kitchen faces whatever is left. We often swap them, so **the room you use at breakfast catches the morning light.**' },
      { heading: 'Layer the lamps', text: 'One overhead light makes a room feel like an office at four in the afternoon. We plan **at least three light sources** in every room, at different heights, on dimmers.' },
      { heading: 'Warm the surfaces', text: 'Wool, oak, limewash and linen **hold warmth visually** in a way that white paint and glossy tile do not. Even in a modern house, we bring in one or two soft, warm materials per room.' },
    ],
  },
  {
    slug: 'a-short-guide-to-maine-wool',
    title: 'A short guide to Maine wool',
    date: '2026-10-02',
    topic: 'Materials',
    minutes: 4,
    excerpt: 'Why we specify blankets, curtains and upholstery from mills a few hours from the studio.',
    tone: 'oak',
    body: [
      { text: 'Maine once had dozens of woolen mills. A few still run, and they make **some of the best blankets and upholstery cloth in the country.**' },
      { heading: 'Why wool', text: 'It insulates, it resists stains and fire, and it ages well. A wool curtain on a north window **makes a measurable difference** to how warm a room feels.' },
      { heading: 'How we use it', text: 'Lined curtains, upholstered window seats, throws at the end of every bed and, in hospitality projects, headboards that soften a room’s acoustics.' },
    ],
  },
  {
    slug: 'the-mudroom-is-the-front-door',
    title: 'The mudroom is the front door',
    date: '2026-08-21',
    topic: 'Planning',
    minutes: 5,
    excerpt: 'In most Maine houses nobody uses the front door. Plan the side entry like it matters.',
    tone: 'granite',
    body: [
      { text: 'Walk up to almost any house in Maine and you will be sent round the side. **The mudroom is where guests arrive**, where boots and dogs and groceries come in. It deserves real design.' },
      { heading: 'Size it honestly', text: 'Count the people, then the coats per person in winter. Add **a bench long enough for two people** to pull off boots at once.' },
      { heading: 'Floors that forgive', text: 'Slate, granite or a sealed brick, ideally heated, with a drain if you can manage it. **Salt and slush will find everything else.**' },
    ],
  },
  {
    slug: 'paint-that-survives-march',
    title: 'Paint that survives March',
    date: '2026-06-09',
    topic: 'Color',
    minutes: 4,
    excerpt: 'Whites that turn blue, grays that turn dead. Choosing colors for northern light.',
    tone: 'tide',
    body: [
      { text: 'Northern light is cool and changes fast. A white that looks crisp in the showroom can **turn blue and cold** on a March afternoon in Bath.' },
      { heading: 'Test on site, at four', text: 'We paint large samples on two walls and look at them **at breakfast and again at four in the afternoon**, on a gray day if we can.' },
      { heading: 'Lean warm, but not yellow', text: 'Most of our whites have **a little red or ochre** in them. Grays carry a hint of green so they stay alive under an overcast sky.' },
    ],
  },
];
