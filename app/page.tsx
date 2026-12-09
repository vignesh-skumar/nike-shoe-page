import Carousel from "@/components/Carousel";
import Reviews from "@/components/Reviews";
import Shop from "@/components/Shop";
import { formatPrice } from "@/lib/sizes";
import { product } from "@/lib/product";

const SLIDES = [
  { label: "Hero photo placeholder (side view)", alt: "Nike Pegasus 43, side view" },
  { label: "Photo placeholder (top view)", alt: "Nike Pegasus 43, top view" },
  { label: "Photo placeholder (sole)", alt: "Nike Pegasus 43, sole" },
  { label: "Photo placeholder (heel)", alt: "Nike Pegasus 43, heel" },
  { label: "Photo placeholder (on foot)", alt: "Nike Pegasus 43, on foot" },
];

const SPECS = ["Cushioning", "Upper", "Outsole", "Weight and drop"];

export default function Page() {
  return (
    <main className="page">
      {/* 1. Photo carousel (375px at 375 wide; the first photo is the hero) and name block (152px) */}
      <Carousel slides={SLIDES} />
      <section className="info" aria-label="Product">
        <h1>{product.name}</h1>
        <p className="colorway">{product.colorway}</p>
        <p className="price">{formatPrice(product.price)}</p>
        <a className="rating" href="#reviews">
          <span aria-hidden="true">☆☆☆☆☆</span>&nbsp;No reviews yet
        </a>
      </section>

      {/* 2. Size picker (700px) and fixed Buy bar */}
      <Shop />

      {/* 3. Tech details (476px) */}
      <section className="tech" aria-labelledby="tech-h">
        <h2 id="tech-h">Tech details</h2>
        <div className="specs">
          {SPECS.map((title) => (
            <div className="spec" key={title}>
              <h3>{title}</h3>
              <p>Placeholder: details to be supplied.</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Reviews (756px) */}
      <Reviews />

      {/* Keeps the fixed Buy bar from covering the end of the page (80px) */}
      <div className="bar-spacer" />
    </main>
  );
}
