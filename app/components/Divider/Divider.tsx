import DividerDesktop from "./DividerDesktop";
import DividerMobile from "./DividerMobile";

interface DividerProps {
  className?: string;
}

export default function Divider({ className }: DividerProps) {
  return (
    <>
      <div className="hidden lg:block">
        <DividerDesktop className={className} />
      </div>

      <div className="block lg:hidden">
        <DividerMobile className={className} />
      </div>
    </>
  );
}