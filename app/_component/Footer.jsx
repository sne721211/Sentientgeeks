import Image from 'next/image'
import React from 'react'

const Footer = () => {
  return (
    <footer className="ml-20 flex justify-between ">
        <Image
        src="/logo2.png"
        alt='logo'
        width={150}
        height={45}
        top={5500}
        left={216}
        />
        <p className="text-sm text-slate-500 mt-15 mr-20 ">Stay connected with our latest updates</p>
         
         
    </footer>
  )
}

export default Footer
