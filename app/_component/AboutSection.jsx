import Image from "next/image";
import VisionCard from "./VisionCard";

export default function AboutSection() {
  return (
    <section className="py-15 ml-10 container mx-auto px-6 grid lg:grid-cols-3 gap-12 items-center">

      {/* Left Content */}
      <div>
        <p className="text-xs bg-[#0b3b36] inline-block px-3 py-1 rounded-full">
          ABOUT US
        </p>

        <h2 className="text-3xl font-semibold mt-6 leading-snug">
          Where Smart Engineering Meets Lasting Strength for Better Drives
        </h2>

        <p className="text-gray-400 mt-4">
          With industry expertise and a customer-first approach, we provide durable products, competitive pricing, and dependable service to keep every vehicle running at its best.
        </p>

        <button className="mt-6 bg-teal-600 px-6 py-3 rounded-full">
          Preview Catalog
        </button>
      </div>

     
      <div className="flex justify-center">
        <div className="w-64 h-64 rounded-full  flex items-center justify-center">
          <Image
            src="/image1.png"
            alt="Company Logo"
            width={354}
            height={376}
          />

        </div>
      </div>

      {/* Vision Card */}
      <VisionCard />

    </section>
  );
}