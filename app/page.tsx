"use client";
import Image from "next/image";
import { useState } from "react";

const NAV_LINKS = ["New Arrivals", "Collections", "Men", "Women", "About"];

const PRODUCTS = [
  {
    id: 1,
    name: "Kāngi Longsleve",
    price: "$1,900",
    img: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
    tag: "New",
  },
  {
    id: 2,
    name: "Kāngi Longsleeve",
    price: "$1,900",
    img: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&q=80",
    tag: "",
  },
  {
    id: 3,
    name: "Kāngi Longsleeve",
    price: "$1,900",
    img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80",
    tag: "",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main style={{ background: "var(--white)", color: "var(--black)" }}>
      {/* ── ANNOUNCEMENT BAR ── */}
      <div
        style={{ background: "var(--black)", color: "var(--stone)" }}
        className="text-[11px] tracking-widest uppercase text-center py-2 px-4 font-display"
      >
        Free shipping on orders above $400 &nbsp;·&nbsp; New drops every Friday
      </div>

      {/* ── NAVBAR ── */}
      <nav
        className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 border-b border-black/10"
        style={{ background: "var(--white)" }}
      >
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-[11px] tracking-widest uppercase font-display flex items-center gap-2"
        >
          <span className="flex flex-col gap-[5px]">
            <span className="block w-5 h-[1.5px] bg-black" />
            <span className="block w-3.5 h-[1.5px] bg-black" />
          </span>
          Menu
        </button>

        <span className="font-display text-2xl tracking-widest absolute left-1/2 -translate-x-1/2">
          KĀNGI
        </span>

        <div className="flex items-center gap-4 text-[11px] tracking-widest uppercase font-display">
          <button>Search</button>
          <button>Bag (0)</button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col pt-24 px-10 gap-6"
          style={{ background: "var(--black)" }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className="font-display text-5xl md:text-7xl tracking-wide border-b border-white/10 pb-4"
              style={{ color: "var(--white)" }}
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
          <button
            onClick={() => setMenuOpen(false)}
            className="absolute top-6 right-8 font-display text-sm tracking-widest uppercase"
            style={{ color: "var(--stone)" }}
          >
            Close ✕
          </button>
        </div>
      )}

      {/* ── HERO ── */}
      <section className="relative h-[90vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1600&q=85"
          alt="Hero"
          fill
          className="object-cover hero-img"
          priority
          style={{ objectPosition: "center 20%" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,10,10,0.25) 0%, rgba(10,10,10,0.55) 100%)",
          }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h1
            className="font-display text-[18vw] md:text-[14vw] leading-none tracking-wider text-white/90 fade-up fade-up-delay-1"
            style={{
              mixBlendMode: "overlay",
              textShadow: "0 0 80px rgba(255,255,255,0.3)",
            }}
          >
            KĀNGI
          </h1>
          <p className="text-white/70 tracking-[0.35em] uppercase text-xs md:text-sm mt-4 fade-up fade-up-delay-2">
            Autumn / Winter 2025
          </p>
          <a
            href="#products"
            className="mt-10 font-display tracking-widest text-sm uppercase px-10 py-3 border border-white/60 text-white hover:bg-white hover:text-black transition-all duration-300 fade-up fade-up-delay-3"
          >
            Explore Collection
          </a>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div
        className="py-3 overflow-hidden border-y border-black/10"
        style={{ background: "var(--black)" }}
      >
        <div className="flex whitespace-nowrap marquee-track">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="font-display text-4xl tracking-widest px-10"
              style={{ color: "var(--stone)" }}
            >
              NEW ARRIVALS &nbsp;·&nbsp; AW25 &nbsp;·&nbsp; KĀNGI &nbsp;·&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* ── EDITORIAL GRID (cap / accessories shot) ── */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative h-[70vh] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=900&q=80"
            alt="Cap editorial"
            fill
            className="object-cover product-img"
            style={{ filter: "grayscale(80%)" }}
          />
          <div className="absolute inset-0 flex items-end p-10">
            <div>
              <p className="font-display text-white/50 text-xs tracking-widest uppercase mb-1">
                Drop 01
              </p>
              <p className="font-display text-5xl text-white">Headwear</p>
            </div>
          </div>
        </div>
        <div className="relative h-[70vh] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=900&q=80"
            alt="Model editorial"
            fill
            className="object-cover product-img"
          />
        </div>
      </section>

      {/* ── STATEMENT SECTION ── */}
      <section
        className="relative h-[70vh] overflow-hidden flex items-center justify-center"
        style={{ background: "var(--charcoal)" }}
      >
        <Image
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1400&q=80"
          alt="Statement"
          fill
          className="object-cover"
          style={{ opacity: 0.35, objectPosition: "center 30%" }}
        />
        <div className="relative z-10 text-center px-6">
          <h2
            className="font-display text-[10vw] md:text-[7vw] leading-none tracking-wider"
            style={{ color: "var(--white)" }}
          >
            KĀNGI
          </h2>
          <p className="text-white/60 tracking-[0.3em] uppercase text-xs mt-4 mb-8">
            Explore Collection
          </p>
          <a
            href="#products"
            className="font-display text-xs tracking-widest uppercase px-8 py-3 border"
            style={{ borderColor: "var(--stone)", color: "var(--stone)" }}
          >
            Shop Now
          </a>
        </div>
      </section>

      {/* ── OFFER STRIP + PRODUCT ROW ── */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        {/* left: large product image */}
        <div className="relative h-[80vh] overflow-hidden product-card">
          <Image
            src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80"
            alt="Feature product"
            fill
            className="object-cover product-img"
            style={{ objectPosition: "center top" }}
          />
          <div className="absolute bottom-8 left-8">
            <p className="font-display text-white text-lg tracking-wide">
              Kāngi T-Shirt
            </p>
            <p className="text-white/70 font-display tracking-widest">$1,900</p>
          </div>
        </div>

        {/* right: offer card on top of secondary image */}
        <div className="relative h-[80vh] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=800&q=80"
            alt="Exclusive offers"
            fill
            className="object-cover"
            style={{ opacity: 0.7 }}
          />
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ background: "rgba(10,10,10,0.45)" }}
          >
            <div
              className="w-64 p-8 text-center"
              style={{
                background: "rgba(40,36,32,0.92)",
                border: "1px solid rgba(200,184,154,0.3)",
              }}
            >
              <p
                className="font-display text-[10px] tracking-[0.35em] uppercase mb-2"
                style={{ color: "var(--stone)" }}
              >
                KĀNGI · Offers
              </p>
              <h3
                className="font-display text-3xl leading-tight mb-6"
                style={{ color: "var(--white)" }}
              >
                Exclusive Fashion Offers Await
              </h3>
              <a
                href="#"
                className="font-display text-xs tracking-widest uppercase px-6 py-2.5 inline-block"
                style={{ background: "var(--stone)", color: "var(--black)" }}
              >
                Explore Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── PRODUCTS GRID ── */}
      <section id="products" className="px-6 md:px-12 py-20">
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-display text-5xl md:text-6xl tracking-wide">
            Latest Drops
          </h2>
          <a
            href="#"
            className="font-display text-xs tracking-widest uppercase underline underline-offset-4"
            style={{ color: "var(--muted)" }}
          >
            View All
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRODUCTS.map((p) => (
            <div key={p.id} className="product-card cursor-pointer group">
              <div className="relative h-[65vh] overflow-hidden bg-gray-100">
                {p.tag && (
                  <span
                    className="absolute top-4 left-4 z-10 font-display text-[10px] tracking-widest uppercase px-3 py-1"
                    style={{
                      background: "var(--black)",
                      color: "var(--stone)",
                    }}
                  >
                    {p.tag}
                  </span>
                )}
                <Image
                  src={p.img}
                  alt={p.name}
                  fill
                  className="object-cover product-img"
                  style={{ objectPosition: "center top" }}
                />
                <div
                  className="absolute inset-x-0 bottom-0 py-4 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "rgba(10,10,10,0.75)" }}
                >
                  <span
                    className="font-display text-xs tracking-widest uppercase"
                    style={{ color: "var(--stone)" }}
                  >
                    Quick Add
                  </span>
                </div>
              </div>
              <div className="pt-4 flex justify-between items-start">
                <p className="font-display tracking-wide text-base">{p.name}</p>
                <p
                  className="font-display tracking-widest text-sm"
                  style={{ color: "var(--muted)" }}
                >
                  {p.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FULL-WIDTH BAND IMAGE ── */}
      <section className="relative h-[55vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80"
          alt="Band"
          fill
          className="object-cover"
          style={{ objectPosition: "center 40%" }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "rgba(10,10,10,0.5)" }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p
            className="font-display text-xs tracking-[0.4em] uppercase mb-4"
            style={{ color: "var(--stone)" }}
          >
            Join the Community
          </p>
          <h2 className="font-display text-5xl md:text-7xl tracking-widest text-white mb-8">
            GET 10% OFF
          </h2>
          <p className="text-white/60 text-sm tracking-wide mb-8 max-w-sm">
            Subscribe to our newsletter and be the first to know about new
            drops, exclusive offers, and seasonal campaigns.
          </p>
          <div className="flex w-full max-w-sm">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-5 py-3 text-xs tracking-wider bg-transparent border border-white/40 text-white placeholder-white/40 outline-none focus:border-white/80 transition-colors"
            />
            <button
              className="px-6 py-3 font-display text-xs tracking-widest uppercase"
              style={{ background: "var(--stone)", color: "var(--black)" }}
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        className="px-6 md:px-12 pt-16 pb-10 "
        style={{ background: "var(--black)", color: "var(--white)" }}
      >
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-12 mb-16">
          <div>
            <span
              className="font-display text-3xl tracking-widest"
              style={{ color: "var(--white)" }}
            >
              KĀNGI
            </span>
            <p className="text-white/40 text-xs tracking-wide mt-3 max-w-xs leading-relaxed">
              Elevated streetwear for the modern individual. Premium materials,
              considered design.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs tracking-wider">
            {[
              {
                title: "Help",
                links: [
                  "Contact Us",
                  "My Order",
                  "Size Guide",
                  "Track Shipment",
                  "Sitemap",
                ],
              },
              {
                title: "Info",
                links: [
                  "Terms & Conditions",
                  "About Us",
                  "GoodDay/Better",
                  "Code of Honor",
                  "Privacy & Cookie Policy",
                  "Company Information",
                ],
              },
              { title: "Store Locator", links: ["Country / Region, City"] },
            ].map((col) => (
              <div key={col.title}>
                <p
                  className="font-display text-[10px] tracking-[0.3em] uppercase mb-4"
                  style={{ color: "var(--stone)" }}
                >
                  {col.title}
                </p>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-white/50 hover:text-white/90 transition-colors"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <p
                className="font-display text-[10px] tracking-[0.3em] uppercase mb-4"
                style={{ color: "var(--stone)" }}
              >
                Newsletter
              </p>
              <p className="text-white/40 text-[11px] leading-relaxed mb-3">
                By entering your email address below, you consent to receiving
                our newsletter.
              </p>
              <div className="flex flex-col gap-2">
                <input
                  type="email"
                  placeholder="Email"
                  className="bg-transparent border-b border-white/20 text-white text-xs py-1.5 outline-none placeholder-white/30 focus:border-white/50 transition-colors"
                />
                <button
                  className="font-display text-[10px] tracking-widest uppercase mt-2 py-2"
                  style={{ background: "var(--stone)", color: "var(--black)" }}
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] tracking-wider text-white/30">
          <span>© 2025 KĀNGI. All rights reserved.</span>
          <div className="flex gap-6">
            {["Instagram", "TikTok", "Pinterest"].map((s) => (
              <a
                key={s}
                href="#"
                className="hover:text-white/70 transition-colors font-display uppercase tracking-widest text-[10px]"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
