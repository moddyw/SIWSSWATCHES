import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { featuredWatches } from "@/data/featuredWatches";
import { CartAddGlyph } from "@/components/CartAddGlyph";

type WatchDetailsPageProps = {
  params: Promise<{ reference: string }>;
};

export default async function WatchDetailsPage({ params }: WatchDetailsPageProps) {
  const { reference } = await params;
  const decodedReference = decodeURIComponent(reference);
  const watch = featuredWatches.find((item) => item.reference === decodedReference);

  if (!watch) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#070707] text-[#f5f0e6]">
      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 md:px-10 lg:px-16">
        <Link
          href="/"
          className="inline-flex items-center rounded-full border border-[#c5a272]/60 px-4 py-1.5 text-sm text-[#e9d6b5] transition hover:bg-[#c5a272] hover:text-[#17130f]"
        >
          العودة للرئيسية
        </Link>

        <section className="mt-6 grid gap-6 rounded-3xl border border-[#9e825b]/30 bg-gradient-to-b from-[#141414] to-[#0b0b0b] p-4 sm:p-6 md:grid-cols-2 md:gap-10 md:p-8">
          <div className="overflow-hidden rounded-2xl border border-[#b59669]/20">
            <Image
              src={watch.image}
              alt={watch.name}
              width={900}
              height={900}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-4">
            <p className="text-sm tracking-[0.18em] text-[#cdb38d]">{watch.brand}</p>
            <h1 className="text-2xl font-semibold text-[#f8f0e0] sm:text-3xl">{watch.name}</h1>
            <p className="text-sm text-[#9f8b6d]">{watch.reference}</p>
            <p className="text-2xl font-medium text-[#f1d7ad]">{watch.price}</p>

            <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[#ae9062]/20 bg-black/20 p-4 text-sm text-[#dfcfb3] sm:grid-cols-2">
              <p>Movement: {watch.movement}</p>
              <p>Case Size: {watch.caseSize}</p>
              <p>Case Color: {watch.caseColor}</p>
              <p>Dial Color: {watch.dialColor}</p>
              <p>Warranty: {watch.warranty}</p>
              <p>Gender: {watch.gender}</p>
            </div>

            <button className="inline-flex items-center gap-2 rounded-full border border-[#c5a272]/60 px-5 py-2 text-sm text-[#f3dec0] transition hover:bg-[#c5a272] hover:text-[#17130f]">
              <CartAddGlyph size="md" />
              <span>أضف إلى عربة التسوق</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
