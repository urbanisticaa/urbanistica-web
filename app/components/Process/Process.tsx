import ProcessDesktop from "./ProcessDesktop";
import ProcessMobile from "./ProcessMobile";

export default function Process() {
  return (
    <>
      <div className="hidden lg:block">
        <ProcessDesktop />
      </div>

      <div className="block lg:hidden">
        <ProcessMobile />
      </div>
    </>
  );
}