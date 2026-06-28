"use client";

import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Github,
  Linkedin,
  Twitter,
  ArrowUpRight,
  Copy,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { toast } from "sonner";

export default function ContactBento() {
  const socials = [
    { icon: Github, label: "GitHub", href: "#" },
    { icon: Linkedin, label: "LinkedIn", href: "#" },
    { icon: Twitter, label: "Twitter", href: "#" },
  ];

  // Animation variants for a staggered fade-in effect
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120 } },
  };

  const CopyToClipBoard = () => {
    navigator.clipboard.writeText("hello@yourdomain.com")
    toast.info("Copied")
  };

  return (
    <section className="w-full py-12">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[minmax(180px,auto)]"
      >
        {/* BIG CARD: Direct Email / Primary CTA */}
        <motion.div variants={item} className="md:col-span-2">
          <Card className="h-full relative overflow-hidden group border-border/50 bg-secondary/10 hover:bg-secondary/20 transition-colors duration-500 p-8 flex flex-col justify-between">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
              <Mail className="w-32 h-32 rotate-12 transform group-hover:scale-110 transition-transform duration-500" />
            </div>

            <div className="z-10 space-y-2">
              <span className="text-sm font-medium tracking-wider uppercase text-muted-foreground">
                Start a conversation
              </span>
              <h3 className="text-3xl md:text-4xl font-semibold text-foreground">
                hello@yourdomain.com
              </h3>
            </div>

            <div className="z-10 flex gap-3 mt-8">
              <Button asChild className="rounded-full gap-2" size="lg">
                <a href="mailto:hello@yourdomain.com">
                  Email Me <ArrowUpRight className="w-4 h-4" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="rounded-full"
                onClick={CopyToClipBoard}
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* SMALL CARD: Location & Status */}
        <motion.div variants={item} className="md:col-span-1">
          <Card className="h-full border-border/50 bg-secondary/10 hover:bg-secondary/20 transition-colors duration-500 p-8 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div className="p-3 bg-background/50 rounded-xl backdrop-blur-sm border border-border/50">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              {/* Pulsing Status Dot */}
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span className="text-xs font-medium text-primary">
                  Available
                </span>
              </div>
            </div>

            <div className="mt-8">
              <span className="text-sm font-medium tracking-wider uppercase text-muted-foreground">
                Location
              </span>
              <p className="text-xl font-medium text-foreground mt-1">
                San Francisco, CA
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                UTC-8 (Pacific Time)
              </p>
            </div>
          </Card>
        </motion.div>

        {/* WIDE CARD: Socials */}
        <motion.div variants={item} className="md:col-span-3">
          <Card className="border-border/50 bg-secondary/10 p-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h4 className="text-lg font-semibold">Connect with me online</h4>
              <p className="text-sm text-muted-foreground">
                Find my code, thoughts, and professional history.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {socials.map((social, idx) => (
                <Button
                  key={idx}
                  className="rounded-full group hover:border-primary/50 transition-colors"
                  asChild
                >
                  <Link
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2"
                  >
                    <social.icon className="w-4 h-4" />
                    <span>{social.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-50 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </Button>
              ))}
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </section>
  );
}
