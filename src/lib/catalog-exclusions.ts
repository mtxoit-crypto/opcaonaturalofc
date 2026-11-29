const withdrawnProducts = new Set([
  "magnesio-quelato",
  "oleo-de-alho",
  "picolinato-cromo",
  "vitamina-b12",
  "zinco-quelato",
]);

export function isWithdrawnProduct(slug: string) {
  return withdrawnProducts.has(slug);
}
