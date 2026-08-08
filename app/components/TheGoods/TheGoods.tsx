import TheGoodsDesktop from "./TheGoodsDesktop";
import TheGoodsMobile from "./TheGoodsMobile";

export default function TheGoods() {
  return (
    <section id="goods" className="scroll-mt-[80px]">
      <div className="hidden lg:block">
        <TheGoodsDesktop />
      </div>

      <div className="block lg:hidden">
        <TheGoodsMobile />
      </div>
    </section>
  );
}