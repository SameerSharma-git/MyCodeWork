import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import LocationSection from "./LocationSection";
import Divider from "./Divider";
import FounderSection from "./CoFounderSection";
import FacultySection from "./FacultySection";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const About3 = ({ className, ...props }) => {
  const {
    title,
    description,
    mainImage,
    secondaryImage,
    breakout,
    achievementsTitle,
    achievementsDescription,
    achievements,
  } = { ...defaultProps, ...props };
  return (
    <section className={cn("py-15", className)}>
      <div className="c">
        <div className="mb-14 grid gap-5 text-center md:grid-cols-2 md:text-left">
          <h1 className="text-5xl font-semibold">{title}</h1>
          <p className="text-muted-foreground">{description}</p>
        </div>
        <div className="grid gap-7 lg:grid-cols-3">
          <img
            src={mainImage.src}
            alt={mainImage.alt}
            className="size-full max-h-155 rounded-xl object-cover lg:col-span-2"
          />
          <div className="flex flex-col gap-7 md:flex-row lg:flex-col">
            <div className="flex flex-col justify-between gap-6 rounded-xl bg-muted p-7 md:w-1/2 lg:w-auto">
              <img
                src={breakout.src}
                alt={breakout.alt}
                className="mr-auto h-12 dark:invert"
              />
              <div>
                <p className="mb-2 text-lg font-semibold">{breakout.title}</p>
                <p className="text-muted-foreground">{breakout.description}</p>
              </div>
              <Button variant="outline" className="mr-auto" asChild>
                <a href={breakout.buttonUrl} target="_blank">
                  {breakout.buttonText}
                </a>
              </Button>
            </div>
            <img
              src={secondaryImage.src}
              alt={secondaryImage.alt}
              className="grow basis-0 rounded-xl object-cover md:w-1/2 lg:min-h-0 lg:w-auto"
            />
          </div>
        </div>

        <Divider className="w-full mt-22 mb-12" />

        <FounderSection />

        <Divider className="w-full mt-22 mb-4" />

        <FacultySection />

        <Divider className="w-full mt-22 mb-4" />

        <LocationSection />

        <Divider className="w-full mb-22" />

        <div className="py-12 px-4">
          <div className="relative overflow-hidden rounded-3xl bg-slate-900 text-white mx-auto max-w-7xl p-8 lg:p-20 shadow-2xl">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-primary/20 blur-[80px]" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-64 w-64 rounded-full bg-blue-500/10 blur-[80px]" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
              {/* Text Content - Spans 2 columns */}
              <div className="lg:col-span-2 flex flex-col gap-5 text-center lg:text-left">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tighter bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent">
                  {achievementsTitle}
                </h2>
                <p className="max-w-md mx-auto lg:mx-0 text-slate-400 text-lg leading-relaxed">
                  {achievementsDescription}
                </p>
              </div>

              {/* Stats Grid - Spans 3 columns */}
              <div className="lg:col-span-3 grid grid-cols-2 gap-4 md:gap-8">
                {achievements.map((item, idx) => (
                  <div
                    key={idx}
                    className="group relative flex flex-col gap-2 p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300"
                  >
                    <span className="text-4xl md:text-6xl font-bold text-primary tabular-nums tracking-tight">
                      {item.value}
                    </span>
                    <p className="text-sm md:text-base font-medium text-slate-300 uppercase tracking-widest">
                      {item.label}
                    </p>
                    {/* Subtle hover underline effect */}
                    <div className="absolute bottom-0 left-6 right-6 h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Divider className="w-full my-22" />

        <div className="flex flex-col gap-9 items-center justify-center shadow-2xl pt-4 pb-8">
          <div className="flex flex-col-reverse md:flex-row gap-10 md:gap-12 justify-between items-center px-[5%] bg-center bg-blend-multiply ">
            <div className="flex flex-col justify-center gap-3 xl:w-[60%]">
              <h2 className="text-4xl md:text-5xl tracking-tight text-primary">
                Pw is Officialy a Great Place to Work !
              </h2>
              <p>
                Our team says that our culture is exceptional, and our
                certification serves as proof. Want to check out the Exciting
                world of PW?
              </p>
            </div>
            <img
              src="https://static.pw.live/5eb393ee95fab7468a79d189/GLOBAL_CMS/9c559af1-4856-4051-bec9-a8159e19862c.webp"
              height={300}
              width={200}
              alt="certified"
            />
          </div>
          <Button asChild className="md:self-end md: mr-[5%] flex items-center justify-center group w-45">
            <Link href={"/"}>Get Started <ArrowRight className="h-5 w-5 mr-2 group-hover:translate-x-2 transition-all duration-350" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export { About3 };

const defaultCompanies = [
  {
    src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/logos/company/fictional-company-logo-1.svg",
    alt: "Arc",
  },
  {
    src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/logos/company/fictional-company-logo-2.svg",
    alt: "Descript",
  },
  {
    src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/logos/company/fictional-company-logo-3.svg",
    alt: "Mercury",
  },
  {
    src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/logos/company/fictional-company-logo-4.svg",
    alt: "Ramp",
  },
  {
    src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/logos/company/fictional-company-logo-5.svg",
    alt: "Retool",
  },
  {
    src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/logos/company/fictional-company-logo-6.svg",
    alt: "Watershed",
  },
];

const defaultAchievements = [
  { label: "Companies ", value: "300+" },
  { label: "Projects Finalized", value: "800+" },
  { label: "Happy Customers", value: "99%" },
  { label: "Recognized Awards", value: "10+" },
];

const defaultProps = {
  title: "About Us",
  description:
    ".Shadcnblocks is a passionate team dedicated to creating innovative solutions that empower businesses to thrive in the digital age.",
  mainImage: {
    src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg",
    alt: "placeholder",
  },
  secondaryImage: {
    src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-2.svg",
    alt: "placeholder",
  },
  breakout: {
    src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/block-1.svg",
    alt: "logo",
    title: "Hundreds of blocks at Shadcnblocks.com",
    description:
      "Providing businesses with effective tools to improve workflows, boost efficiency, and encourage growth.",
    buttonText: "Discover more",
    buttonUrl: "https://shadcnblocks.com",
  },
  companiesTitle: "Valued by clients worldwide",
  companies: defaultCompanies,
  achievementsTitle: "Our Achievements in Numbers",
  achievementsDescription:
    "Providing businesses with effective tools to improve workflows, boost efficiency, and encourage growth.",
  achievements: defaultAchievements,
};
