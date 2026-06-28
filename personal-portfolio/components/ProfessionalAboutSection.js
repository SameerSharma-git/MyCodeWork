'use client';

import React from 'react';
import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Code2, Sparkles, MapPin, Briefcase } from "lucide-react";

const ProfessionalAboutSection = () => {
  const skills = [
    "React", "Next.js", "TypeScript", "Tailwind CSS", 
    "Node.js", "PostgreSQL", "Framer Motion", "Figma"
  ];

  return (
    <section className="relative z-100 py-24 px-6 min-h-screen mx-auto flex items-center overflow-hidden">
      {/* Background Decorative Typography */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black text-primary/[0.03] dark:text-primary/[0.02] whitespace-nowrap pointer-events-none z-0">
        DEVELOPER
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: Stylized Image Container */}
        <div className="lg:col-span-5 relative group">
          {/* Subtle glow behind the image */}
          <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full opacity-50 group-hover:opacity-70 transition-opacity duration-500" />
          
          {/* Main Image Wrapper with Offset Border Effect */}
          <div className="relative aspect-[4/5] w-full max-w-md mx-auto z-10">
            {/* The actual image */}
            <div className="absolute inset-0 rounded-[2rem] overflow-hidden border border-border/50 bg-muted/30">
              <Image 
                src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?_gl=1*x88urr*_ga*NTc4MDYxNjYzLjE3NzE0MjU0OTI.*_ga_8JE65Q40S6*czE3NzE4NTEyMzIkbzIkZzEkdDE3NzE4NTEyNDckajQ1JGwwJGgw" 
                alt="Professional portrait"
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105 grayscale-[20%] group-hover:grayscale-0"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>

            {/* Floating Glassmorphism Badge */}
            <div className="absolute -bottom-6 -right-6 lg:-right-12 bg-background/80 backdrop-blur-xl border border-border/50 shadow-2xl rounded-2xl p-5 flex items-center gap-4 hover:-translate-y-1 transition-transform duration-300">
              <div className="bg-primary/10 p-3 rounded-full text-primary">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <p className="text-2xl font-bold">3+ <span className="text-sm font-normal text-muted-foreground">Years</span></p>
                <p className="text-xs font-medium tracking-wider uppercase text-muted-foreground">Experience</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Bio & Bento Grid */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-8 lg:pl-10">
          
          {/* Header & Bio */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Sparkles className="w-4 h-4" /> Nice to meet you
            </div>
            <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight">
              I build <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/50">digital products</span> that scale.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              I am a passionate Full-Stack Developer blending technical expertise with a keen eye for design. 
              My goal is to create seamless, accessible, and high-performance web experiences that leave a lasting impression.
            </p>
          </div>

          {/* Details Bento Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            
            {/* Skills Card */}
            <Card className="bg-background/50 backdrop-blur-sm border-primary/10 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6 h-full flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-4 text-primary font-semibold">
                  <Code2 className="w-5 h-5" /> Tech Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="bg-secondary/50 hover:bg-primary/20 transition-colors">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col gap-4">
              {/* Education Card */}
              <Card className="bg-background/50 backdrop-blur-sm border-primary/10 shadow-sm flex-1">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-3 text-primary font-semibold">
                    <GraduationCap className="w-5 h-5" /> Education
                  </div>
                  <h4 className="font-bold text-base">B.S. Computer Science</h4>
                  <p className="text-sm text-muted-foreground">Tech University • Class of 2023</p>
                </CardContent>
              </Card>

              {/* Location/Availability Card */}
              <Card className="bg-primary text-primary-foreground shadow-lg flex-1 border-none relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 transition-transform group-hover:scale-150" />
                <CardContent className="p-6 flex flex-col justify-center h-full relative z-10">
                  <div className="flex items-center gap-2 mb-1 font-semibold">
                    <MapPin className="w-5 h-5" /> Available Worldwide
                  </div>
                  <p className="text-sm text-primary-foreground/80">Open to Remote Opportunities</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ProfessionalAboutSection;