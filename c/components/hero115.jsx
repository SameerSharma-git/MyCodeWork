import { Wifi, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const Hero115 = ({
  icon = <Wifi className="size-6" />,
  heading = "Crack JEE & NEET with Expert Guidance",
  description = "Join the leading coaching institute for personalized learning, updated study material, and a proven track record of success.",
  button = {
    text: "Start Free Quiz",
    icon: <Zap className="ml-2 size-4" />,
    url: "/quizzes",
  },
  trustText = "Trusted by 5,000+ Students in our City",
  // This is your background image for the section
  bgImage = "/images/bg.jpg", 
  imageSrc = "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg",
  imageAlt = "Classroom environment",
  className
}) => {
  return (
    <section 
      className={cn(
        "relative overflow-hidden py-32 bg-none", 
        className
      )}
    >
      {/* Background Image Layer */}
      <div 
        className="absolute inset-0 -z-20 bg-cover scale-y-90  bg-no-repeat opacity-60"
        style={{ backgroundImage: `url(${bgImage})`, backgroundPosition: "center top" }}
      />
      <div className="container relative z-10">
        <div className="flex flex-col gap-5">
          <div className="relative flex flex-col gap-5">
            {/* Background Decorative Rings */}
            <div
              style={{ transform: "translate(-50%, -50%)" }}
              className="absolute top-1/2 left-1/2 -z-10 mx-auto size-[800px] rounded-full border border-primary/10 [mask-image:linear-gradient(to_top,transparent,transparent,white,white,white,transparent,transparent)] p-16 md:size-[1300px] md:p-32">
              <div className="size-full rounded-full border border-primary/10 p-16 md:p-32">
                <div className="size-full rounded-full border border-primary/10"></div>
              </div>
            </div>

            <span className="mx-auto flex size-16 items-center justify-center rounded-full border bg-background shadow-sm md:size-20">
              {icon}
            </span>
            <h1 className="mx-auto max-w-5xl text-center text-4xl font-bold tracking-tight text-balance md:text-6xl">
              {heading}
            </h1>
            <p className="mx-auto max-w-3xl text-center text-muted-foreground md:text-xl">
              {description}
            </p>
            <div className="flex flex-col items-center justify-center gap-3 pt-3 pb-12">
              <Button size="lg" className="px-8" asChild>
                <a href={button.url}>
                  {button.text} {button.icon}
                </a>
              </Button>
              {trustText && (
                <div className="text-sm font-medium text-muted-foreground">{trustText}</div>
              )}
            </div>
          </div>
          <img
            src={imageSrc}
            alt={imageAlt}
            className="mx-auto h-full max-h-[524px] w-full max-w-5xl rounded-2xl object-cover shadow-2xl border" />
        </div>
      </div>
    </section>
  );
};

export { Hero115 };