import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import TheGoods from "./components/TheGoods/TheGoods";
import Process from "./components/Process/Process";
import Minds from "./components/Minds/Minds";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

export default function Home() {
  return (
    <main className="bg-black">
      <Navbar />

      <Hero />

      <TheGoods />

      <Process />

      <Minds />

      <Contact />

      <Footer />
    </main>
  );
}