import HeroScene from "@/components/home/HeroScene";
import type { Metadata } from "next";
//import WorldGateway from "@/components/home/WorldGateway";

export const metadata: Metadata = {
  title: { absolute: "The Harlequin — Season One: Mercy Harbor" },
  description:
    "Enter Mercy Harbor and explore The Cost of Truth, the first season of The Harlequin supernatural crime anthology.",
};

export default function HomePage() {
  return (
    <>
      <HeroScene />
      {/*<WorldGateway />*/}
    </>
  );
}
