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
  "magnesio-inositol",
  "magnesio-quelato",
  "marapuama",
  "mucuna-preta",
  "oleo-de-alho",
  "picolinato-cromo",
  "psyllium",
  "tribulus-terrestris",
  "vitamina-b12",
  "zinco-quelato",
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
  return { src: `${base}.mp4`, poster: `${base}.jpg` };
}
