import SmoothScroll from "@/components/SmoothScroll";
import Loader from "@/components/Loader";
import CustomCursor from "@/components/CustomCursor";
import Sculpture3D from "@/components/Sculpture3D";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TheVahan from "@/components/TheVahan";
import AavoraGlobal from "@/components/AavoraGlobal";
import WorkShowcase from "@/components/WorkShowcase";
import Expertise from "@/components/Expertise";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <Loader />
      <CustomCursor />
      <Sculpture3D />
      <Navigation />
      <main className="relative z-10 flex min-h-screen flex-col">
        <Hero />
        <About />
        <TheVahan />
        <AavoraGlobal />
        <WorkShowcase />
        <Expertise />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
