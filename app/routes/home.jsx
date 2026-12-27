import React from "react";
import { Link } from "react-router";
import NewsLetter from "../components/NewsLetter";
import { products, formatPrice } from "../data/products";

const categories = [
  {
    name: "Bridal Sarees",
    note: "For the moments you will remember forever",
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
    to: "/bridal-collection",
  },
  {
    name: "Everyday Elegance",
    note: "Beautiful weaves for every day",
    image:
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85",
    to: "/sarees",
  },
  {
    name: "Jewellery",
    note: "The finishing touch to every look",
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1000&q=85",
    to: "/jewellery",
  },
  {
    name: "Occasion Wear",
    note: "Made for celebrations, big and small",
    image:
      "https://labelmonik.com/cdn/shop/files/MK_50.png?v=1769162789&width=1000",
    to: "/dresses",
  },
];

const bestsellerIds = [
  "royal-kanchipuram-bridal-silk-saree",
  "liyara-temple-necklace-set",
  "maroon-banarasi-wedding-saree",
  "heritage-gold-temple-jewellery-set",
];
const newArrivalIds = [
  "midnight-blue-temple-border-saree",
  "haldi-mustard-soft-silk-saree",
  "ruby-pearl-bridal-choker",
  "antique-gold-jhumka-earrings",
];
const bestsellers = bestsellerIds.map(id => products.find(product => product.id === id)).filter(Boolean);
const newArrivals = newArrivalIds.map(id => products.find(product => product.id === id)).filter(Boolean);port React from "react";
import { Link } from "react-router";
import NewsLetter from "../components/NewsLetter";
import { products, formatPrice } from "../data/products";

const categories = [
  {
    name: "Bridal Sarees",
    note: "For the moments you will remember forever",
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
    to: "/bridal-collection",
  },
  {
    name: "Everyday Elegance",
    note: "Beautiful weaves for every day",
    image:
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85",
    to: "/sarees",
  },
  {
    name: "Jewellery",
    note: "The finishing touch to every look",
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1000&q=85",
    to: "/jewellery",
  },
  {
    name: "Occasion Wear",
    note: "Made for celebrations, big and small",
    image:
      "https://labelmonik.com/cdn/shop/files/MK_50.png?v=1769162789&width=1000",
    to: "/dresses",
  },
];

const featuredProducts = [
  {
    name: "The Gulmohar Edit",
    category: "Handpicked festive saree",
    price: "₹8,490",
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85",
    tag: "Bestseller",
  },
  {
    name: "The Heirloom Glow",
    category: "Traditional statement jewellery",
    price: "₹3,250",
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85",
    tag: "Just arrived",
  },
  {
    name: "The Mehendi Muse",
    category: "Celebration-ready ensemble",
    price: "₹6,750",
    image:
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=85",
    tag: "Editor's pick",
  },
];

export function meta() {
  return [
    { title: "Sreeja's Bridal Boutique | Sarees, Jewellery & Occasion Wear" },
    {
      name: "description",
      content:
        "Discover thoughtfully curated bridal sarees, elegant ethnic wear and beautiful jewellery at Sreeja's Bridal Boutique.",
    },
  ];
}

