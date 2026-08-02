import Image from "next/image";
import Navbar from "@/components/layout/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <section
  className="relative overflow-hidden"
  style={{ minHeight: "100vh" }}
>

          <Image
            src="/hero/hero.jpg"
            alt="Saicon Tiles"
            fill
            priority
            className="object-cover scale-105 transition-transform duration-[10000ms]"
          />

          <div className="absolute inset-0 bg-black/60" />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white">

              <p className="uppercase tracking-[8px] mb-6">
                Premium Ceramic Collection
              </p>

              <h1 className="text-6xl md:text-8xl font-bold">
                SAICON TILES
              </h1>

              <p className="mt-6 text-xl">
                Premium Ceramic & Porcelain Tiles Manufacturer from India
              </p>

              <div className="mt-10 flex justify-center gap-5">

                <button className="bg-blue-900 px-8 py-4 rounded-full hover:bg-blue-800">
                  Explore Collections
                </button>

                <button className="border border-white px-8 py-4 rounded-full hover:bg-white hover:text-black">
                  Download Catalogue
                </button>

              </div>

            </div>
          </div>

        </section>
        <section className="bg-white py-24">
  <div className="mx-auto max-w-7xl px-6 lg:grid lg:grid-cols-2 lg:gap-20 items-center">

    <div>
      <p className="text-[#b99755] font-semibold uppercase tracking-[0.3em]">
        About Saicon Tiles
      </p>

      <h2 className="mt-4 text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
        Creating Beautiful Spaces with Premium Ceramic Tiles
      </h2>

      <p className="mt-8 text-lg text-gray-600 leading-8">
        Saicon Tiles is a leading ceramic wall tile manufacturer from India,
        delivering premium quality tiles for residential and commercial
        projects worldwide.
      </p>

      <p className="mt-6 text-lg text-gray-600 leading-8">
        Our modern manufacturing technology, innovative designs and strict
        quality control help us supply beautiful tiles to international
        markets.
      </p>

      <button className="mt-10 rounded-full bg-[#111111] px-8 py-4 text-white font-semibold hover:bg-[#b99755] transition">
        Learn More
      </button>
    </div>

    <div className="mt-16 lg:mt-0">
      <img
        src="/hero/hero.jpg"
        alt="Saicon Tiles"
        className="rounded-3xl shadow-2xl"
      />
    </div>

  </div>
</section>
<section className="bg-gray-50 py-24">
  <div className="mx-auto max-w-7xl px-6">

    <div className="text-center mb-16">
      <p className="text-[#b99755] font-semibold uppercase tracking-[0.3em]">
        Our Collections
      </p>

      <h2 className="mt-4 text-4xl font-bold text-gray-900">
        Premium Tile Collections
      </h2>

      <p className="mt-6 text-lg text-gray-600">
        Explore our elegant ceramic wall tile collections designed for homes,
        hotels, commercial projects and export markets.
      </p>
    </div>
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

  <div className="overflow-hidden rounded-3xl bg-white shadow-lg">
    <img
      src="/hero/hero.jpg"
      alt="Glossy Tiles"
      className="h-64 w-full object-cover"
    />
    <div className="p-6">
      <h3 className="text-2xl font-bold">Glossy Tiles</h3>
      <p className="mt-3 text-gray-600">
        Elegant glossy finish for luxury interiors.
      </p>
    </div>
  </div>

  <div className="overflow-hidden rounded-3xl bg-white shadow-lg">
    <img
      src="/hero/hero.jpg"
      alt="Matt Tiles"
      className="h-64 w-full object-cover"
    />
    <div className="p-6">
      <h3 className="text-2xl font-bold">Matt Tiles</h3>
      <p className="mt-3 text-gray-600">
        Premium matt finish with modern style.
      </p>
    </div>
  </div>

  <div className="overflow-hidden rounded-3xl bg-white shadow-lg">
    <img
      src="/hero/hero.jpg"
      alt="Elevation Tiles"
      className="h-64 w-full object-cover"
    />
    <div className="p-6">
      <h3 className="text-2xl font-bold">Elevation Tiles</h3>
      <p className="mt-3 text-gray-600">
        Beautiful wall designs for interior spaces.
      </p>
    </div>
  </div>

</div>

  </div>
</section>
      </main>
    </>
  );
}