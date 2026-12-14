/**
 * Photography — free images from Unsplash (https://unsplash.com/license),
 * served by the Unsplash CDN. `by` = photographer's Unsplash username
 * (credited in the README). Replace the ids to use your own photos.
 */
export type Photo = { id: string; alt: string; by: string };
const p = (id: string, alt: string, by: string): Photo => ({ id, alt, by });

/** Sized, auto-format (WebP/AVIF) CDN URL. */
export const photoUrl = (img: Photo, w: number, h?: number) =>
  `https://images.unsplash.com/photo-${img.id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=75`;

export const sitePhotos = {
  hero: p("1758273705627-937374bfa978", "Cleaner happily vacuuming a bright, modern living room", "silverkblack"),
  cta: p("1758272421751-963195322eaa", "Cleaner in yellow gloves wiping a wooden surface", "silverkblack"),
  about: [
    p("1758272422155-d898efd14f81", "Cleaner mopping a wooden floor", "silverkblack"),
    p("1563453392212-326f5e854473", "Hand holding a yellow spray bottle", "jeshoots"),
    p("1758523670739-0d26a3ee976d", "Cleaner vacuuming a bright living room", "silverkblack"),
    p("1627905646269-7f034dcc5738", "Gloved hands cleaning a desk", "towfiqu999999"),
  ],
};

/** Service photos, keyed by service slug. */
export const servicePhotos: Record<string, Photo> = {
  "residential-cleaning": p("1758273238415-01ec03d9ef27", "Cleaner mopping a bright, modern living room floor", "silverkblack"),
  "deep-cleaning": p("1585421514284-efb74c2b69ba", "Gloved hand wiping a white surface", "uniqueton"),
  "office-cleaning": p("1577412647305-991150c7d163", "Open-plan office with rows of white desks", "adolfofelix"),
  "move-in-move-out": p("1663625318264-695d2d04f11a", "Room with moving boxes beside a window", "allysphotos"),
  "post-renovation": p("1618832515490-e181c4794a45", "Kitchen under renovation with covered cabinets", "immorenovation"),
  "carpet-upholstery": p("1560448204-e02f11c3d0e2", "Beige sofa and armchair in a bright room", "fromitaly"),
};

/** Project photos in the same order as `projects` in data.ts. */
export const projectPhotos: Photo[] = [
  p("1649083048337-4aeb6dda80bb", "Open loft living room and kitchen", "baileyal3xander"),
  p("1604328698692-f76ea9498e76", "Modern office lounge with plants", "copernicowork"),
  p("1584622781564-1d987f7333c1", "Grey sofa on a freshly finished parquet floor", "lotusdnp"),
  p("1573376671746-70277de7eb0e", "Empty, freshly cleaned room with white walls", "kelli_mcclintock"),
  p("1704455306251-b4634215d98f", "Clean dental treatment room", "karibjorn"),
  p("1623353283172-2518d7e6f5ab", "Grey upholstered armchair beside a white wall", "syahrinseth"),
];

/** Blog covers, keyed by post slug. */
export const postPhotos: Record<string, Photo> = {
  "10-minute-daily-reset": p("1554995207-c18c203602cb", "Tidy, sunlit living room", "karaeads"),
  "green-cleaning-swaps": p("1759846866217-e627e4478f82", "Assorted eco cleaning supplies on a counter", "olsemaj"),
  "prepare-for-your-first-clean": p("1642505172378-a6f5e5b15580", "Woman cleaning a kitchen sink with a cloth", "everdrop"),
};

/** Leadership portraits, keyed by name. */
export const teamPhotos: Record<string, Photo> = {
  "Elena Ruiz": p("1760543998147-117ae5649c5c", "Portrait of Elena Ruiz", "arthurobraga"),
  "Daniel Osei": p("1600878459138-e1123b37cb30", "Portrait of Daniel Osei", "itayverchik"),
  "Mei Tanaka": p("1586522434115-38d718beeca5", "Portrait of Mei Tanaka", "gill4444"),
  "Sam Patel": p("1506794778202-cad84cf45f1d", "Portrait of Sam Patel", "albertdera"),
};
