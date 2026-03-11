import Image from "next/image";

export default function CategoryCard({ data }) {
  return (
    <div className="flex flex-col items-center space-y-3">
      
      <div className="w-20 h-20 flex items-center gap-2 justify-center
      rounded-full bg-[#0b3b36] hover:bg-[#0f5c55] transition">

        
        <div className="w-8 h-8 rounded-full bg-[#0a3a35] flex items-center justify-center gap-10 ">
          <Image src={data.icon} alt={data.name} width={30}
           height={25}
           className="object-contain p-0.5" 
           />
        </div>
      </div>

      

      <h3 className="text-sm font-medium">
        {data.name}
      </h3>

      <p className="text-xs text-gray-400">
        {data.products} Products
      </p>
      

        {/* <Image
        src="/Group 24.png"
        alt="group"
        width={993}
        height={83.4}
        /> */}
    </div>
      

    
  );
}