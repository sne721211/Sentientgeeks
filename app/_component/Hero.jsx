

'use client'

const Hero = () => {
  return (
    <section className="relative w-full h-screen rounded-xl max-h-[600px] overflow-hidden flex items-center">

      
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/Hero.mp4" type="video/mp4" />
      </video>

      
      <div className="absolute inset-0 bg-black/50" />

      
      <div className="absolute inset-y-0 right-0 w-1/2 bg-emerald-900/20" />

     
      <div className="relative z-10 w-full flex items-center justify-between px-16 py-12">

        
        <div className="w-5/12">
          <h1 className="text-4xl font-semibold text-white leading-tight tracking-tight">
            Premium Auto <br />
            Parts for Modern <br />
            Machines
          </h1>
        </div>

        
        <div className="w-4/12 flex-col gap-6">
          <p className="text-sm text-gray-300 leading-relaxed">
            At NOIR, we deliver high-performance four-wheeler
            parts engineered for strength, durability, and precision.
          </p>

          <div className="flex items-center gap-3">
            
            <div className="flex items-center gap-2 bg-emerald-950/80 border border-emerald-700/40 text-white text-xs font-medium px-4 py-2 rounded-md">
              <span className="text-yellow-400">👑</span>
              <span>Premium-Grade Materials</span>
            </div>

            
            <div className="flex items-center gap-2 bg-emerald-950/80 border border-emerald-700/40 text-white text-xs font-medium px-4 py-2 rounded-md">
              <span className="text-emerald-400">✅</span>
              <span>Reliable & Trusted</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero