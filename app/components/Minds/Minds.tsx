import MindsDesktop from "./MindsDesktop";
import MindsMobile from "./MindsMobile";

export default function Minds() {
  return (
    <>
      <div className="hidden lg:block">
        <MindsDesktop />
      </div>

      <div className="block lg:hidden">
        <MindsMobile />
      </div>
    </>
  );
}