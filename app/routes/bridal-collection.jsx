import React, { useMemo, useState } from "react";
import { Link } from "react-router";

const products = [
  { id: 1, name: "The Gulmohar Kanjeevaram", type: "Kanjeevaram", fabric: "Silk", color: "Red", price: 18900, tag: "Bridal favourite", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85" },
  { id: 2, name: "The Noor Banarasi", type: "Banarasi", fabric: "Silk", color: "Pink", price: 14500, tag: "Handwoven", image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85" },
  { id: 3, name: "The Marigold Zari Edit", type: "Kanjeevaram", fabric: "Silk", color: "Gold", price: 22500, tag: "Wedding edit", image: "https://images.unsplash.com/photo-1583391733958-d6e2b7f4f3d4?auto=format&fit=crop&w=1000&q=85" },
  { id: 4, name: "The Rani Heritage", type: "Banarasi", fabric: "Silk", color: "Red", price: 16900, tag: "Bestseller", image: "https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=1000&q=85" },
  { id: 5, name: "The Rosewater Organza", type: "Organza", fabric: "Organza", color: "Pink", price: 8900, tag: "New arrival", image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85" },
  { id: 6, name: "The Emerald Heirloom", type: "Kanjeevaram", fabric: "Silk", color: "Green", price: 19800, tag: "Limited edit", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85" },
  { id: 7, name: "The Champagne Tissue", type: "Tissue", fabric: "Tissue", color: "Gold", price: 11200, tag: "Celebration wear", image: "https://images.unsplash.com/photo-1583391733958-d6e2b7f4f3d4?auto=format&fit=crop&w=1000&q=85" },
  { id: 8, name: "The Mehendi Silk", type: "Soft silk", fabric: "Silk", color: "Green", price: 12900, tag: "Editor's pick", image: "https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=1000&q=85" },
];

const filters = [
  { title: "Saree style", key: "type", options: ["Kanjeevaram", "Banarasi", "Organza", "Tissue", "Soft silk"] },
  { title: "Fabric", key: "fabric", options: ["Silk", "Organza", "Tissue"] },
  { title: "Colour", key: "color", options: ["Red", "Pink", "Gold", "Green"] },
];

const formatPrice = (price) => `₹${price.toLocaleString("en-IN")}`;

export function meta() {
  return [
    { title: "Bridal Collection | Sreeja's Bridal Boutique" },
    { name: "description", content: "Explore bridal sarees and wedding-ready drapes at Sreeja's Bridal Boutique. Filter by weave, fabric, colour and price." },
  ];
}

function FilterGroup({ title, options, selected, onToggle }) {
  return (
    <fieldset className="border-b border-[#E9DED5] py-5">
      <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#492A34]">{title}</legend>
      <div className="space-y-3">
        {options.map((option) => (
          <label key={option} className="flex cursor-pointer items-center gap-3 text-sm text-[#756760]">
            <input type="checkbox" checked={selected.includes(option)} onChange={() => onToggle(option)} className="h-4 w-4 accent-[#681C32]" />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function BridalCollection() {
  const [selected, setSelected] = useState({ type: [], fabric: [], color: [] });
  const [maxPrice, setMaxPrice] = useState(25000);
  const [sort, setSort] = useState("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleFilter = (key, value) => {
    setSelected((current) => ({
      ...current,
      [key]: current[key].includes(value)
        ? current[key].filter((item) => item !== value)
        : [...current[key], value],
    }));
  };

  const clearFilters = () => {
    setSelected({ type: [], fabric: [], color: [] });
    setMaxPrice(25000);
  };

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) =>
      product.price <= maxPrice &&
      (!selected.type.length || selected.type.includes(product.type)) &&
      (!selected.fabric.length || selected.fabric.includes(product.fabric)) &&
      (!selected.color.length || selected.color.includes(product.color))
    );
    if (sort === "price-low") filtered.sort((a, b) => a.price - b.price);
    if (sort === "price-high") filtered.sort((a, b) => b.price - a.price);
    if (sort === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));
    return filtered;
  }, [selected, maxPrice, sort]);

  const filterPanel = (
    <div>
      <div className="flex items-center justify-between border-b border-[#E9DED5] pb-4">
        <h2 className="font-brand text-2xl text-[#321D24]">Refine your edit</h2>
        <button type="button" onClick={clearFilters} className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8A4658] hover:text-[#681C32]">Clear all</button>
      </div>
      {filters.map((filter) => (
        <FilterGroup key={filter.key} title={filter.title} options={filter.options} selected={selected[filter.key]} onToggle={(value) => toggleFilter(filter.key, value)} />
      ))}
      <div className="border-b border-[#E9DED5] py-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#492A34]">Price range</h3>
          <span className="text-xs text-[#681C32]">Up to {formatPrice(maxPrice)}</span>
        </div>
        <input aria-label="Maximum price" type="range" min="5000" max="25000" step="500" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} className="w-full accent-[#681C32]" />
        <div className="mt-2 flex justify-between text-[10px] text-[#9A8B83]"><span>₹5,000</span><span>₹25,000</span></div>
      </div>
      <div className="pt-5">
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#492A34]">Occasion</h3>
        <p className="text-xs leading-5 text-[#8A7B73]">Wedding · Reception · Engagement · Muhurtham</p>
      </div>
    </div>
  );

  return (
    <main className="bg-[#FCFAF7]">
      <section className="relative overflow-hidden bg-[#F1E7DD]">
        <div className="mx-auto grid max-w-360 items-center gap-8 px-6 py-12 sm:px-10 md:grid-cols-[1fr_0.8fr] lg:px-16 lg:py-16">
          <div className="max-w-2xl">
            <nav aria-label="Breadcrumb" className="mb-5 text-[10px] uppercase tracking-[0.18em] text-[#8A776C]"><Link to="/" className="hover:text-[#681C32]">Home</Link><span className="mx-2">/</span><span className="text-[#681C32]">Bridal collection</span></nav>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9A6B56]">The wedding edit</p>
            <h1 className="font-brand text-5xl leading-[0.98] text-[#351D27] sm:text-6xl lg:text-7xl">A saree for your <span className="italic text-[#8A4658]">forever</span> moments.</h1>
            <p className="mt-5 max-w-lg text-sm leading-7 text-[#756760] sm:text-base">Discover heirloom-inspired silks, intricate zari and beautiful drapes for the day you will remember always.</p>
          </div>
          <div className="relative mx-auto w-full max-w-[420px]">
            <div className="absolute -right-4 -top-4 h-full w-full border border-[#B78C67]" />
            <div className="relative aspect-[4/3] overflow-hidden bg-[#D9C6B7]">
              <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85" alt="Traditional bridal saree with ornate details" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-360 px-6 py-10 sm:px-10 lg:px-16">
        <div className="mb-7 flex flex-col gap-4 border-b border-[#E9DED5] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9A6B56]">Find your wedding look</p>
            <h2 className="font-brand text-4xl text-[#321D24] sm:text-5xl">The bridal collection</h2>
            <p className="mt-2 text-xs text-[#8A7B73]">{visibleProducts.length} thoughtfully selected styles</p>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setMobileFiltersOpen((open) => !open)} className="border border-[#DCCFC3] px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#681C32] lg:hidden">{mobileFiltersOpen ? "Hide filters" : "Show filters"}</button>
            <label className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8A776C]">Sort by
              <select value={sort} onChange={(event) => setSort(event.target.value)} className="border border-[#DCCFC3] bg-transparent px-3 py-3 text-xs normal-case tracking-normal text-[#492A34] outline-none focus:border-[#681C32]">
                <option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name</option>
              </select>
            </label>
          </div>
        </div>
        <div className="grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10">
          <aside className={`${mobileFiltersOpen ? "block" : "hidden"} lg:block lg:sticky lg:top-6 lg:self-start`}>
            {filterPanel}
          </aside>
          <div>
            {visibleProducts.length ? (
              <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6">
                {visibleProducts.map((product) => (
                  <article key={product.id} className="group min-w-0">
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#F0E7DF]">
                      <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <span className="absolute left-3 top-3 bg-[#FCFAF7] px-2.5 py-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#681C32]">{product.tag}</span>
                    </div>
                    <div className="pt-3">
                      <p className="text-[9px] uppercase tracking-[0.16em] text-[#9A6B56]">{product.type} · {product.color}</p>
                      <h3 className="mt-1 font-brand text-xl leading-tight text-[#321D24] sm:text-2xl">{product.name}</h3>
                      <div className="mt-2 flex items-center justify-between gap-2"><span className="text-xs font-medium text-[#681C32]">{formatPrice(product.price)}</span><button type="button" aria-label={`Add ${product.name} to wishlist`} className="text-lg text-[#8A4658] transition-colors hover:text-[#681C32]">♡</button></div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="border border-dashed border-[#DCCFC3] px-6 py-16 text-center">
                <p className="font-brand text-3xl text-[#321D24]">No pieces found</p>
                <p className="mt-2 text-sm text-[#8A7B73]">Try adjusting your filters to discover more styles.</p>
                <button type="button" onClick={clearFilters} className="mt-5 bg-[#681C32] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">Clear filters</button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
