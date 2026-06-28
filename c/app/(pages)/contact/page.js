// app/contact/page.js
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function page() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* --- Hero Section --- */}
      <section className="bg-primary py-20 px-6 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
          Your Future Starts with a{" "}
          <span className="text-yellow-400">Conversation.</span>
        </h1>
        <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
          Have questions about JEE/NEET batches or scholarship tests? Our expert
          counselors are here to guide you to your dream medical or engineering
          college.
        </p>
      </section>

      {/* --- Contact Form & Info Section --- */}
      <section className="max-w-6xl mx-auto px-6 -mt-12 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Info Cards */}
          <div className="space-y-4">
            <Card className="border-none shadow-lg">
              <CardContent className="p-6 flex items-start space-x-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold">Call Us</h3>
                  <p className="text-sm text-muted-foreground">
                    +91 98765 43210
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-none shadow-lg">
              <CardContent className="p-6 flex items-start space-x-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold">Email Support</h3>
                  <p className="text-sm text-muted-foreground">
                    admissions@yourinstitute.com
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Contact Form */}
          <Card className="lg:col-span-2 shadow-2xl border-none">
            <CardContent className="p-8">
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Student Name</label>
                  <Input
                    placeholder="Enter full name"
                    className="bg-slate-50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Mobile Number</label>
                  <Input placeholder="+91" type="tel" className="bg-slate-50" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium">Target Exam</label>
                  <select className="w-full p-2 rounded-md border bg-slate-50 text-sm">
                    <option>JEE (Main + Advanced)</option>
                    <option>NEET (UG)</option>
                    <option>Foundation (Class 8-10)</option>
                  </select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium">Message/Query</label>
                  <Textarea
                    placeholder="How can we help you?"
                    className="bg-slate-50"
                    rows={4}
                  />
                </div>
                <Button className="md:col-span-2 w-full py-6 text-lg font-bold shadow-lg hover:scale-[1.01] transition-transform">
                  Request a Call Back
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* --- About Redirect Section --- */}
      <section className="bg-slate-900 py-16 px-6 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">
          Want to know more about our legacy?
        </h2>
        <p className="text-slate-400 mb-8">
          Discover our results, our teaching methodology, and our world-class
          faculty.
        </p>
        <Link href="/about">
          <Button
            variant="outline"
            className="text-black bg-white hover:bg-yellow-400 border-none px-8 py-6 rounded-full inline-flex items-center gap-2"
          >
            Explore About Us <ArrowRight size={18} />
          </Button>
        </Link>
      </section>
    </div>
  );
}
