import Image from "next/image";

export default function BrandLogo({ logo }) {
  return (
    <div
      className="
      flex items-center justify-center
      p-4 rounded-lg
      bg-white/5
      hover:bg-white/20
      transition duration-300
      "
    >

      <Image
        src={logo}
        alt="brand"
        width={25}
        height={40}
        className="opacity-70 hover:opacity-100"
      />

    </div>
  );
}