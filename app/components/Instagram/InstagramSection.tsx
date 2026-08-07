import InstagramDesktop from "./InstagramDesktop";
import InstagramMobile from "./InstagramMobile";

export default function InstagramSection() {
  return (
    <>
      <div className="hidden lg:block">
        <InstagramDesktop />
      </div>

      <div className="block lg:hidden">
        <InstagramMobile />
      </div>
    </>
  );
}