import React, { useState } from "react";
import { Link, useParams } from "react-router";
import { products, formatPrice } from "../data/products";

export function meta({ params }) {
  const product = products.find(item => item.id === params.slug);
  return [
    { title: product ? `${product.name} | Sreeja's Bridal Boutique` : "Product | Sreeja's Bridal Boutique" },
    { name: "description", content: product ? product.description : "Explore the curated collection at Sreeja's Bridal Boutique." }
  ];
}

function DetailSection({ eyebrow, title, children }) {
  return (
    <section className="border-t border-[#EAE2DC] py-7">
      <p className="text-[9px] font-semibold uppercase tracking-[.24em] text-[#9A737D]">{eyebrow}</p>
      <h2 className="mt-2 font-brand text-3xl text-[#3B202A]">{title}</h2>
      <div className="mt-3 text-sm leading-7 text-[#756D69]">{children}</div>
    </section>
  );
}

export default function ProductDetail() {
  const { slug } = useParams();
  const product = products.find(item => item.id === slug);
  const [active, setActive] = useState(0);
  const [saved, setSaved] = useState(false);

  if (!product) {
    return <main className="min-h-[55vh] px-6 py-24 text-center">
      <h1 className="font-brand text-4xl text-[#4A1426]">Piece not found</h1>
      <p className="mt-3 text-sm text-[#817772]">This product may have moved or is no longer available.</p>
      <Link to="/sarees" className="mt-6 inline-block bg-[#681C32] px-6 py-3 text-xs uppercase tracking-wider text-white">Explore collection</Link>
    </main>;
  }

  const images = product.gallery?.length ? product.gallery : [product.image];
  const isSaree = product.category === "Sarees";
  const related = products.filter(item => item.category === product.category && item.id !== product.id).slice(0, 4);
  const styling = isSaree
    ? `Style this ${product.colour.toLowerCase()} ${product.collection.toLowerCase()} drape with traditional earrings, a delicate necklace and occasion footwear. For a more contemporary look, keep accessories minimal and let the weave take centre stage.`
    : `Pair this ${product.collection.toLowerCase()} piece with a silk saree or a refined festive ensemble. Let it be the focal point of your look by keeping other accessories understated.`;
  const care = isSaree
    ? "Air the saree after wearing and store it folded in a clean, breathable cotton or muslin cover. Keep it away from direct sunlight, moisture, perfume and rough surfaces. Follow the fabric-specific professional cleaning advice before washing."
    : "Store the piece separately in a soft, dry pouch or lined jewellery box. Keep it away from water, perfume, hairspray and cosmetics. Wipe gently with a soft dry cloth after use; avoid abrasive cleaners and excess rubbing.";

  return (
    <main className="bg-white px-4 pb-20 pt-6 text-[#30252A] sm:px-6 lg:px-10">
      <nav aria-label="Breadcrumb" className="mb-7 text-[11px] text-[#938984]">
        <Link to="/" className="hover:text-[#681C32]">Home</Link><span className="mx-2">/</span>
        <Link to={isSaree ? "/sarees" : "/jewellery"} className="hover:text-[#681C32]">{product.category}</Link><span className="mx-2">/</span>
        <span className="text-[#681C32]">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(360px,.92fr)] lg:gap-14">
        <section aria-label="Product images">
          <div className="grid grid-cols-[64px_minmax(0,1fr)] gap-3 sm:grid-cols-[88px_minmax(0,1fr)]">
            <div className="flex flex-col gap-3">
              {images.map((src, index) => (
                <button key={src} type="button" onClick={() => setActive(index)} aria-label={`View product image ${index + 1}`} aria-pressed={active === index} className={`aspect-[3/4] overflow-hidden border ${active === index ? "border-[#681C32]" : "border-[#E8E0DA]"}`}>
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
            <div className="aspect-[3/4] overflow-hidden bg-[#F3EEE8]">
              <img src={images[active]} alt={`${product.name} — view ${active + 1}`} className="h-full w-full object-cover" />
            </div>
          </div>
          <p className="mt-3 text-[10px] text-[#9A8B83]">Select a thumbnail to view another angle.</p>
        </section>

        <section className="flex flex-col items-start pt-1">
          <p className="text-[10px] font-semibold uppercase tracking-[.24em] text-[#9A737D]">{product.category} · {product.collection}</p>
          <h1 className="mt-3 font-brand text-4xl leading-[1.08] text-[#321D24] sm:text-5xl">{product.name}</h1>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="text-xl font-semibold text-[#30252A]">{formatPrice(product.price)}</span>
            <span className="text-sm text-[#A49B95] line-through">{formatPrice(product.originalPrice)}</span>
            <span className="bg-[#F7F0EA] px-2.5 py-1.5 text-[10px] text-[#8A4658]">{Math.round((1 - product.price / product.originalPrice) * 100)}% off</span>
          </div>
          <p className="mt-6 text-sm leading-7 text-[#756D69]">{product.description}</p>

          <div className="mt-7 w-full border-y border-[#EEE8E3] py-5">
            <h2 className="font-brand text-2xl text-[#3B202A]">At a glance</h2>
            <dl className="mt-4 grid grid-cols-2 gap-x-5 gap-y-4 text-xs">
              <div><dt className="text-[#A49B95]">Colour</dt><dd className="mt-1 font-medium">{product.colour}</dd></div>
              <div><dt className="text-[#A49B95]">Material / finish</dt><dd className="mt-1 font-medium">{product.fabric}</dd></div>
              <div><dt className="text-[#A49B95]">Collection</dt><dd className="mt-1 font-medium">{product.collection}</dd></div>
              <div><dt className="text-[#A49B95]">Product type</dt><dd className="mt-1 font-medium">{product.category}</dd></div>
            </dl>
          </div>

          <div className="mt-6 w-full">
            <h2 className="font-brand text-2xl text-[#3B202A]">{isSaree ? "Details of the drape" : "Details of the piece"}</h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-6 text-[#756D69]">
              {product.details.map(detail => <li key={detail} className="flex gap-2"><span className="text-[#A77D62]">✦</span><span>{detail}</span></li>)}
            </ul>
          </div>

          <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row">
            <a href={`mailto:hello@sreejasboutique.com?subject=${encodeURIComponent("Enquiry: " + product.name)}&body=${encodeURIComponent("Hello, I would like to know more about " + product.name + ". Please share availability and purchase details.")}`} className="flex-1 bg-[#681C32] px-6 py-4 text-center text-[10px] font-semibold uppercase tracking-[.18em] text-white transition-colors hover:bg-[#4A1426]">Enquire about this piece</a>
            <button type="button" onClick={() => setSaved(value => !value)} aria-pressed={saved} className="border border-[#681C32] px-6 py-4 text-[10px] font-semibold uppercase tracking-[.18em] text-[#681C32]">{saved ? "♥ Saved to wishlist" : "♡ Save this piece"}</button>
          </div>
          <p className="mt-4 text-[10px] leading-5 text-[#A49B95]">Availability, final pricing and product specifications should be confirmed with the boutique before purchase.</p>
        </section>
      </div>

      <div className="mt-14 grid gap-0 border-y border-[#EAE2DC] lg:grid-cols-3 lg:gap-10">
        <DetailSection eyebrow="The inspiration" title="A piece with a story">
          {product.description} Selected for its {product.colour.toLowerCase()} tone and {product.collection.toLowerCase()} character, this design brings a considered traditional touch to your wardrobe. It is an expressive choice for celebrations, thoughtful gifting and moments worth dressing up for.
        </DetailSection>
        <DetailSection eyebrow="Wear it your way" title="Styling notes">
          {styling}
        </DetailSection>
        <DetailSection eyebrow="Keep it beautiful" title="Care & keeping">
          {care}
        </DetailSection>
      </div>

      <section className="mt-14">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div><p className="text-[9px] font-semibold uppercase tracking-[.24em] text-[#9A737D]">Continue exploring</p><h2 className="mt-2 font-brand text-3xl text-[#321D24]">You may also love</h2></div>
          <Link to={isSaree ? "/sarees" : "/jewellery"} className="text-[10px] font-semibold uppercase tracking-[.14em] text-[#681C32]">View collection ↗</Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {related.map(item => <Link key={item.id} to={`/products/${item.id}`} className="group min-w-0">
            <div className="aspect-[3/4] overflow-hidden bg-[#F2EBE4]"><img src={item.image} alt={item.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]" /></div>
            <h3 className="mt-3 font-brand text-lg leading-snug text-[#321D24] group-hover:text-[#681C32]">{item.name}</h3>
            <p className="mt-1 text-xs font-semibold text-[#681C32]">{formatPrice(item.price)}</p>
          </Link>)}
        </div>
      </section>
    </main>
  );
}
