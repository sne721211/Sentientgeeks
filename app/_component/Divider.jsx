import Image from "next/image";

export default function Divider() {
  return (
    <div className="flex items-center justify-center w-full my-16">

     
      <div className="flex-1 from-transparent via-teal-500 to-transparent opacity-40 ml-8">
        <Image
         src="/Union7.png"
         alt="line"
         height={183.4}
         width={574.78}
         
        />
      </div>

      
      <div className="mx-6 w-16 h-16 flex items-center justify-center rounded-full;
]">
        <Image
            src="/Frame 13.png"
            alt="Divider Icon"
            width={88.71}
            height={88.71}
            className="bg-divider rounded-full items-center justify-between"
        />
      </div>

      
      <div className="flex-1  from-transparent via-teal-500 to-transparent opacity-40">
        <Image
         src="/Union8.png"
         alt="line"
         height={83.4}
         width={574.78}
        />
      </div>

    </div>
  );
}