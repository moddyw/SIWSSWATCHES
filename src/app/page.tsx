"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { featuredWatches } from "@/data/featuredWatches";
import { CartAddGlyph } from "@/components/CartAddGlyph";

export default function Home() {
  const [showAllBrands, setShowAllBrands] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);

  const collections = [
    { name: "RADO", logo: "/brands/rado.png", darkLogo: false },
    { name: "SWISS MILITARY", logo: "/brands/swiss-military.png", darkLogo: false },
    { name: "HANOWA", logo: "/brands/hanowa.png", darkLogo: true },
    { name: "CERRUTI", logo: "/brands/cerruti.png", darkLogo: false },
    { name: "OMORFIA", logo: "/brands/omorfia.png", darkLogo: false },
    { name: "CITIZEN", logo: "/brands/citizen.png", darkLogo: false },
    { name: "ORIENT STAR", logo: "/brands/orient-star.png", darkLogo: false },
    { name: "ORIENT", logo: "/brands/orient.png", darkLogo: false },
    { name: "CASIO", logo: "/brands/casio.png", darkLogo: false },
    { name: "CASIO PROTREK", logo: "/brands/casio-protrek.png", darkLogo: false },
    { name: "G-SHOCK", logo: "/brands/g-shock.png", darkLogo: true },
    { name: "CASIO EDIFICE", logo: "/brands/casio-edifice.png", darkLogo: false },
    { name: "TIMEX", logo: "/brands/timex.png", darkLogo: true },
    { name: "RHYTHM", logo: "/brands/rhythm.png", darkLogo: false },
    { name: "AIGNER", logo: "/brands/aigner.png", darkLogo: false },
  ];
  const topBrandsDesktop = ["CASIO", "CITIZEN", "RADO"];
  const topBrandsMobile = ["CASIO", "CITIZEN", "RADO", "SWISS MILITARY"];

  useEffect(() => {
    if (typeof window !== "undefined") {
      const media = window.matchMedia("(max-width: 767px)");
      const apply = () => setIsMobileView(media.matches);
      apply();
      media.addEventListener("change", apply);
      return () => media.removeEventListener("change", apply);
    }
    return undefined;
  }, []);

  const topBrands = isMobileView ? topBrandsMobile : topBrandsDesktop;
  const visibleCollections = showAllBrands
    ? collections
    : collections.filter((brand) => topBrands.includes(brand.name));

  return (
    <div className="min-h-screen max-w-[100vw] overflow-x-hidden bg-[#070707] text-[#f5f0e6]">
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-3 py-5 sm:gap-16 sm:px-6 sm:py-8 md:gap-24 md:px-10 md:py-10 lg:px-16">
        <section className="relative overflow-hidden rounded-xl border border-[#9f8661]/35 bg-gradient-to-l from-[#101010] via-[#17120f] to-[#090909] p-4 sm:rounded-2xl sm:p-7 md:rounded-3xl md:p-10">
          <div className="absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#b8996b]/20 blur-3xl" />
          <div className="absolute -bottom-24 right-6 h-72 w-72 rounded-full bg-[#7f6845]/30 blur-3xl" />
          <div className="relative flex flex-col gap-6 sm:gap-8">
            <header className="space-y-4 sm:space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                  <Image
                    src="/mondia-logo.png"
                    alt="mondia logo"
                    width={44}
                    height={44}
                    className="size-9 shrink-0 rounded-full border border-[#cfb181]/40 sm:size-11"
                    priority
                  />
                  <p className="truncate text-[10px] tracking-[0.22em] text-[#cfb181] sm:text-xs sm:tracking-[0.3em] md:text-sm">MONDIA</p>
                </div>
                <button className="shrink-0 rounded-full border border-[#cfb181]/60 px-2.5 py-1.5 text-[10px] text-[#f7e5c2] transition hover:bg-[#cfb181] hover:text-[#0d0d0d] sm:px-5 sm:py-2 sm:text-sm">
                  احجز استشارة
                </button>
              </div>
              <nav className="-mx-1 flex gap-3 overflow-x-auto pb-1 text-[11px] text-[#d8c09a] scrollbar-none md:hidden">
                <a href="#" className="shrink-0 rounded-full border border-[#bc9a6a]/35 bg-black/30 px-3 py-2 transition hover:text-[#f4ddba]">الرئيسية</a>
                <a href="#" className="shrink-0 rounded-full border border-[#bc9a6a]/35 bg-black/30 px-3 py-2 transition hover:text-[#f4ddba]">المجموعات</a>
                <a href="#" className="shrink-0 rounded-full border border-[#bc9a6a]/35 bg-black/30 px-3 py-2 transition hover:text-[#f4ddba]">جديد</a>
                <a href="#" className="shrink-0 rounded-full border border-[#bc9a6a]/35 bg-black/30 px-3 py-2 transition hover:text-[#f4ddba]">العلامات</a>
                <a href="#" className="shrink-0 rounded-full border border-[#bc9a6a]/35 bg-black/30 px-3 py-2 transition hover:text-[#f4ddba]">الخدمات</a>
              </nav>
              <nav className="hidden items-center justify-between rounded-2xl border border-[#bc9a6a]/35 bg-black/30 px-6 py-3 text-sm text-[#d8c09a] md:flex">
                <a href="#" className="transition hover:text-[#f4ddba]">الرئيسية</a>
                <a href="#" className="transition hover:text-[#f4ddba]">المجموعات</a>
                <a href="#" className="transition hover:text-[#f4ddba]">الإصدارات الجديدة</a>
                <a href="#" className="transition hover:text-[#f4ddba]">العلامات</a>
                <a href="#" className="transition hover:text-[#f4ddba]">خدمات ما بعد البيع</a>
              </nav>
            </header>
            <div className="grid items-stretch gap-5 sm:gap-8">
              <div className="max-w-3xl space-y-4 sm:space-y-6">
                <p className="text-[10px] tracking-[0.22em] text-[#cfb181] sm:text-xs sm:tracking-[0.28em]">SWISS WATCH BOUTIQUE</p>
                <h1 className="text-2xl leading-[1.2] font-semibold text-[#f9f3e7] sm:text-4xl sm:leading-tight md:text-6xl">
                  ساعات سويسرية فاخرة
                  <br />
                  بتصميم عالمي وتجربة راقية
                </h1>
                <p className="max-w-2xl text-xs leading-6 text-[#d8c9ae] sm:text-base sm:leading-7 md:text-lg">
                  استلهمنا تجربة التصفح من أبرز دور الساعات العالمية: صور قوية، توزيع
                  نظيف، ومسار شراء واضح يضع الساعة في مركز الاهتمام.
                </p>
                <div className="flex flex-wrap gap-2 sm:gap-4">
                  <button className="rounded-full bg-[#cfb181] px-4 py-2 text-[11px] font-medium text-[#15120f] transition hover:bg-[#e5c792] sm:px-7 sm:py-3 sm:text-sm">
                    تسوق المجموعة
                  </button>
                  <button className="rounded-full border border-[#cfb181]/50 px-4 py-2 text-[11px] font-medium text-[#f2e4cb] transition hover:border-[#cfb181] sm:px-7 sm:py-3 sm:text-sm">
                    احجز موعد في المتجر
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-5 sm:space-y-6">
          <div className="flex items-end justify-between gap-3">
            <h3 className="text-xl font-semibold text-[#f8f1e5] sm:text-3xl md:text-4xl">البراندات المتوفرة</h3>
            <button
              type="button"
              onClick={() => setShowAllBrands((prev) => !prev)}
              className="rounded-full border border-[#c9a874]/60 px-4 py-1.5 text-sm text-[#c9a874] transition hover:bg-[#c9a874] hover:text-[#13110e]"
            >
              {showAllBrands ? "إخفاء" : "المزيد"}
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {visibleCollections.map((collection) => (
            <article
              key={collection.name}
              className="flex min-h-28 flex-col items-center justify-center rounded-2xl border border-[#b49467]/30 bg-gradient-to-b from-[#171717] to-[#101010] p-3 text-center shadow-[0_20px_60px_-38px_rgba(201,168,116,0.9)] transition hover:-translate-y-1 hover:border-[#c9ab7d]/70 sm:min-h-40 sm:p-6"
            >
              <Image
                src={collection.logo}
                alt={`${collection.name} logo`}
                width={84}
                height={84}
                className={`h-11 w-11 rounded-xl border border-[#b49467]/20 object-contain p-1.5 sm:h-16 sm:w-16 sm:p-2 ${collection.darkLogo ? "bg-[#121212]" : "bg-white"}`}
              />
              <h2 className="mt-2 text-[11px] font-semibold tracking-wide text-[#f8f1e4] sm:mt-4 sm:text-sm">
                {collection.name}
              </h2>
            </article>
          ))}
          </div>
        </section>

        <section className="space-y-6 sm:space-y-8">
          <div className="flex items-end justify-between gap-4">
            <h3 className="text-xl font-semibold text-[#f8f1e5] sm:text-3xl md:text-4xl">القطع المميزة</h3>
            <a href="#" className="text-sm text-[#c9a874] transition hover:text-[#f3d09e]">
              عرض الكل
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3">
            {featuredWatches.map((watch) => (
              <article
                key={watch.reference}
                className="group rounded-2xl border border-[#9e825b]/30 bg-gradient-to-b from-[#161616] to-[#0b0b0b] p-2.5 shadow-[0_30px_80px_-42px_rgba(201,168,116,0.9)] transition hover:-translate-y-1 sm:p-6"
              >
                <Link
                  href={`/watch/${encodeURIComponent(watch.reference)}`}
                  className="mb-3 block w-full overflow-hidden rounded-xl border border-[#b59669]/20 sm:mb-6"
                >
                  <Image
                    src={watch.image}
                    alt={watch.reference}
                    width={500}
                    height={500}
                    className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </Link>
                <h4 className="text-xs font-semibold text-[#f8f0e0] sm:text-xl">{watch.name}</h4>
                <p className="mt-1 text-[10px] text-[#ccb189] sm:mt-2 sm:text-sm">{watch.brand}</p>
                <p className="mt-1 text-[10px] text-[#9f8b6d]">{watch.reference}</p>
                <div className="mt-3 border-t border-[#ae9062]/20 pt-3 sm:mt-6 sm:flex sm:items-center sm:justify-between sm:pt-4">
                  <span className="text-[11px] font-medium text-[#f1d7ad] sm:text-lg">{watch.price}</span>
                  <button className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#c5a272]/60 px-2 py-1 text-[10px] text-[#f3dec0] transition hover:bg-[#c5a272] hover:text-[#17130f] sm:mt-0 sm:w-auto sm:px-4 sm:py-1.5 sm:text-xs">
                    <CartAddGlyph />
                    <span>عربة التسوق</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-8 rounded-3xl border border-[#a4875d]/35 bg-gradient-to-br from-[#12110f] via-[#0f0e0d] to-[#090909] p-8 md:grid-cols-2 md:p-12">
          <div className="space-y-5">
            <p className="text-xs tracking-[0.28em] text-[#be9b6a]">HERITAGE</p>
            <h5 className="text-3xl leading-tight font-semibold text-[#f7efdf]">
              إرث من الإتقان منذ 1985
            </h5>
            <p className="text-[#d4c1a0] leading-8">
              ننتقي ساعاتنا من بيوت صناعة مرموقة، ونقدم خدمة شخصية تشمل الضبط،
              التخصيص، والمتابعة بعد الشراء لضمان تجربة استثنائية بكل تفاصيلها.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[#c0a070]/35 bg-[#151310] p-5">
              <p className="text-3xl font-semibold text-[#f2ddbb]">+40</p>
              <p className="mt-2 text-sm text-[#ccb38d]">علامة عالمية</p>
            </div>
            <div className="rounded-2xl border border-[#c0a070]/35 bg-[#151310] p-5">
              <p className="text-3xl font-semibold text-[#f2ddbb]">98%</p>
              <p className="mt-2 text-sm text-[#ccb38d]">رضا العملاء</p>
            </div>
            <div className="rounded-2xl border border-[#c0a070]/35 bg-[#151310] p-5">
              <p className="text-3xl font-semibold text-[#f2ddbb]">24H</p>
              <p className="mt-2 text-sm text-[#ccb38d]">تجهيز الطلبات</p>
            </div>
            <div className="rounded-2xl border border-[#c0a070]/35 bg-[#151310] p-5">
              <p className="text-3xl font-semibold text-[#f2ddbb]">2Y</p>
              <p className="mt-2 text-sm text-[#ccb38d]">ضمان شامل</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#a78b63]/30 py-8">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm text-[#baa178] md:flex-row md:px-10 lg:px-16">
          <div className="flex items-center gap-3">
            <Image
              src="/mondia-logo.png"
              alt="mondia logo"
              width={30}
              height={30}
              className="rounded-full border border-[#c7aa7b]/50"
            />
            <p>© 2026 mondia. جميع الحقوق محفوظة.</p>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#e5cb9e]">
              انستغرام
            </a>
            <a href="#" className="hover:text-[#e5cb9e]">
              واتساب
            </a>
            <a href="#" className="hover:text-[#e5cb9e]">
              تواصل معنا
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
