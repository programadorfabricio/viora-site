import Image from "next/image";
import { gallery } from "@/config/site";

/**
 * GALERIA DE TRABALHOS — somente fotos reais de serviços da Viora.
 * Não renderiza nada enquanto `gallery` (config/site.ts) estiver vazio.
 *
 * PARA ADICIONAR FOTOS: coloque os arquivos em /public/galeria/ e
 * adicione itens { image, caption, alt } ao array `gallery` em
 * config/site.ts. Com 1 foto, ela aparece em destaque largo; com
 * várias, vira grade. Legenda visível sobre a foto, sem selo de
 * ilustrativa (são trabalhos reais).
 */
export default function Gallery() {
  if (gallery.length === 0) return null;

  const single = gallery.length === 1;

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
      <div className="mb-9 max-w-[52ch]">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet">Galeria</p>
        <h2 className="mt-3 text-[clamp(28px,5vw,42px)]">Trabalhos recentes.</h2>
        <p className="mt-3 text-ink/70">Fotos reais de serviços feitos pela Viora, sem filtro.</p>
      </div>

      <div className={single ? "max-w-3xl" : "grid grid-cols-2 gap-3 md:grid-cols-3"}>
        {gallery.map((item) => (
          <figure
            key={item.image}
            className={`relative overflow-hidden rounded-2xl bg-lilac ${
              single ? "aspect-[4/3] sm:aspect-[16/9]" : "aspect-[4/3]"
            }`}
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes={single ? "(max-width: 768px) 100vw, 768px" : "(max-width: 768px) 50vw, 33vw"}
              className="object-cover"
            />
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold text-white">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
