import Architecture from "@/sections/Architecture";
import Components from "@/sections/Components";
import Features from "@/sections/Features";
import Hero from "@/sections/Hero";
import ProductPreview from "@/sections/ProductPreview";

export default function Home() {
  return (
    <>
      <Hero />
      <ProductPreview />
      <Features />
      <Architecture />
      <Components />
    </>
  );
}
