import Divider from "@/components/Divider";
import ProfessionalAboutSection from "@/components/ProfessionalAboutSection";
import { CardStack } from "@/components/skipper-ui/CardStack";
import { ScrollStroke } from "@/components/skipper-ui/ScrollStroke";
import React from "react";
import { Mail, MapPin, ArrowUpRight, Instagram, Linkedin, Github, Twitter } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function About() {
  const socials = [
    {
      name: "Instagram",
      handle: "@yourhandle",
      href: "#",
      icon: <Instagram className="h-6 w-6" />,
      // Custom gradient for Instagram on hover
      hoverClass: "hover:border-pink-500/50 hover:shadow-[0_0_30px_-10px_rgba(236,72,153,0.3)]",
      iconColor: "group-hover:text-pink-500",
    },
    {
      name: "LinkedIn",
      handle: "Your Name",
      href: "#",
      icon: <Linkedin className="h-6 w-6" />,
      hoverClass: "hover:border-blue-500/50 hover:shadow-[0_0_30px_-10px_rgba(59,130,246,0.3)]",
      iconColor: "group-hover:text-blue-500",
    },
    {
      name: "GitHub",
      handle: "username",
      href: "#",
      icon: <Github className="h-6 w-6" />,
      hoverClass: "hover:border-primary/50 hover:shadow-[0_0_30px_-10px_rgba(0,0,0,0.3)]",
      iconColor: "group-hover:text-primary",
    },
    {
      name: "Twitter",
      handle: "@yourhandle",
      href: "#",
      icon: <Twitter className="h-6 w-6" />,
      hoverClass: "hover:border-sky-400/50 hover:shadow-[0_0_30px_-10px_rgba(56,189,248,0.3)]",
      iconColor: "group-hover:text-sky-400",
    },
  ];

  return (
    <>
      <ScrollStroke>
        <div className="z-50">
          <div className="container lg:px-[4%] py-6 mt-42 mx-auto lg:mt-20">
            <Divider className="my-3" />
            <ProfessionalAboutSection />
            <Divider className="my-3" />
          </div>

          <section className="w-full max-w-5xl mx-auto pb-20 px-6">
            <div className="flex flex-col gap-5 items-start md:gap-3 mt-16 mb-10">
              <h2 className="text-5xl tracking-tight font-semibold text-foreground md:text-5xl lg:text-8xl">
                My <span className="text-primary">Socials</span>
              </h2>
              <div className="h-1 w-45 bg-primary rounded-full md:mx-0" />
              <span className="text-muted-foreground">
                Shipping Ideas Since Day One.
              </span>
            </div>

            <div className="flex flex-col lg:flex-row gap-6 p-4 max-w-7xl mx-auto">
              {/* Left Column: Big Location/Email Card */}
              <div className="flex-[1.2] space-y-4">
                <div className="group relative h-full overflow-hidden rounded-[2.5rem] border bg-card/50 backdrop-blur-sm p-10 transition-all duration-500 hover:border-primary/20">
                  {/* Decorative background glow */}
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/5 blur-3xl group-hover:bg-primary/10 transition-colors" />

                  <Badge
                    variant="outline"
                    className="mb-6 border-primary/20 bg-primary/5 text-primary px-4 py-1"
                  >
                    <span className="relative flex h-2 w-2 mr-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                    Available for projects
                  </Badge>

                  <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8 leading-tight">
                    Let&apos;s build something{" "}
                    <span className="text-muted-foreground font-serif italic font-light">
                      extraordinary
                    </span>{" "}
                    together.
                  </h2>

                  <div className="space-y-6 mt-16">
                    <div className="flex items-center gap-5 group/item">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary transition-all duration-300 group-hover/item:scale-110 group-hover/item:bg-primary group-hover/item:text-primary-foreground">
                        <Mail className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">
                          Email me
                        </p>
                        <a
                          href="mailto:hello@example.com"
                          className="text-xl font-medium hover:text-primary transition-colors"
                        >
                          hello@yourname.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-5 group/item">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary transition-all duration-300 group-hover/item:scale-110 group-hover/item:bg-primary group-hover/item:text-primary-foreground">
                        <MapPin className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">
                          Location
                        </p>
                        <p className="text-xl font-medium">San Francisco, CA</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Social Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                {socials.map((social) => (
                  <Link
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`group relative flex flex-col justify-between p-8 rounded-4xl border bg-card/50 backdrop-blur-sm transition-all duration-500 ${social.hoverClass}`}
                  >
                    <div className="flex justify-between items-start">
                      <div
                        className={`text-muted-foreground transition-all duration-300 transform group-hover:scale-110 ${social.iconColor}`}
                      >
                        {social.icon}
                      </div>
                      <div className="rounded-full bg-secondary p-2 opacity-0 -translate-y-2 translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0">
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>

                    <div className="mt-12">
                      <p className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                        {social.handle}
                      </p>
                      <p className="text-xl font-bold tracking-tight">
                        {social.name}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <Divider className={"z-100 my-5"} />

          <div className="flex flex-col gap-5 items-start md:gap-2 px-[4%] mt-16">
            <h2 className="text-5xl tracking-tight font-semibold text-foreground md:text-5xl lg:text-8xl">
              Something About <span className="text-primary">Myself</span>
            </h2>
            <div className="h-1 w-45 bg-primary rounded-full md:mx-0" />
            <span className="text-muted-foreground">
              I dont just meet requirements, I push my limits.
            </span>
          </div>
        </div>
      </ScrollStroke>
      <div className="container relative mx-auto lg:px-[4%] py-6 mt-10">
        <div className="absolute w-[200%] h-full top-0 -left-1/2 bg-[url('/images/fabric-of-squares.png')]" />
        <div className="h-980 md:h-930 overflow-clip">
          <CardStack />
        </div>
      </div>
    </>
  );
}
