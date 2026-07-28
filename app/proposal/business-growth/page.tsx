import Hero from "@/app/components/Proposal/Hero";
import BusinessGrowth from "@/app/components/Proposal/BusinessGrowth";
import Pricing from "@/app/components/Proposal/Pricing";

export const metadata = {
  title: "Urbanistica Proposal",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ProposalPage() {
  return (
    <main className="bg-black text-white">

      <Hero />

      <BusinessGrowth />

      <Pricing />

    </main>
  );
}