import Image from "next/image";
import Navbar from "./_component/Navbar";
import Hero from "./_component/Hero";
import Services from "./_component/Services";
import Footer from "./_component/Footer";
import ProductCategories from "./_component/ProductCategories";
import AboutSection from "./_component/AboutSection";
import Divider from "./_component/Divider";
import BrandSection from "./_component/BrandSection";

export default function Home() {
  return (
    <main className="bg-[#0a1a14]] min-h-screen">
    <Navbar/>

    <div className="w-full mx-auto px-5">
    <Hero/>
    <ProductCategories/>
    <Divider/>
    <AboutSection/>
    <BrandSection/>
    </div>
    <Footer/>
    </main>
    
  );
}
