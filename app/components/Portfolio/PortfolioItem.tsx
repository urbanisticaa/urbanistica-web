import PortfolioItemDesktop from "./PortfolioItemDesktop";
import PortfolioItemMobile from "./PortfolioItemMobile";
import { Project } from "../../data/projects";

interface PortfolioItemProps {
  project: Project;
}

export default function PortfolioItem(props: PortfolioItemProps) {
  return (
    <>
      <div className="hidden lg:block">
        <PortfolioItemDesktop {...props} />
      </div>

      <div className="block lg:hidden">
        <PortfolioItemMobile {...props} />
      </div>
    </>
  );
}