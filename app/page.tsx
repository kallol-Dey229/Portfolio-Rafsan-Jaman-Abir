import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Contact from "@/components/Contact";
import ScrollUI from "@/components/ScrollUI";
import CommandPalette from "@/components/CommandPalette";
import RestaurantWork from "@/components/RestaurantWork";
import PersonalWork from "@/components/PersonalWork";
import BeforeAfter from "@/components/Beforeafter";
import OtherWork from "@/components/OtherWork";



export default function Home() {
  return (
    <main className="overflow-x-clip">
      <Header />
      <ScrollUI />
      <CommandPalette />
      <main>
        <Hero />
        <RestaurantWork />
        <OtherWork />
        <PersonalWork />
        <BeforeAfter />
        <About />
        <Contact />
      </main>
    </main>
  );
}