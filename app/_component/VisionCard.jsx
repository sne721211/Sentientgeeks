import Image from "next/image";

export default function VisionCard() {
  return (
    <div className="bg-[#0a2f2b] px-15 py-20 rounded-xl max-w-sm">
        <Image
         src="/Union6.png"
         alt="Vision Icon"
         width={26.69}
         height={26.69}
         className="bg-[#005752] rounded-full"
        />
      <h3 className="text-xl font-semibold mb-6 mt-4">
        Our Vision
      </h3>

      <p className="text-gray-400 text-sm">
        To become a leading global automotive parts marketplace by continuously expanding our catalog, improving our technology.
      </p>

    </div>
  );
}