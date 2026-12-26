// Content for the individual service pages (/services/<slug>/). Shared by the page component,
// the route list in site.js and the JSON-LD, so copy, URLs and schema stay in step.
// Timelines repeat what the Services page already states; fees are explained, never quoted.

export const FEE_BASIS = [
  { label: 'Stages you choose', text: 'Mood board, 2D layout and 3D visualisation can be booked together or one at a time.' },
  { label: 'Number of rooms', text: 'Each room is planned, specified and, at the 3D stage, rendered on its own.' },
  { label: 'Design complexity', text: 'Detailed panelling, custom furniture and false ceilings take more drawing and rendering time.' },
  { label: 'Site visits', text: 'Whether we visit in person or design fully online.' },
];

export const FEE_NOTE =
  'After the first consultation you get a written, fixed quote for the design before any work starts. Execution (carpentry, civil work and furnishing) is priced separately by the contractor, using our drawings and material specification.';

export const SERVICE_PAGES = [
  {
    slug: 'mood-boards',
    page: 'service-mood-boards',
    path: '/services/mood-boards/',
    name: 'Mood Boards',
    serviceName: 'Mood Boards & Concept Styling',
    title: 'Interior Design Mood Boards for Your Home | 2BHK Interiors',
    description:
      'Agree the look of your home before anything is drawn: palette, materials, textures and furniture direction on one board. Deliverables, process and timeline.',
    schemaDescription: 'Palette, material, texture and furniture direction agreed on a mood board before layout and 3D work begin.',
    eyebrow: 'Stage 01 • Visual direction',
    h1: 'Interior Design Mood Boards',
    image: { src: '/images/service_moodboard.jpg', width: 1200, height: 896, alt: 'Interior mood board with material samples, fabric swatches and colour chips' },
    intro: [
      "A mood board is where your home's look gets agreed before anything is drawn to scale: the colour palette, wood and stone finishes, fabrics, metals and the direction for furniture, collected on one board you review and sign off.",
      'It is a working document rather than a scrapbook. Every material on it is something that can be sourced and specified later, so the approved board becomes the reference for the 2D layout, the 3D renders and the final material specification.',
    ],
    deliverables: [
      'Colour palette and material direction',
      'Curated reference imagery',
      'Texture boards for flooring, upholstery and metals',
      'Style sign-off before layout work begins',
      'At handover: a palette and material board with colour codes, flooring and wall finishes, upholstery references and metal tones',
    ],
    process: [
      { title: 'Brief', text: "We talk through how you use each room, what furniture you're keeping, references you like and your budget range." },
      { title: 'First board', text: 'You get a board with the palette, materials, textures and reference images for the space.' },
      { title: 'Review and revise', text: "You mark what works and what doesn't, and the board is revised until it reads as your home." },
      { title: 'Sign-off', text: 'The approved board becomes the reference for the 2D layout and the 3D renders.' },
    ],
    timeline: { value: '3–5 days', note: 'For a single room or a small space' },
    bestFor: [
      'Settling on a style before you spend time on layouts and renders',
      'A single-room refresh where the existing layout already works, paired with 3D',
      'Households where people want different looks and need one agreed direction',
    ],
    faqs: [
      {
        q: 'Can I book only a mood board?',
        a: 'Yes. Each service can be booked on its own. A mood board alone is the quickest way to settle on a style, and you can add 2D and 3D later.',
      },
      {
        q: 'What should I share for a mood board?',
        a: "Photos or a video of the space, the furniture and pieces you're keeping, any reference images you like and a budget range. Images of things you dislike help too.",
      },
      {
        q: 'Is a mood board the same as a Pinterest board?',
        a: 'No. A Pinterest board collects ideas; a design mood board narrows them to one direction made of materials and finishes that can actually be specified, so it can guide the layout, the 3D renders and the contractor.',
      },
      {
        q: 'What happens after the mood board is approved?',
        a: 'Usually the 2D layout, then 3D visualisation built on both. If you only wanted a direction, you can take the approved board to your own contractor or furniture shops.',
      },
      {
        q: 'How many changes can I make to the mood board?',
        a: "The board is revised until it reads as your home, and only then signed off. It is the cheapest stage to change your mind, because nothing has been drawn to scale yet.",
      },
    ],
  },
  {
    slug: '2d-space-planning',
    page: 'service-2d-space-planning',
    path: '/services/2d-space-planning/',
    name: '2D Space Planning',
    serviceName: '2D Interior Design & Space Planning',
    title: '2D Space Planning and Floor Plan Layouts | 2BHK Interiors',
    description:
      'Scaled 2D floor plans that fix furniture, clearances, storage, switch points and plumbing before carpentry. What is included, the process and timelines.',
    schemaDescription: 'Scaled 2D floor plans covering furniture layout, clearances, storage, electrical switch points and plumbing positions.',
    eyebrow: 'Stage 02 • Spatial foundation',
    h1: '2D Space Planning and Floor Plans',
    image: { src: '/images/service_2d_plan.jpg', width: 1200, height: 896, alt: 'Scaled 2D floor plan with furniture positions drawn in' },
    intro: [
      'A to-scale 2D floor plan maps furniture placement, walkways, storage, electrical and lighting points and plumbing positions before any styling decisions are made. This is the stage that decides whether a home works day to day.',
      'A good layout answers the questions most people only ask after living with the wrong answer: does the sofa fit without blocking the walkway, can the wardrobe door open fully past the bed, where does the charger go beside the bed. Getting these right on paper is far cheaper than discovering them after execution.',
    ],
    deliverables: [
      'Measured floor plans of the existing space',
      'Furniture layout and zoning options',
      'Electrical and switch-point planning',
      'Storage and utility planning',
      'Layout iterations before final sign-off',
      'At handover: dimensioned CAD/PDF floor plans with furniture zoning, electrical switch points and plumbing positions',
    ],
    process: [
      { title: 'Plan and measurements', text: "The builder's floor plan is a good starting point; dimensions are checked against the actual flat before anything is built." },
      { title: 'Layout options', text: 'Furniture, storage and circulation are drawn to scale, with options where a room could work more than one way.' },
      { title: 'Services', text: 'Switch, socket, lighting and plumbing points are marked where the furniture and appliances will actually be.' },
      { title: 'Iterate and sign off', text: 'You review the layouts, changes are drawn in, and the signed-off plan becomes the base for 3D.' },
    ],
    clearances: {
      heading: 'Clearances a layout checks',
      text: 'For kitchens, the planning guidelines of the US-based National Kitchen & Bath Association (NKBA) recommend a work aisle of at least 1,067 mm (42 in) for one cook, 1,219 mm (48 in) for more than one, and a walkway of at least 914 mm (36 in). Where an apartment kitchen cannot meet those figures everywhere, the scaled plan shows where the compromise falls before cabinets are ordered.',
    },
    timeline: { value: '1–2 weeks', note: 'Depending on scope and the number of iterations' },
    bestFor: [
      'New flats where nothing has been built yet',
      'Renovations that move furniture, storage or the kitchen',
      'Anyone handing drawings to a contractor to price and build from',
    ],
    faqs: [
      {
        q: 'Do I need a 2D plan before 3D visualisation?',
        a: 'Usually, yes. The 2D plan fixes where furniture, storage and electrical points go, and the 3D renders are built on it. For a single-room refresh where the existing layout already works, we can go straight from mood board to 3D.',
      },
      {
        q: "Can you work from the builder's floor plan?",
        a: "Yes, as a starting point. A builder's plan may not match the built flat exactly, so dimensions are checked on site before carpentry or civil work begins.",
      },
      {
        q: 'Can my contractor build from your drawings?',
        a: 'Yes. You get dimensioned CAD/PDF plans with furniture zoning, switch points and plumbing positions, so any contractor can price and build from them.',
      },
      {
        q: 'Do you follow Vastu?',
        a: 'Yes, on request. We can plan the kitchen, pooja space, bed positions and entrance to Vastu guidelines while keeping the layout practical.',
      },
      {
        q: 'Who measures my home?',
        a: "The builder's floor plan is the starting point, and dimensions are checked against the actual flat before anything is built. If your home is outside Bangalore, someone local, such as a family member or your contractor, takes the site measurements.",
      },
      {
        q: 'Should I choose modular or carpenter-built furniture?',
        a: 'Either can be built from our drawings. Modular units are made in a factory in set sizes and installed on site, which is usually quicker and gives a consistent finish. Carpenter-built furniture is made to measure on site, so it can follow odd corners and non-standard sizes. Many homes mix the two, for example a modular kitchen with carpenter-built wardrobes.',
      },
    ],
  },
  {
    slug: '3d-visualisation',
    page: 'service-3d-visualisation',
    path: '/services/3d-visualisation/',
    name: '3D Visualisation',
    serviceName: '3D Interior Design & Visualisation',
    title: '3D Interior Design and Visualisation | 2BHK Interiors',
    description:
      'See each room in photorealistic 3D, with your materials and day and evening lighting, before any carpentry begins. Deliverables, revisions and timelines.',
    schemaDescription: 'Photorealistic 3D renders of each room with the specified materials, furniture and day and evening lighting studies.',
    eyebrow: 'Stage 03 • Visualisation',
    h1: '3D Interior Design and Visualisation',
    image: { src: '/images/service_3d_render.jpg', width: 1376, height: 768, alt: '3D render of a master bedroom with warm lighting' },
    intro: [
      'Once the layout is locked, each room is built in 3D: photorealistic renders that show the materials, finishes, lighting and furniture from the mood board and floor plan together. You see your home before committing to execution.',
      "3D removes the biggest source of anxiety in a renovation, not knowing what you'll get. Instead of imagining a material from a swatch, you see it in your own room, in daylight and in the evening.",
    ],
    deliverables: [
      'High-resolution 3D renders for each room',
      'Walkthrough visualisation for full homes',
      'Materials and furniture matched to the specification',
      'Day and evening lighting studies',
      'Revision rounds based on your feedback',
      'At handover: the render set and a material specification sheet with finish codes, wood species, paint shades and hardware models',
    ],
    process: [
      { title: 'Model', text: 'The room is built in 3D from the signed-off 2D plan.' },
      { title: 'Materials and light', text: 'Finishes from the mood board are applied and lit for day and evening.' },
      { title: 'Review', text: 'You review the renders and ask for changes; a revision round is included.' },
      { title: 'Sign-off', text: 'You approve the renders before any carpentry or civil work begins.' },
    ],
    timeline: { value: 'About 1 week per room', note: 'Including a revision round' },
    bestFor: [
      'Anyone who finds it hard to picture a room from drawings and swatches',
      'Checking expensive finishes, such as stone or veneer, before ordering',
      'Agreeing the final look with family members who live elsewhere',
    ],
    faqs: [
      {
        q: 'How long does 3D interior design take?',
        a: 'About a week per room for photorealistic renders, including a revision round. For a full home, the whole process from mood board to handover usually takes 4–8 weeks.',
      },
      {
        q: 'Will the finished room look exactly like the render?',
        a: 'The renders use the materials and dimensions in the specification, so the closer execution follows the specification, the closer the result. Renders are lit and framed for clarity, so a phone photo of the finished room will look a little different.',
      },
      {
        q: 'Can I change things after seeing the 3D?',
        a: 'Yes. That is what the 3D stage is for. Changes are made in the revision round, which is far cheaper than changing a finished wardrobe or ceiling.',
      },
      {
        q: 'Are the images in your portfolio photographs?',
        a: 'No. They are 3D renders, the same kind of visualisation you would review for your own home at this stage.',
      },
      {
        q: 'Do I get a 3D walkthrough?',
        a: 'For whole-home projects, yes: walkthrough visualisation is included, and the walkthrough render files are part of the handover. Every project gets high-resolution renders of each room with day and evening lighting studies.',
      },
    ],
  },
  {
    slug: 'online-interior-design',
    page: 'service-online-interior-design',
    path: '/services/online-interior-design/',
    name: 'Online Interior Design',
    serviceName: 'Online Interior Design',
    title: 'Online Interior Design for Homes Across India | 2BHK Interiors',
    description:
      'Design your home with our Bangalore studio from any city: consultation, mood board, 2D layout and 3D renders over video calls, then a package for your local contractor.',
    schemaDescription: 'Consultation, mood boards, 2D layouts and 3D renders delivered over video calls, with an execution-ready package for a local contractor.',
    eyebrow: 'From anywhere in India',
    h1: 'Online Interior Design, Anywhere in India',
    image: { src: '/images/home_studio_desk.jpg', width: 1200, height: 896, alt: 'Design studio desk with drawings, samples and a laptop' },
    intro: [
      '2BHK Interiors is based in Bangalore and designs homes across India. The consultation, mood board, 2D layout and 3D reviews all run over video calls, so you can complete the design of your home from any city, or from abroad.',
      'Only two things need someone on the ground: measuring the space and building it. You finish with an execution-ready package that a local contractor can price and build from.',
    ],
    deliverables: [
      'Online consultation over a video call',
      'Mood board, shared and reviewed on screen',
      'Scaled 2D layout with switch and plumbing points',
      'Photorealistic 3D renders of each room',
      'Execution-ready package: dimensioned drawings, renders and a material specification sheet',
    ],
    process: [
      { title: 'Online consultation', text: "Share your floor plan, photos or a video of the space, the furniture you're keeping, a budget range and your move-in date." },
      { title: 'Mood board', text: 'The look is agreed on a board reviewed together on a call.' },
      { title: '2D layout', text: 'Furniture, storage and services are planned to scale; dimensions are confirmed on site.' },
      { title: '3D renders', text: 'Each room is rendered and reviewed on a call, with a revision round.' },
      { title: 'Handover', text: 'Your local contractor receives drawings, renders and the material specification to price and build from.' },
    ],
    timeline: { value: '4–8 weeks', note: 'For the full design process, mood board through handover' },
    bestFor: [
      'Homes outside Bangalore',
      'Owners living in another city or abroad while their flat is handed over',
      'Families who want to review the design together from different places',
    ],
    faqs: [
      {
        q: 'Which cities do you design homes in?',
        a: 'We design homes across India. The design stages run online, so the city matters only for measurement and execution, which are arranged locally.',
      },
      {
        q: 'Can I work with you if I live abroad?',
        a: 'Yes. All design stages run over video calls. You need someone local, such as a family member or your contractor, for site measurement and execution.',
      },
      {
        q: 'Who builds the design?',
        a: 'A contractor in your city. The handover package (dimensioned drawings, 3D renders and a material specification) is made so any contractor can price and build from it.',
      },
      {
        q: 'Can we meet in person?',
        a: 'In Bangalore, yes: consultations can be in person or over a call. Elsewhere, the design runs online.',
      },
      {
        q: 'Is online interior design as good as having a designer visit?',
        a: 'For the design itself, the stages are the same: decisions are made on the mood board, the scaled 2D plan and the 3D renders, and you review those on a video call just as you would across a table. What online design cannot do is measure or build, so you need someone local for site measurement and a contractor to execute.',
      },
      {
        q: "Who takes the measurements if you can't visit?",
        a: "Someone local, such as a family member or your contractor. The builder's floor plan is enough to start the design, and dimensions are confirmed on site before carpentry or civil work begins.",
      },
    ],
  },
];

export const servicePageBySlug = (slug) => SERVICE_PAGES.find((s) => s.slug === slug);
