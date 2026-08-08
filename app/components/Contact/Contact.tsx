import ContactDesktop from "./ContactDesktop";
import ContactMobile from "./ContactMobile";

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-[80px]"
    >
      <div className="hidden lg:block">
        <ContactDesktop />
      </div>

      <div className="block lg:hidden">
        <ContactMobile />
      </div>
    </section>
  );
}