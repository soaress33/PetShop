import Image from "next/image";

import Header from "@/components/header";
import Hero from "@/components/hero";

import Services from "@/components/servicos";
import Products from "@/components/produtos";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="flex flex-col  justify-center ">
             <Header />
            <Hero />
            <Services />
            <Products />
            <Footer />
    </div>
  );
}
