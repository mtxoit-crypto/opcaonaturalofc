import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Loader2, MessageCircle, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { useAddToCart } from "@/hooks/useAddToCart";
import { formatPrice, productPhoto, productsQuery } from "@/lib/products";
import { whatsappLink } from "@/lib/site";
import { Button } from "@/components/ui/button";

export function FeaturedProducts() {
  const {
    data: products,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({ ...productsQuery, retry: 1 });
  const { addToCart, isLoading: cartLoading } = useAddToCart();
  const list = (products ?? []).filter((product) => product.is_active).slice(0, 4);

  async function buy(slug: string, name: string) {
    if (await addToCart(slug, name)) toast.success(`${name} adicionado ao carrinho`);
  }

  return (
    <section id="produtos" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <h2 className="text-display text-3xl sm:text-4xl">Produtos em destaque</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Compare as embalagens, as quantidades e os preços.
          </p>
        </div>
        <Link
          to="/produtos"
          className="inline-flex min-h-11 items-center text-sm font-medium text-primary underline underline-offset-4"
        >
          Ver catálogo completo
        </Link>
      </div>

      {isLoading ? (
        <div
          className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4"
          aria-busy="true"
          role="status"
        >
          <span className="sr-only">Carregando produtos…</span>
          {[0, 1, 2, 3].map((index) => (
            <div key={index} className="surface-card flex flex-col p-4">
              <div className="h-40 animate-pulse rounded-xl bg-muted" />
              <div className="mt-4 h-4 w-3/4 animate-pulse rounded bg-muted" />
              <div className="mt-2 h-4 w-1/3 animate-pulse rounded bg-muted" />
              <div className="mt-4 h-11 animate-pulse rounded-md bg-muted" />
            </div>
          ))}
        </div>
      ) : isError || list.length === 0 ? (
        <div className="mt-6 surface-card p-6">
          <p role="status" className="text-muted-foreground">
            {isError
              ? "Não conseguimos carregar os produtos agora."
              : "Ainda não há produtos em destaque."}
          </p>
          {isError && (
            <Button
              variant="outline"
              className="mr-2 mt-4 min-h-11"
              disabled={isFetching}
              onClick={() => void refetch()}
            >
              {isFetching ? "Carregando…" : "Tentar novamente"}
            </Button>
          )}
          <Button asChild className="mt-4 min-h-11">
            <a href={whatsappLink()} target="_blank" rel="noreferrer">
              <MessageCircle className="size-4" />
              Fale com a loja
            </a>
          </Button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {list.map((product) => {
            const available = (product.stock_quantity ?? 0) > 0 && product.price !== null;
            return (
              <article
                key={product.id}
                className="lift-card surface-card group flex min-w-0 flex-col overflow-hidden p-3 sm:p-4"
              >
                <Link to="/produtos/$slug" params={{ slug: product.slug }} className="block flex-1">
                  <img
                    src={productPhoto(product)}
                    alt={`Embalagem de ${product.name}`}
                    loading="lazy"
                    decoding="async"
                    width={400}
                    height={400}
                    className="aspect-square w-full rounded-[1.25rem] bg-[radial-gradient(ellipse_at_50%_42%,color-mix(in_oklch,var(--color-leaf)_20%,white)_0%,var(--color-sand)_68%)] object-contain p-3 transition-transform duration-500 group-hover:scale-[1.035] sm:p-5"
                  />
                  <h3 className="mt-4 text-base leading-snug sm:text-lg">{product.name}</h3>
                  {product.capsule_count > 0 && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {product.capsule_count} cápsulas
                    </p>
                  )}
                  {product.subtitle ? (
                    <p className="mt-1 line-clamp-2 min-h-10 text-sm leading-relaxed text-muted-foreground">
                      {product.subtitle}
                    </p>
                  ) : null}
                </Link>
                <div className="mb-3 mt-3 space-y-1 border-t pt-3">
                  <p className="text-sm text-muted-foreground">
                    {available ? "Em estoque" : "Indisponível"}
                  </p>
                  <p className="text-lg font-semibold tabular-nums">
                    {product.price !== null ? formatPrice(product.price) : "Preço indisponível"}
                  </p>
                </div>
                <Button
                  className="mt-auto min-h-11 w-full gap-1 px-1.5 sm:gap-2 sm:px-3"
                  disabled={!available || cartLoading}
                  onClick={() => buy(product.slug, product.name)}
                >
                  {cartLoading ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <ShoppingBag className="hidden size-4 sm:block" aria-hidden />
                  )}
                  Comprar
                </Button>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
