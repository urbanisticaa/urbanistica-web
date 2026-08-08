import ProcessDesktop from "./ProcessDesktop";
import ProcessMobile from "./ProcessMobile";

export default function Process() {
  return (
    <section
      id="process"
      className="scroll-mt-[80px]"
    >
      <div className="hidden lg:block">
        <ProcessDesktop />
      </div>

      <div className="block lg:hidden">
        <ProcessMobile />
      </div>
    </section>
  );
}