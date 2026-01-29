import {ScrollRevealSection} from "@/components/textreveal";
import { StatCard } from '@/components/statecard';
import { SlGraph } from "react-icons/sl";
import { FaTag } from "react-icons/fa";
import { FaHandshake } from "react-icons/fa";
import { Whychooseus } from '@/components/whychooseus.js';
import {Cta} from "@/components/cta"
import { Footer } from "@/components/footer";
import { TextReveal } from "@/components/TextTitleAnimation";
import AutoScrollText from "@/components/autoscrolltext";
import PartnerTicker from "@/components/PartnerTicker";
const Page = () => {

  return (
  <>
  <AutoScrollText />
  <PartnerTicker />
   {/* 2nd page */}
   <div className='h-full sm:h-full w-full flex-col  col-reverse  lg:flex-row flex lg:items-center  lg:justify-center' >
      <ScrollRevealSection 
        title="About YASTAZ"
        mainParagraph="YASTAZ is a dynamic proprietorship committed to fueling business growth and strengthening brand presence through a complete range of solutions."
        description="We specialize in creating and executing impactful strategies across Sales & Marketing, bold Advertising campaigns, seamless Event Management, and expert Consultancy. Our goal is simple - to turn your business vision into measurable success."
        buttonText="Learn More"
        buttonHref="/services"
        images={["/assets/ab1.png", "/assets/ab2.png"]}  
             />
   </div>

   {/* 3rd page */}

   <div className='flex flex-col full justify-center mt-15 items-center '>
    <div className='py-5 flex justify-center items-center flex-col gap-5 '>
      <TextReveal title={"Our Experties"}   description={"Delivering comprehensive solutions across multiple domains"}/>
    </div>
    <div className='flex flex-wrap h-full sm:justify-center gap-3'>
       <StatCard
        value="Sales and Marketing"
        title=""
        description="We craft effective strategies to grow your market share and boost revenue. From market research and lead generation to digital execution and sales funnel optimization."
        back="bg-[#D9EFD0]"
        icon={<SlGraph/>}
      />
      <StatCard
        value="Advertising"
        title=""
        description="Creating noise that matters. From creative concept to campaign launch, we develop memorable ads across digital, print, and traditional media."
        back="bg-[#AFE7F0]"
        icon={<FaTag />}
      />
      <StatCard
        value="Financial/Project Consultancy"
        title=""
        description="Our consultancy services guide businesses to make confident, data-driven decisions — helping you improve operations and achieve growth."
        back="bg-[#F9E0DF]"
        icon={<FaHandshake />}
      />
    </div>
        <div>
        <Whychooseus />
        </div>
        <div className="h-full w-full">
        <Cta />
        </div>
        <div className="w-full">
          <Footer />
        </div>

   </div>

  </>
  );
};

export default Page;