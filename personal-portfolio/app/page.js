import { ExpandOnHover } from "@/components/skipper-ui/ExpandOnHover";
import { HeroSection } from "@/components/hero47";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Testimonials from "@/components/shadcn-space/testimonial-02/page";
import Divider from "@/components/Divider";
import ContactSection from "@/components/shadcn-space/blocks/contact-01/ContactSection";
import { AboutSection } from "@/components/AboutMeSection";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="lg:px-[10%] container flex flex-col items-center justify-center mx-auto">
        <HeroSection />
        <Divider className={"mt-1 mb-18"} />
      </div>

      {/* Projects */}
      <div className="px-[4%] lg:px-[10%] container my-6 mx-auto flex flex-col">
        <div className="flex flex-col gap-5 items-start md:gap-2 mb-9">
          {/* <div className="flex items-center gap-1">
            <div className="bg-primary h-20 self-stretch w-1.5 my-1.5 rounded-md" />
          </div> */}
          <h2 className="text-5xl tracking-tight font-semibold text-foreground md:text-5xl lg:text-8xl">
            My <span className="text-primary">Projects</span>
          </h2>
          <div className="h-1 w-45 bg-primary rounded-full md:mx-0" />
          <span className="text-muted-foreground">
            Shipping Ideas Since Day One.
          </span>
        </div>
        <ExpandOnHover />
        <Button asChild className="w-50 hover:font-bold group self-end mt-4">
          <Link href={"/projects"}>
            See More
            <ArrowRight className="h-5 w-5 transition-all group-hover:translate-x-2 group-hover:scale-105" />
          </Link>
        </Button>
        <Divider className="mt-6" />
      </div>

      {/* Testimonials */}
      <div className="container mx-auto my-6 mt-4">
        <Testimonials />
        <Divider />
      </div>

      {/* ContactSection */}
      <div className="container px-[4%] mx-auto my-6">
        <ContactSection />
      </div>

      {/* About Me */}
      <div className="container mx-auto px-[4%] lg:px-[10%] my-6">
        <Divider />
        <AboutSection />
      </div>
    </>
  );
}
