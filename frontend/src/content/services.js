// Content for the individual service pages (/services/<slug>/). Shared by the page component,
// the route list in site.js and the JSON-LD, so copy, URLs and schema stay in step.
// Pages with `copy` are approved drafts: all their text, metadata and FAQs come from content/pages/.
import spacePlanning from '../../content/pages/2d-space-planning.md';
import onlineDesign from '../../content/pages/online-interior-design.md';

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
    schemaDescription: 'Scaled 2D floor plans covering furniture layout, clearances, storage, electrical switch points and plumbing positions.',
    copy: spacePlanning,
    cardSections: ['planning-a-compact-2bhk-on-the-floor-plan'],
    // No image until the studio supplies a correctly dimensioned plan.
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
    schemaDescription: 'Consultation, mood boards, 2D layouts and 3D renders delivered over video calls, with an execution-ready package for a local contractor.',
    copy: onlineDesign,
    cardSections: ['measuring-a-flat-you-are-not-standing-in'],
    image: { src: '/images/home_studio_desk.jpg', width: 1200, height: 896, alt: 'Design studio desk with drawings, samples and a laptop', caption: 'Illustrative image' },
  },
];

export const servicePageBySlug = (slug) => SERVICE_PAGES.find((s) => s.slug === slug);
