import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import PortfolioItem from "../components/Portfolio/PortfolioItem";
import { projects } from "../data/projects";
import InstagramSection from "../components/Instagram/InstagramSection";
import Divider from "../components/Divider/Divider";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section
        className="
          mx-auto
          w-full
          max-w-[1450px]
          px-[20px]
          pt-[100px]
          pb-[60px]

          lg:px-8
          lg:pt-44
          lg:pb-32
        "
      >
        {/* Heading */}
        <h1
          className="
            text-center
            text-[20px]
            leading-none
            tracking-[-0.02em]
            font-normal

            md:text-[72px]

            lg:text-[64px]
            lg:tracking-[-0.03em]
          "
        >
          <span
            className="
              inline-block
              w-fit
              brand-gradient
              bg-clip-text
              text-transparent
            "
          >
            Our masterpieces
          </span>
        </h1>

        {/* Portfolio Grid */}
        <div
          className="
            mt-[20px]

            grid
            grid-cols-[124px_124px]
            justify-center
            gap-x-[12px]
            gap-y-[14px]

            md:mt-20
            md:grid-cols-2
            md:gap-x-10
            md:gap-y-12

            lg:grid-cols-3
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
        <Divider
          className="
            mt-[28px]
            lg:mt-28
          "
        />

        {/* Instagram */}
        <InstagramSection />
      </section>

      <Footer />
    </main>
  );
}