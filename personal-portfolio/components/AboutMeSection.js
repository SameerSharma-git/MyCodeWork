"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Laptop, Rocket, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const skills = [
  "JavaScript",
  "Next.js",
  "React",
  "Node.js",
  "Tailwind CSS",
  "TypeScript",
  "PostgreSQL",
  "Git",
];

const stats = [
  {
    icon: <Laptop className="h-5 w-5 text-primary" />,
    label: "Experience",
    value: "2+ Years",
  },
  {
    icon: <Rocket className="h-5 w-5 text-primary" />,
    label: "Projects",
    value: "15+ Completed",
  },
  {
    icon: <Code2 className="h-5 w-5 text-primary" />,
    label: "Commits",
    value: "1,200+",
  },
];

const AboutSection = ({ className }) => {
  return (
    <section
      id="about"
      className={cn("bg-background py-16 lg:py-24", className)}
    >
      <div className="container flex flex-col mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="mb-12text-start">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            About <span className="text-primary">Me</span>
          </h2>
          <div className="mt-4 h-1 w-20 bg-primary rounded-full mb-5" />
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          {/* Left Column: Biography */}
          <div className="flex flex-col gap-6 text-muted-foreground text-base md:text-lg">
            <p>
              Hello! I'm Sameer, a passionate web developer who loves building
              digital experiences that are not only highly functional but also
              visually stunning. My journey in tech started when I realized the
              power of turning ideas into interactive realities using code.
            </p>
            <p>
              I specialize in the modern JavaScript ecosystem, specifically
              focusing on{" "}
              <strong className="text-foreground font-semibold">
                React and Next.js
              </strong>
              . I care deeply about user experience, clean architecture, and
              writing maintainable code.
            </p>
            <p>
              When I'm not in front of a code editor, you can usually find me
              exploring new tech trends, contributing to open-source, or
              enjoying a good cup of coffee while sketching out my next project
              idea.
            </p>
          </div>

          {/* Right Column: Stats & Skills Card */}
          <div className="relative">
            {/* Subtle background glow to match the hero section */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary/20 to-muted blur-xl opacity-50 dark:opacity-20" />

            <Card className="relative border-border bg-card shadow-lg">
              <CardContent className="p-6 sm:p-8 flex flex-col gap-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-4 divide-x divide-border">
                  {stats.map((stat, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center justify-center gap-2 text-center pl-4 first:pl-0"
                    >
                      <div className="rounded-full bg-primary/10 p-2">
                        {stat.icon}
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-xl font-bold text-foreground">
                          {stat.value}
                        </h4>
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          {stat.label}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <hr className="border-border" />

                {/* Skills Section */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-foreground font-semibold text-lg">
                    <GraduationCap className="h-5 w-5 text-primary" />
                    <h3>Core Technologies</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="px-3 py-1 text-sm transition-colors hover:bg-primary hover:text-primary-foreground cursor-default"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Button asChild className="w-full md:w-36 mt-6 self-center md:self-end">
          <Link href="/about-me">
            Read More
            <ArrowRight className="h-5 w-5 transition-all group-hover:translate-x-2 group-hover:scale-105 hover:font-bold" />
          </Link>
        </Button>
      </div>
    </section>
  );
};

export { AboutSection };
