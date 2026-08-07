import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import PortfolioItem from "../components/Portfolio/PortfolioItem";
import { projects } from "../data/projects";
import InstagramSection from "../components/InstagramSection";
import Divider from "../components/Divider/Divider";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="max-w-[1450px] mx-auto px-8 pt-44 pb-32">
        {/* Heading */}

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

        {/* Portfolio Grid */}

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

        {/* Divider */}

        <Divider className="mt-28" />

        {/* Instagram */}

        <InstagramSection />

      </section>

      <Footer />
    </main>
  );
}