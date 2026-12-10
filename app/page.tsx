import Carousel from "@/components/Carousel";
import Reviews from "@/components/Reviews";
import Shop from "@/components/Shop";
import { formatPrice } from "@/lib/sizes";
import { product } from "@/lib/product";

const SLIDES = [
  { alt: "Nike Pegasus 43, side view" },
  { alt: "Nike Pegasus 43, top view" },
  { alt: "Nike Pegasus 43, sole" },
  { alt: "Nike Pegasus 43, heel" },
  { alt: "Nike Pegasus 43, on foot" },
];

const SPECS = ["Cushioning", "Upper", "Outsole", "Weight and drop"];

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-[430px] bg-white">
      {/* 1. Photo carousel (375px at 375 wide; the first photo is the hero) and name block (152px) */}
      <Carousel slides={SLIDES} />
      <section className="h-[160px] p-4" aria-label="Product">
        <h1 className="h-8 truncate text-2xl font-bold">{product.name}</h1>
        <p className="h-6 truncate">{product.colorway}</p>
        <p className="h-8 text-2xl font-bold" data-testid="price">{formatPrice(product.price)}</p>
        <a className="mt-2 flex h-8 items-center" href="#reviews">
          <span aria-hidden="true">☆☆☆☆☆</span>&nbsp;No reviews yet
        </a>
      </section>

      {/* 2. Size picker (700px) and fixed Buy bar */}
      <Shop launchDate={product.launchDate} price={product.price} />

      {/* 3. Tech details (476px) */}
      <section className="h-[424px] p-4 shadow-[inset_0_1px_0_var(--color-line)]" aria-labelledby="tech-h">
        <h2 id="tech-h" className="mb-3 h-7 truncate text-xl font-bold">Tech details</h2>
        <div>
          {SPECS.map((title) => (
            <div className="h-22 overflow-hidden py-2 shadow-[inset_0_-1px_0_var(--color-line)]" key={title}>
              <h3 className="mb-2 h-6 font-bold">{title}</h3>
              <div className="h-4 rounded-sm bg-ph" />
              <div className="mt-2 h-4 w-3/5 rounded-sm bg-ph" />
            </div>
          ))}
        </div>
      </section>

      {/* 4. Reviews (756px) */}
      <Reviews />

      {/* Keeps the fixed Buy bar from covering the end of the page (80px) */}
      <div className="h-[calc(80px_+_env(safe-area-inset-bottom,0px))]" />
    </main>
  );
}
