import NavbarDesktop from "./NavbarDesktop";
import NavbarMobile from "./NavbarMobile";

export default function Navbar() {
  return (
    <>
      <div className="hidden lg:block">
        <NavbarDesktop />
      </div>

      <div className="block lg:hidden">
        <NavbarMobile />
      </div>
    </>
  );
}