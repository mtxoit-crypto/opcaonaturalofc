const filmedProducts = new Set([
  "banana-verde",
  "catuaba",
  "cha-verde",
  "feno-grego",
  "gengibre",
  "ginseng",
  "glucomannan",
  "hibisco",
  "laranja-moro",
  "maca-peruana-negra",
  "marapuama",
  "mucuna-preta",
  "psyllium",
  "tribulus-terrestris",
  "ashwagandha",
  "capim-limao",
  "gaba",
  "glicina",
  "maracuja",
  "mulungu",
]);

export function catalogProductVideo(slug: string) {
  if (!filmedProducts.has(slug)) return null;
  const base = `/videos/produtos/${slug}`;
  return { src: `${base}.mp4?v=20261129`, poster: `${base}.jpg?v=20261129` };
}
