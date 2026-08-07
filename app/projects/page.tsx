import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import PortfolioItem from "../components/Portfolio/PortfolioItem";
import { projects } from "../data/projects";
import InstagramSection from "../components/Instagram/InstagramSection";
import Divider from "../components/Divider/Divider";

export default function ProjectsPage() {
  return (
    <main className="bg-black min-h-screen">
      <Navbar />

      <section className="max-w-[1450px] mx-auto px-8 pt-44 pb-32">
        <h1
          className="
            text-center
            brand-gradient
            text-[64px]
            md:text-[72px]
            leading-none
            tracking-[-0.03em]
            pb-2
          "
        >
          Our masterpieces
        </h1>

        <div
          className="
            mt-20
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-3
            gap-x-10
            gap-y-12
          "
        >
          {projects.map((project) => (
            <PortfolioItem
              key={project.id}
              project={project}
            />
          ))}
        </div>

        <Divider className="mt-28" />

        <InstagramSection />
      </section>

      <Footer />
    </main>
  );
}