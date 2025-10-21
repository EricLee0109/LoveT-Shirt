import { Container, ContainerLg } from "@/components/common/Container"
import TitleBox from "@/components/common/TitleBox";
import BestProductsList from "@/components/ui/product/BestProductsList";
import Navbar from "../components/common/Navbar";
import { AboutUsSection } from "@/components/sections/AboutUsSection";
import { WearYourStorySection } from "@/components/sections/WearYourStorySection";
import { HeroBannerSection } from "@/components/sections/HeroBannerSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroBannerSection />
      <Container container>
        <ContainerLg className="space-y-2">
          <TitleBox title="BEST SELLING PRODUCTS" />
          <BestProductsList />
        </ContainerLg>
        <AboutUsSection />
        <ContainerLg>
          <WearYourStorySection />
        </ContainerLg>
      </Container>
    </>
  );
}
