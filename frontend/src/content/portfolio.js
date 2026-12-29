// Images of the rooms described in content/pages/portfolio.md, from the studio's portfolio deck
// (public/pptt.pdf). Every one is a 3D render, and its alt text and caption say so.
const lowerFirst = (s) => (/^[A-Z]{2}/.test(s) ? s : s[0].toLowerCase() + s.slice(1)); // keeps "TV wall"
const img = (file, width, height, description) => {
  const caption = `3D render: ${lowerFirst(description)}`;
  return { src: `/images/portfolio/${file}`, width, height, alt: caption, caption };
};

export const PORTFOLIO_ROOMS = [
  {
    id: 'sage-bedroom',
    title: 'Sage and oak bedroom',
    images: [
      img('p01-1.jpg', 960, 540, 'Bedroom with low oak platform bed, sage green wall and arched mirror niche'),
      img('p01-2.jpg', 859, 616, 'Side view of the sage bedroom showing the curved bedside shelf and pendant light'),
      img('p02-1.jpg', 815, 673, 'Sage bedroom with full-height two-tone wardrobe along one wall'),
      img('p02-2.jpg', 1028, 612, 'Two-tone wardrobe with sage upper shutters, oak lower shutters and long vertical handles'),
    ],
  },
  {
    id: 'walnut-cove-bedroom',
    title: 'Walnut cove bedroom',
    images: [
      img('p03-1.jpg', 853, 651, 'Master bedroom with cane headboard bed, bench and dark wood ceiling cove'),
      img('p03-2.jpg', 881, 639, 'Bed wall with marble-look panels and dark wood vertical trims'),
      img('p04-2.jpg', 1030, 689, 'Opposite wall with dark wood door and compact dressing table with round mirror'),
    ],
  },
  {
    id: 'study-window-seat',
    title: 'Study room with window seat',
    images: [
      img('p05-1.jpg', 1002, 635, 'Study room with printed wardrobe shutters and a cushioned window seat'),
      img('p05-2.jpg', 914, 648, 'Twin study desk with two chairs and wall panel behind'),
      img('p06-1.jpg', 1008, 648, 'Window seat with blue cushion and storage below, next to the printed wardrobe'),
      img('p06-2.jpg', 701, 648, 'View along the study room from the desk towards the window seat'),
    ],
  },
  {
    id: 'beam-ceiling-living',
    title: 'Living room with timber beam ceiling',
    images: [
      img('p07-1.jpg', 1094, 630, 'Living room with low L-shaped sofa under a dark coffered beam ceiling'),
      img('p07-2.jpg', 932, 540, 'TV wall with arched niche, low TV unit and window seat with sheer curtains'),
      img('p08-1.jpg', 915, 540, 'View down the length of the living room showing the beam ceiling and window seat'),
    ],
  },
  {
    id: 'grey-panel-suite',
    title: 'Bedroom suite with lounge corner',
    images: [
      img('p09-1.jpg', 1152, 648, 'Bedroom with grey moulded wall panels, light wood bed and lounge chair'),
      img('p09-2.jpg', 960, 540, 'Lounge end of the bedroom with armchairs, rug and wall-mounted TV'),
      img('p10-1.jpg', 1152, 648, 'Bed with grey panelled wall and stone-look tall panel beside the TV unit'),
      img('p10-2.jpg', 1152, 648, 'Bedroom view towards the slatted wood strip and TV unit'),
    ],
  },
  {
    id: 'dining-room',
    title: 'Dining room with mirror wall',
    images: [
      img('p11-1.jpg', 960, 540, 'Dining room with long table, arched mirror panels and sideboard'),
      img('p11-2.jpg', 1152, 648, 'Dining room with long tufted bench, wall lights and patterned floor'),
      img('p12-1.jpg', 960, 540, 'Close view of the dining table set in front of the arch-cut mirror wall'),
      img('p12-2.jpg', 1152, 648, 'Dining room with gallery wall of black and white frames'),
    ],
  },
  {
    id: 'bedroom-with-study',
    title: 'Bedroom with work-from-home desk',
    images: [
      img('p13-1.jpg', 1152, 648, 'Bedroom with black fluted headboard wall and a wall-mounted study desk'),
      img('p13-2.jpg', 1152, 648, 'Wall-mounted desk with floating shelves and the TV wall of the bedroom'),
      img('p14-1.jpg', 1152, 648, 'Bed and TV unit with dark slatted panel and wood door'),
    ],
  },
  {
    id: 'herringbone-living',
    title: 'Living room with herringbone feature',
    images: [
      img('p15-1.jpg', 1152, 648, 'Living room with herringbone wood panel, grey wall and white sectional sofa'),
      img('p15-2.jpg', 1344, 756, 'Seating area with curved white sofa, oval coffee tables and round mirror wall decor'),
      img('p16-1.jpg', 1152, 648, 'View across the living room towards the herringbone feature and TV'),
      img('p16-2.jpg', 960, 540, 'Living room with black door, accent chair and padded wall panel'),
      img('p17-2.jpg', 1152, 648, 'Corner sofa under a framed map with vertical blinds on the windows'),
    ],
  },
];
