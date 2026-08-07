import ContactDesktop from "./ContactDesktop";
import ContactMobile from "./ContactMobile";

export default function Contact() {
  return (
    <>
      <div className="hidden lg:block">
        <ContactDesktop />
      </div>

      <div className="block lg:hidden">
        <ContactMobile />
      </div>
    </>
  );
}