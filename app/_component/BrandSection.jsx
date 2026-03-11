import Image from "next/image";
import BrandLogo from "./BrandLogo";

const brands = [
  "/brands/hundai.png",
  "/brands/jeep.png",
  "/brands/audi.png",
  "/brands/nisan.png",
  "/brands/ford.png",
  "/brands/tata.png",
  "/brands/renault.png",
  "/brands/jagur.png",
  "/brands/porsche.png",
  "/brands/kia.png",
  
];

export default function TrustedBrands() {
  return (
    <section className="py-24 text-white">

      
      <div className="flex items-center justify-between max-w-6xl mx-auto mb-12 px-6 gap-10">

        <h2 className="text-2xl font-semibold">
          We are Trusted By
        </h2>


        <div className="flex items-center flex-1 gap-10">

          <Image
            src="/Star 17.png"
            alt="star"
            width={20}
            height={20}
          />

          <div className="h-[1px] flex-1 bg-gradient-to-r from-teal-400/40 to-transparent">
          <Image
          src="/Union9.png"
          alt="union"
          width={223}
          height={24.49}
           />
          </div>

        </div>

        <p className="text-sm text-gray-400 max-w-md">
          We are proud to be trusted by mechanics, retailers,
          workshops and vehicle owners who rely on our quality parts.
        </p>

      </div>
      
      <div className="max-w-6xl mx-auto px-6 bg-brand">
        <div
          className="
          grid grid-cols-5 gap-6
          p-6 rounded-2xl
          bg-white/5
          backdrop-blur-md
          border border-white/10
          "
        >

          {brands.map((logo, index) => (
            <BrandLogo key={index} logo={logo} />
          ))}

        </div>

      </div>

    </section>
  );
}