// Every photo on the site is from Unsplash (free to use under the Unsplash
// License). This list drives both the image URLs and the /credits page.
//
// By default images load straight from Unsplash's CDN, which resizes and
// compresses them for us (the ?w= and auto=format params). To self-host
// instead, put the files in public/images/ and set USE_LOCAL_PHOTOS = true.

export const USE_LOCAL_PHOTOS = false;

export interface PhotoCredit {
  file: string; // name used in the code, e.g. "hero.jpg"
  by: string; // photographer
  user?: string; // Unsplash username -> https://unsplash.com/@user
  page?: string; // or a photo page slug -> https://unsplash.com/photos/page
  id: string; // Unsplash photo id -> https://images.unsplash.com/photo-<id>
}

export const PHOTO_CREDITS: PhotoCredit[] = [
  {file: "hero.jpg", by: "Samia Liamani", user: "mialiamani", id: "1561940329-7382e6704231"},
  {file: "chocolate-chip-cookies.jpg", by: "Shakti Rajpurohit", page: "brown-cookies-on-white-ceramic-plate-qczubsyHofQ", id: "1625876981820-be17a6807189"},
  {file: "snickerdoodles.jpg", by: "Jessica Johnston", user: "jdjohnston", id: "1703187839559-3ae0b51bd4f1"},
  {file: "oatmeal-raisin-cookies.jpg", by: "Delaney Van", user: "delaneyvan", id: "1588345274200-42aa29063b78"},
  {file: "vegan-double-chocolate.jpg", by: "charlesdeluvio", user: "charlesdeluvio", id: "1519682214708-973477a2529a"},
  {file: "red-velvet-cupcakes.jpg", by: "luisana zerpa", user: "luisanazl", id: "1614707267537-b85aaf00c4b7"},
  {file: "vanilla-cupcakes.jpg", by: "Sara Cervera", user: "saracervera", id: "1599785209707-a456fc1337bb"},
  {file: "birthday-cupcakes.jpg", by: "Kier in Sight Archives", user: "kierinsightarchives", id: "1680580735621-4371027734eb"},
  {file: "strawberry-layer-cake.jpg", by: "Heather Barnes", user: "heatherbarnes", id: "1558234469-50fc184d1cc9"},
  {file: "strawberry-layer-cake-2.jpg", by: "Vicky Ng", user: "vickyng", id: "1627308595171-d1b5d67129c4"},
  {file: "strawberry-layer-cake-3.jpg", by: "Takuya Nagaoka", user: "takuya_n", id: "1602663491496-73f07481dbea"},
  {file: "chocolate-fudge-cake.jpg", by: "kaouther djouada", user: "__kaouther_", id: "1602351447937-745cb720612f"},
  {file: "gluten-free-vanilla-cake.jpg", by: "Giorgio Trovato", user: "giorgiotrovato", id: "1654546518361-eef83e447521"},
  {file: "sugar-cookie-kit.jpg", by: "Thomas Bormans", user: "thomasbormans", id: "1734180206659-ad037b2024fe"},
  {file: "piping-bag-tip-set.jpg", by: "American Heritage Chocolate", user: "americanheritagechocolate", id: "1586195833823-bf90376c614d"},
  {file: "rainbow-sprinkle-jar.jpg", by: "James Trenda", user: "trendagraphy", id: "1657641908545-592c2a8e3b79"},
  {file: "cat-cookies.jpg", by: "Jennifer Pallian", page: "close-up-photo-of-baked-cookies-OfdDiqx8Cz8", id: "1499636136210-6f4ee915583e"},
  {file: "cat-cakes.jpg", by: "Deva Williamson", user: "biglaughkitchen", id: "1558301211-0d8c8ddee6ec"},
  {file: "cat-baking.jpg", by: "Monika Grabkowska", user: "moniqa", id: "1540660290370-8aa90e451e8a"},
  {file: "catering-valentines.jpg", by: "Melissa Walker Horn", user: "sugercoatit", id: "1644545405525-8a97c0c73846"},
  {file: "catering-christmas.jpg", by: "Isabela Kronemberger", user: "kronemberger", id: "1639610806386-661d00972b55"},
  {file: "catering-party.jpg", by: "Fotógrafo Samuel Cruz", user: "fotografosamuelcruz", id: "1764380746818-18c01e96df12"},
  {file: "recipe-choc-chip.jpg", by: "Fernanda Martinez", page: "a-table-topped-with-chocolate-chip-cookies-and-a-wooden-spoon-P4EtUOqkKfc", id: "1639678111962-88fffeb071cb"},
  {file: "recipe-red-velvet.jpg", by: "luisana zerpa", user: "luisanazl", id: "1614707269211-474b2510b3ad"},
  {file: "kit-sugar-cookie.jpg", by: "Luna Hu", user: "hyue", id: "1638434451331-1a2e3d630514"},
  {file: "kit-funfetti.jpg", by: "Annie Spratt", user: "anniespratt", id: "1464349095431-e9a21285b5f3"},
  {file: "allergy-demo.jpg", by: "David Holifield", user: "davidholifield", id: "1604413191066-4dd20bedf486"},
  {file: "baking-flatlay.jpg", by: "Lauren Gray", user: "laurenagray", id: "1588467850695-a898367ce465"},
];

const BY_FILE = new Map(PHOTO_CREDITS.map((p) => [p.file, p]));

/**
 * Turn an app image path ("images/hero.jpg" or "/images/hero.jpg") into a
 * real URL. Unknown paths and full URLs are returned unchanged.
 */
export function photoSrc(path: string, width = 1200): string {
  const m = path.match(/^\/?images\/(.+)$/);
  if (!m) return path;
  if (USE_LOCAL_PHOTOS) return "/images/" + m[1];
  const credit = BY_FILE.get(m[1]);
  if (!credit) return "/images/" + m[1];
  return `https://images.unsplash.com/photo-${credit.id}?w=${width}&q=80&auto=format`;
}

/** Link to the photographer (or photo) on Unsplash, for credits. */
export const creditHref = (p: PhotoCredit) =>
  p.user ? `https://unsplash.com/@${p.user}` : `https://unsplash.com/photos/${p.page}`;

/** Every site photo as an app path ("images/hero.jpg"), for the admin photo picker. */
export const ALL_PHOTOS = PHOTO_CREDITS.map((p) => "images/" + p.file);
