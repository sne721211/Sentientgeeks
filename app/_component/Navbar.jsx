import React from 'react'
import Image from 'next/image'

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between max-w-7px mx-auto h-16 px-3 ">

      <div className="flex-1">
        <Image
          src="/logo2.png"
          alt="Logo"
          width={186}
          height={47}
        />
      </div>

      <div className="flex gap-8 justify-center flex-1 text-white text-sm font-medium tracking-wide">
        <a>HOME</a>
        <a className='text-slate-400'>PRODUCTS</a>
        <a className='text-slate-400'>PARTNER</a>
        <a className='text-slate-400'>BECOME DISTRIBUTER</a>
      </div>

      <div className="flex flex-1  justify-end">
        <Image src="/Frame 3.png" alt="Button" width={187} height={50} />
        <Image src="/Frame 4.png" alt="Button" width={187} height={50} className='bg-nav' />
      </div>

    </nav>
  )
}

export default Navbar