function SectionHeading({ eyebrow, title, description, link, linkLabel }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9A6B56]">
          {eyebrow}
        </p>
        <h2 className="font-brand text-4xl font-medium leading-tight text-[#321D24] sm:text-5xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 max-w-xl text-sm leading-6 text-[#766A66]">
            {description}
          </p>
        ) : null}
      </div>
      {link ? (
        <Link
          to={link}
          className="w-fit border-b border-[#8A3B50] pb-1 text-xs font-medium uppercase tracking-[0.16em] text-[#681C32] transition-colors hover:text-[#A66B42]"
        >
          {linkLabel || "Explore collection"} <span aria-hidden="true">↗</span>
        </Link>
      ) : null}
    </div>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden">
      <section className="relative min-h-[calc(100dvh-112px)] overflow-hidden bg-[#F7F1EA]">
        <div className="mx-auto grid min-h-[calc(100dvh-112px)] max-w-360 items-center gap-7 px-6 py-8 sm:px-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:px-16 lg:py-8">
          <div className="relative z-10 max-w-2xl py-2 lg:py-4">
            <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.32em] text-[#956B56] sm:text-xs">
              <span className="h-px w-9 bg-[#B78C67]" />
              Sreeja's Bridal Boutique
            </p>
            <h1 className="font-brand text-5xl font-medium leading-[0.98] tracking-tight text-[#351D27] sm:text-6xl lg:text-[clamp(58px,5.6vw,82px)]">
              Dress for the
              <br />
              <span className="italic text-[#8A4658]">moments</span>
              <br />
              that become
              <br />
              memories.
            </h1>
            <p className="mt-5 max-w-md text-sm leading-6 text-[#756760] sm:text-base sm:leading-7">
              Discover beautiful sarees, thoughtful jewellery and occasion
              wear chosen to make your celebrations feel unmistakably yours.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/collections"
                className="inline-flex min-h-12 items-center justify-center bg-[#681C32] px-7 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#4E1426]"
              >
                Explore the collection
              </Link>
              <Link
                to="/bridal-collection"
                className="inline-flex min-h-12 items-center justify-center border border-[#8A4658]/45 px-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#681C32] transition-colors hover:border-[#681C32] hover:bg-white/60"
              >
                Bridal edit
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[#DCCFC3] pt-4 text-[10px] font-medium uppercase tracking-[0.16em] text-[#8A776C]">
              <span>Thoughtfully curated</span>
              <span className="hidden h-1 w-1 rounded-full bg-[#B78C67] sm:block" />
              <span>Tradition, reimagined</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-110 lg:ml-auto">
            <div className="absolute -right-5 -top-5 h-[78%] w-[78%] border border-[#C7A47D] sm:-right-7 sm:-top-7" />
            <div className="relative h-[min(68dvh,590px)] min-h-97.5 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1600&q=90"
                alt="Elegant Indian ethnic wear styled for a celebration"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#28151D]/45 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white sm:bottom-8 sm:left-8 sm:right-8">
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-[#F0D8B7]">
                    The celebration edit
                  </p>
                  <p className="mt-2 font-brand text-3xl italic sm:text-4xl">
                    Made for your moments
                  </p>
                </div>
                <span className="mb-1 flex h-10 w-10 items-center justify-center rounded-full border border-white/70 text-lg" aria-hidden="true">
                  ↗
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full border border-[#DCCFC3]/70" />
      </section>

      <section className="border-b border-[#EDE4DC] bg-[#FBF8F4]">
        <div className="mx-auto grid max-w-360 grid-cols-2 gap-y-6 px-6 py-8 sm:grid-cols-4 sm:px-10 lg:px-16">
          {[
            ["Thoughtfully curated", "Pieces chosen with care"],
            ["For every celebration", "From intimate to grand"],
            ["A personal touch", "Here to help you choose"],
            ["Timeless by design", "Style beyond seasons"],
          ].map(([title, detail]) => (
            <div key={title} className="px-2 sm:border-r sm:border-[#E7DCD2] sm:px-6 last:border-0">
              <p className="font-brand text-xl text-[#492A34]">{title}</p>
              <p className="mt-1 text-xs text-[#8A7B73]">{detail}</p>
            </div>
          ))}
        </div>
      </section>
      <div className="px-10">

        <section className="mx-auto max-w-360 px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
          <SectionHeading
            eyebrow="Find your something special"
            title="A collection for every chapter"
            description="Explore thoughtfully selected styles for the celebrations, traditions and little moments that make life yours."
            link="/bridal-collection"
            linkLabel="View all collections"
          />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {categories.map((category, index) => (
              <Link
                to={category.to}
                key={category.name}
                className={`group block ${index % 2 === 1 ? "md:mt-10" : ""}`}
              >
                <div className="relative aspect-3/4 overflow-hidden bg-[#F0E8E0]">
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#211117]/65 via-transparent to-transparent" />
                  <span className="absolute bottom-5 left-4 right-4 font-brand text-2xl text-white sm:bottom-7 sm:left-6 sm:text-3xl">
                    {category.name}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-5 text-[#81736D]">
                  {category.note}
                </p>
                <span className="mt-2 inline-block text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                  Discover <span aria-hidden="true">↗</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-[#F5EEE7]">
          <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-6 py-16 sm:px-10 lg:grid-cols-[1fr_0.9fr] lg:gap-20 lg:px-16 lg:py-24">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=1400&q=85"
                alt="Elegant traditional Indian attire for a special celebration"
                loading="lazy"
                className="aspect-[5/4] w-full object-cover"
              />
              <div className="absolute -bottom-5 -right-3 hidden border border-[#C6A15B] bg-[#FBF8F4] px-6 py-5 sm:block">
                <p className="font-brand text-3xl italic text-[#681C32]">Made to be remembered</p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#88766C]">
                  The Sreeja's experience
                </p>
              </div>
            </div>
            <div className="py-2 lg:py-8">
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9A6B56]">
                More than what you wear
              </p>
              <h2 className="font-brand text-5xl font-medium leading-[1.05] text-[#321D24] sm:text-6xl">
                Your story.
                <br />
                Your style.
                <br />
                <span className="italic text-[#8A4658]">Your moment.</span>
              </h2>
              <p className="mt-6 text-sm leading-7 text-[#766A66]">
                We believe the right outfit does more than complete a look. It
                becomes part of a memory. That is why every piece at Sreeja's
                Bridal Boutique is selected with an eye for detail, a love for
                tradition and a sense of modern grace.
              </p>
              <p className="mt-4 text-sm leading-7 text-[#766A66]">
                Whether you are preparing for your big day, choosing a gift or
                simply celebrating yourself, let us help you find something that
                feels just right.
              </p>
              <Link
                to="/about"
                className="mt-8 inline-flex border-b border-[#8A3B50] pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#681C32] hover:text-[#A66B42]"
              >
                Get to know us <span className="ml-3" aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-360 px-6 py-16 sm:px-10 lg:px-16 lg:py-20">
          <SectionHeading
            eyebrow="Loved by our customers"
            title="Bestsellers"
            description="The pieces everyone is falling for. Discover timeless favourites chosen for celebrations and beyond."
            link="/bridal-collection"
            linkLabel="Shop bestsellers"
          />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {bestsellers.map((product) => (
              <Link to={`/products/${product.id}`} key={product.id} className="group min-w-0">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#F2EBE4]">
                  <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 bg-[#FBF8F4] px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#681C32]">Bestseller</span>
                </div>
                <h3 className="mt-3 font-brand text-lg leading-snug text-[#321D24] sm:text-xl">{product.name}</h3>
                <p className="mt-1 text-[10px] text-[#8A7B73]">{product.category} · {product.collection}</p>
                <p className="mt-2 text-xs font-semibold text-[#681C32]">{formatPrice(product.price)}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-[#F7F1EA]">
          <div className="mx-auto max-w-360 px-6 py-16 sm:px-10 lg:px-16 lg:py-20">
            <SectionHeading
              eyebrow="Fresh from the boutique"
              title="New arrivals"
              description="Meet the latest additions to our edit, selected to bring something special to your wardrobe."
              link="/sarees"
              linkLabel="Discover what's new"
            />
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
              {newArrivals.map((product) => (
                <Link to={`/products/${product.id}`} key={product.id} className="group min-w-0">
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#EDE3D9]">
                    <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute left-3 top-3 bg-[#681C32] px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-white">New arrival</span>
                  </div>
                  <h3 className="mt-3 font-brand text-lg leading-snug text-[#321D24] sm:text-xl">{product.name}</h3>
                  <p className="mt-1 text-[10px] text-[#8A7B73]">{product.category} · {product.collection}</p>
                  <p className="mt-2 text-xs font-semibold text-[#681C32]">{formatPrice(product.price)}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#321D24]">
          <div className="absolute inset-0 opacity-20">
            <img
              src="https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1800&q=80"
              alt=""
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="relative mx-auto flex max-w-360 flex-col items-center px-6 py-20 text-center sm:px-10 lg:px-16 lg:py-24">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#E3C397]">
              The bridal experience
            </p>
            <h2 className="mt-4 max-w-3xl font-brand text-5xl font-medium leading-tight text-white sm:text-6xl">
              For the day you have always dreamed of.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/70">
              Let the search for your bridal look be as special as the day itself.
              Explore our bridal edit and find details to treasure for a lifetime.
            </p>
            <Link
              to="/bridal-collection"
              className="mt-8 inline-flex min-h-12 items-center bg-[#E3C397] px-8 text-xs font-semibold uppercase tracking-[0.16em] text-[#321D24] transition-colors hover:bg-white"
            >
              Discover the bridal edit
            </Link>
          </div>
        </section>

        <section className="mx-auto mt-14">
          <NewsLetter />
        </section>
      </div>

    </main>
  );
}
