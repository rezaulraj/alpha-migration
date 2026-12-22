import HomeSection from "@/components/sections/Home";
import DualDivSection from "@/components/sections/DualDivSection";
import WhatweDo from "@/components/sections/WhatweDo";
import GrowWithus from "@/components/sections/GrowWithus";
import Seo from "@/components/seo/Seo";
import {
  INVESTOR_RELATIONS_CONTENT,
  WHO_WE_ARE_CONTENT,
} from "@/data/siteContent";

export default function Home() {
  return (
    <>
      <Seo
        title="Alpha Migrations | International Recruitment for Europe & CIS"
        description="UK recruitment agency placing skilled and semi-skilled workers from South Asia and the Gulf with employers across Europe and the CIS, from sourcing to deployment."
        path="/"
      />
      <HomeSection />
      <DualDivSection {...WHO_WE_ARE_CONTENT} />
      <WhatweDo />
      <GrowWithus />
      <DualDivSection {...INVESTOR_RELATIONS_CONTENT} />
    </>
  );
}
