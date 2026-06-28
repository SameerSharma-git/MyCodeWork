"use client";

import {
  BookOpen,
  PenTool,
  LayoutDashboard,
  MapPin,
  ArrowRight,
  Quote,
} from "lucide-react";
import { Hero115 } from "@/components/hero115";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardTitle,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Divider from "@/components/Divider";
import { GridPattern } from "@/components/ui/grid-pattern";

export default function Home() {
  const exploreItems = [
    {
      title: "Study Resources",
      description:
        "Download JEE/NEET formula sheets, previous year papers, and curated notes.",
      icon: <BookOpen className="text-blue-600" />,
      color: "bg-blue-50",
      link: "/resources",
    },
    {
      title: "Expert Blogs",
      description:
        "Latest exam strategies, time management tips, and subject-wise analysis.",
      icon: <PenTool className="text-orange-600" />,
      color: "bg-orange-50",
      link: "/blogs",
    },
    {
      title: "Interactive Quizzes",
      description:
        "Test your concepts with chapter-wise daily practice problems (DPPs).",
      icon: <LayoutDashboard className="text-green-600" />,
      color: "bg-green-50",
      link: "/quizzes",
    },
    {
      title: "Offline Classes",
      description:
        "Visit our state-of-the-art center for face-to-face mentorship and doubt clearing.",
      icon: <MapPin className="text-red-600" />,
      color: "bg-red-50",
      link: "/offline-centers",
    },
  ];

  const testimonials = {
    jee: [
      {
        name: "Aryan Sharma",
        rank: "JEE Adv AIR 452",
        text: "The mock tests here were closer to the actual JEE paper than any other institute.",
        img: "/api/placeholder/40/40",
        initials: "AS",
      },
      {
        name: "Priya Desai",
        rank: "JEE Main 99.8 %ile",
        text: "The doubt-clearing sessions at 2 AM saved my preparation. Highly dedicated faculty.",
        img: "/api/placeholder/40/40",
        initials: "PD",
      },
      {
        name: "Rahul Verma",
        rank: "NIT Trichy",
        text: "Concept clarity over rote learning is what they focus on. Best decision of my life.",
        img: "/api/placeholder/40/40",
        initials: "RV",
      },
    ],
    neet: [
      {
        name: "Sneha Patel",
        rank: "NEET Score 685",
        text: "Biology NCERT was ingrained in my brain thanks to the rigorous daily quizzes.",
        img: "/api/placeholder/40/40",
        initials: "SP",
      },
      {
        name: "Ankit Singh",
        rank: "AIIMS Delhi",
        text: "The physics faculty simplified the toughest mechanics problems. True lifesavers!",
        img: "/api/placeholder/40/40",
        initials: "AS",
      },
      {
        name: "Kavya Rao",
        rank: "NEET Score 650",
        text: "Regular counseling kept my anxiety in check. It's not just academics; they care about your mental health.",
        img: "/api/placeholder/40/40",
        initials: "KR",
      },
    ],
    foundation: [
      {
        name: "Vikram Mehta",
        rank: "Class 10th - 98%",
        text: "Building my base early made 11th grade physics feel like a breeze.",
        img: "/api/placeholder/40/40",
        initials: "VM",
      },
      {
        name: "Riya Kapoor",
        rank: "NTSE Scholar",
        text: "The foundation batch teachers are incredibly patient. They make math fun!",
        img: "/api/placeholder/40/40",
        initials: "RK",
      },
      {
        name: "Samir Khan",
        rank: "Class 8th Topper",
        text: "I look forward to coming to coaching every day. The environment is so encouraging.",
        img: "/api/placeholder/40/40",
        initials: "SK",
      },
    ],
  };

  return (
    <>
      <div><Hero115 /></div>

      <Divider />

      <section className="py-24 md:px-16">
        <div className="container px-4 mx-auto">
          <div className="flex flex-col items-center mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Explore Our Ecosystem
            </h2>
            <Divider className="w-20 mt-4 rounded-full" />
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Everything you need to ace your competitive exams, from digital
              notes to physical classroom support.
            </p>
          </div>

          <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {exploreItems.map((item, index) => (
              <Card
                key={index}
                className="group hover:shadow-lg transition-all duration-300 border-none  bg-card/50 backdrop-blur-sm shadow-sm cursor-pointer"
              >
                <CardHeader>
                  <div
                    className={cn(
                      "p-3 w-fit rounded-xl mb-2 transition-transform group-hover:scale-110",
                      item.color,
                    )}
                  >
                    {item.icon}
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-slate-600 mb-4">
                    {item.description}
                  </CardDescription>
                  <div className="flex items-center text-sm font-semibold text-primary">
                    Learn More{" "}
                    <ArrowRight className="ml-1 size-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Divider className={"mb-9"} />

      {/* Testimonials */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-start mb-12">
            <h2 className="text-4xl md:text-5xl tracking-tighter font-bold flex items-center justify-center gap-3 mb-4">
              <Quote className="h-10 w-10 text-primary" /> Hear From Our <span className="text-primary">Achievers</span>
            </h2>
            <Divider className="w-20 mt-4 rounded-full" />
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Real stories from students who trusted our process and cracked the
              toughest exams.
            </p>
          </div>

          <Tabs
            defaultValue="jee"
            className="w-full flex flex-col items-center"
          >
            <TabsList className="mb-8 grid w-full max-w-md grid-cols-3 bg-slate-200 dark:bg-slate-800">
              <TabsTrigger value="jee">JEE</TabsTrigger>
              <TabsTrigger value="neet">NEET</TabsTrigger>
              <TabsTrigger value="foundation">6th - 10th</TabsTrigger>
            </TabsList>

            {/* Map through the categories to generate TabsContent dynamically */}
            {Object.entries(testimonials).map(([category, items]) => (
              <TabsContent key={category} value={category} className="w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((testimonial, index) => (
                    <Card
                      key={index}
                      // Hover effects: subtle lift up and a glow/shadow transition
                      className="relative bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:-translate-y-2 hover:shadow-xl hover:border-blue-500/30 transition-all duration-300 ease-in-out group"
                    >
                      <CardHeader className="flex flex-col  gap-4 pb-2">
                        <Quote className="h-6 w-6 text-slate-200 dark:text-slate-800 group-hover:text-blue-100 dark:group-hover:text-blue-900 transition-colors duration-300" />

                        <p className="text-slate-600 dark:text-slate-400 italic mt-4">
                          "{testimonial.text}"
                        </p>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-row gap-2 items-center justify-start">
                          <Avatar className={"w-12 h-12"}>
                            <AvatarImage
                              src={testimonial.img}
                              alt={testimonial.name}
                            />
                            <AvatarFallback>
                              {testimonial.initials}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex flex-col">
                            <span className="font-semibold text-slate-900 dark:text-white">
                              {testimonial.name}
                            </span>
                            <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                              {testimonial.rank}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      <Divider className={"my-12"} />

      <section className="relative min-h-125 py-18 w-full flex items-center justify-center overflow-hidden bg-cover bg-center">
        <GridPattern className={"absolute top-0 w-full h-full"} />

        {/* Elevated Card Container */}
        <Card className="relative z-10 w-full max-auto container lg:mx-[10%] mx-4 overflow-hidden border-none shadow-2xl rounded-2xl bg-white/80">
          {/* Modern Blur Extremes (Left and Right Glows) */}
          <div className="absolute top-0 -left-20 w-40 h-full bg-blue-400/20 blur-[80px]" />
          <div className="absolute top-0 -right-20 w-40 h-full bg-purple-400/20 blur-[80px]" />

          <CardContent className="grid md:grid-cols-2 gap-8 p-8 md:p-12 items-center">
            {/* Left Side: Title */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
                Start Your Journey to{" "}
                <span className="text-primary">IIT & AIIMS.</span>
              </h1>
              <p className="text-slate-600 text-lg">
                Get the latest exam updates, study materials, and expert
                guidance delivered to your inbox.
              </p>
            </div>

            {/* Right Side: Lead Form */}
            <div className="p-6 rounded-xl shadow-inner bg-white/50 border border-primary">
              <form className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Full Name
                  </label>
                  <Input
                    placeholder="Enter your name"
                    className={"text-primary!"}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Phone Number
                  </label>
                  <Input
                    type="tel"
                    placeholder="+91 00000-00000"
                    className={"text-primary!"}
                  />
                </div>
                <Button className="w-full group bg-primary hover:bg-blue-700 text-white font-semibold h-11">
                  Get Free Counseling
                  <ArrowRight className="ml-1 size-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>
      </section>
    </>
  );
}
