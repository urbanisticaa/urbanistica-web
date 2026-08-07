import Link from "next/link";
import PortfolioItem from "../Portfolio/PortfolioItem";
import { projects } from "../../data/projects";

export default function TheGoodsDesktop() {
  return (
    <section
      id="goods"
      className="w-full max-w-7xl mx-auto px-8 pb-32"
    >
      <div className="grid grid-cols-3 gap-8">
        {projects.slice(0, 6).map((project) => (
          <PortfolioItem
            key={project.id}
            project={project}
          />
        ))}
      </div>

      <div className="flex justify-center mt-16">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-[18px] font-normal bg-clip-text text-transparent brand-gradient transition-all duration-300 hover:gap-3"
        >
          More Goodies
          <span>→</span>
        </Link>
      </div>
    </section>
  );
}