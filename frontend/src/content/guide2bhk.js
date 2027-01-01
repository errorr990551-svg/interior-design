// The 2BHK planning guide (/2bhk-interior-design/). General planning advice plus a small number of
// sourced facts (named in the text). Images are the studio's own 3D renders and are captioned as such;
// none is claimed to be from a 2BHK project.

export const GUIDE_2BHK = {
  page: 'guide-2bhk',
  path: '/2bhk-interior-design/',
  name: '2BHK Interior Design Guide',
  title: '2BHK Interior Design: Room-by-Room Guide | 2BHK Interiors',
  description:
    'How to plan a 2BHK flat before carpentry starts: carpet area, what each room must do, storage, switch points, kitchen clearances and the order of decisions.',
  published: '2026-12-03',
  modified: '2026-12-04',
  h1: '2BHK Interior Design: A Planning Guide',
  lede:
    'A 2BHK has to fit a lot into two bedrooms, a living room and a kitchen: guests, work, storage, laundry and daily routines. Most problems in a finished flat trace back to a decision made too late. This guide sets out the decisions worth making first, in the order we work through them.',
  sections: [
    {
      id: 'carpet-area',
      heading: 'Start from the carpet area, not the brochure number',
      paras: [
        'Under the Real Estate (Regulation and Development) Act, 2016, carpet area is the net usable floor area of an apartment. It leaves out the external walls, service shafts, exclusive balconies or verandahs and exclusive open terraces, but includes the area under internal partition walls. Built-up and super built-up figures add walls, balconies and a share of common areas, so they are larger than the space you will actually furnish.',
        'Plan from the carpet area and, better still, from measurements of the flat itself. It is the number that decides how much storage, seating and circulation really fit.',
      ],
    },
    {
      id: 'rooms',
      heading: 'Decide what each room has to do',
      paras: [
        'Before choosing a single finish, write down every job the flat has to do and give each one a place. In a 2BHK, rooms usually share jobs, and the layout has to make room for both.',
      ],
      list: [
        { term: 'Living and dining', text: 'Seating, the TV wall, a dining table and often a shoe and storage unit by the door. Decide early whether the dining table is fixed or folds away.' },
        { term: 'Kitchen', text: 'Cooking, storage and appliances, each needing a socket. Many kitchens also hold the water purifier, a microwave and a fridge that must open without blocking the aisle.' },
        { term: 'Master bedroom', text: 'Bed, wardrobe and often a dresser. The wardrobe shutter type depends on how much floor is left in front of it.' },
        { term: 'Second bedroom', text: "The room that changes most: children's room, guest room, home office, or all three. Decide which job comes first, then plan the others to fit around it." },
        { term: 'Balcony and utility', text: 'Washing machine, drying space and sometimes plants or a small seat. Check where water and drainage points are before planning anything here.' },
      ],
    },
    {
      id: 'second-bedroom',
      heading: 'Plan the second bedroom for more than one job',
      paras: [
        'If the second bedroom has to be a study most days and a guest room some nights, a wall-mounted desk with storage above, a sofa-cum-bed or a bed with storage below lets one room do both without feeling like a store room. Fix the desk position on the layout first so switch, data and lighting points end up where the work happens.',
      ],
      image: { src: '/images/portfolio/bedroom-black-fluted-headboard-desk.jpg', width: 1152, height: 648, alt: 'Bedroom with a black fluted headboard wall and a wall-mounted study desk', caption: 'A bedroom with a wall-mounted work-from-home desk. A 2BHK Interiors design (3D visualisation).' },
    },
    {
      id: 'storage',
      heading: 'Store on the walls, not the floor',
      paras: [
        'Floor area is fixed; wall height is not. Lofts above wardrobes, doors and the kitchen take suitcases and seasonal things, which keeps the storage you reach every day free for daily use. A bed with drawer or hydraulic storage can free up the equivalent of a cupboard.',
        'Choose wardrobe shutters by the space in front of them. A hinged door needs clear floor to swing open; where a bed or desk sits close, sliding shutters keep the walkway usable. A scaled layout shows which one a room needs.',
      ],
      image: { src: '/images/portfolio/two-tone-sage-oak-wardrobe.jpg', width: 1028, height: 612, alt: 'Full-height two-tone wardrobe with sage upper shutters and oak lower shutters', caption: 'A full-height wardrobe in sage and oak. A 2BHK Interiors design (3D visualisation).' },
    },
    {
      id: 'switch-points',
      heading: 'Fix switch and socket points before carpentry',
      paras: [
        'Bedside charging, the TV wall, a work desk and every kitchen appliance need a point in the right place, as does any inverter or UPS wiring. Moving a point after panelling and cabinets are built means breaking finished work, so mark every one on the 2D plan and have the electrician work from it.',
      ],
    },
    {
      id: 'kitchen',
      heading: 'Check kitchen clearances to scale',
      paras: [
        'The planning guidelines of the US-based National Kitchen & Bath Association (NKBA) recommend a work aisle of at least 1,067 mm (42 in) for one cook and 1,219 mm (48 in) for more than one, and a walkway of at least 914 mm (36 in). They are a useful yardstick rather than an Indian standard. Where a compact kitchen cannot meet them everywhere, draw it to scale and decide where the compromise falls before cabinets are ordered, not after.',
      ],
    },
    {
      id: 'living',
      heading: 'Keep the living room visible and flexible',
      paras: [
        'Wall-hung TV units, floating shelves and furniture on slim legs let you see more floor, which makes a compact living room read larger and makes cleaning quicker. Leave a clear route from the front door to the kitchen and bedrooms that furniture does not cut across.',
      ],
      image: { src: '/images/portfolio/living-room-curved-white-sofa.jpg', width: 1344, height: 756, alt: 'Living room with a curved white sofa, oval coffee tables and a herringbone wall panel', caption: 'A living room with a curved sofa and a herringbone wall panel. A 2BHK Interiors design (3D visualisation).' },
    },
    {
      id: 'laundry',
      heading: 'Give laundry and drying a real place',
      paras: [
        'Most flats need somewhere to dry clothes indoors during the monsoon. A ceiling-mounted airer in the balcony or utility, and a planned spot for the washing machine with water and drainage, stop laundry spilling into the living room. Where cabinets meet water, specify water-resistant board.',
      ],
    },
    {
      id: 'order',
      heading: 'Make decisions in the right order',
      paras: [
        'Agree the look first, then the layout, then see it in 3D, and only then build. Each stage is cheaper to change than the one after it.',
      ],
      steps: [
        { title: 'Mood board', text: 'Palette, materials and furniture direction agreed on one board.', page: 'service-mood-boards' },
        { title: '2D layout', text: 'Furniture, storage, clearances and switch points drawn to scale.', page: 'service-2d-space-planning' },
        { title: '3D visualisation', text: 'Each room rendered with your materials, in day and evening light.', page: 'service-3d-visualisation' },
        { title: 'Execution', text: 'A contractor prices and builds from the drawings, renders and material specification.', page: null },
      ],
    },
    {
      id: 'before-you-start',
      heading: 'What to have ready before a design consultation',
      paras: [],
      bullets: [
        "Your floor plan (the builder's plan is fine to start)",
        'Photos or a video of the flat',
        "The furniture and appliances you're keeping",
        'A budget range',
        'Your move-in date',
      ],
    },
  ],
  faqs: [
    {
      q: 'How long does it take to design a 2BHK?',
      a: 'Design for a typical 2BHK takes 4–8 weeks, from consultation to signed-off 3D renders. Execution time depends on the contractor and scope.',
    },
    {
      q: 'How much does 2BHK interior design cost?',
      a: 'Our design fee is ₹50–70 per sq ft of carpet area, depending on the stages you choose, the number of rooms, design complexity and site visits. For example, a 2BHK with 650 sq ft of carpet area works out to roughly ₹32,500–45,500 for design. You get a written, fixed quote after the first consultation. Execution (carpentry, civil work and furnishing) is priced separately by the contractor.',
    },
    {
      q: "Can you design my 2BHK if I'm not in Bangalore?",
      a: 'Yes. The consultation, mood board, 2D layout and 3D reviews all run over video calls, so we design homes across India. Only site measurement and execution are arranged locally.',
    },
    {
      q: 'How do you fit everything into a small 2BHK kitchen?',
      a: 'Draw it to scale first. List every appliance and give each a socket, use lofts above the wall cabinets for things used rarely, and check the aisle against a yardstick such as the NKBA guideline of 1,067 mm for one cook. Where the kitchen cannot meet it everywhere, decide on the plan where the compromise falls, before cabinets are ordered.',
    },
    {
      q: 'Should the second bedroom be a guest room or a study?',
      a: 'Decide which use happens most days and plan for that first. A wall-mounted desk and a bed or sofa-cum-bed with storage can let one room work as both.',
    },
  ],
};
