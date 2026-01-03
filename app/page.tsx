import Navbar from "@/component/landing/navbar";
import Hero from "@/component/landing/hero";
import CloudBirds from "@/component/landing/cloud-birds";
import ScrollBottom from "@/component/landing/scroll-bottom";

export default function Home() {
  return (
    <div className="min-h-screen hero-gradient relative overflow-hidden mx-auto">
      <div className="max-w-7xl mx-auto">
        <Navbar />
        <Hero />
      </div>
      <CloudBirds />
      <ScrollBottom />
    </div>
  );
}
