import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LocationSection() {
  // Replace with your Google Maps Embed URL
  const mapUrl = "https://www.google.com/maps/embed?pb=..."; 

  return (
    <section className="py-20 px-4 md:px-8 bg-background transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <Card className="overflow-hidden border border-border shadow-2xl bg-card">
          <CardContent className="p-0 grid md:grid-cols-2">
            
            {/* Left Side: Adaptive Content */}
            <div className="p-8 md:p-12 flex flex-col justify-center space-y-8">
              <div className="space-y-3">
                <h2 className="text-3xl font-bold tracking-tight text-foreground">
                  Visit Our Center
                </h2>
                <div className="h-1 w-20 bg-primary rounded-full" />
                <p className="text-muted-foreground leading-relaxed pt-2">
                  Ready to crack JEE/NEET? Visit us for a personalized roadmap and 
                  take a look at our state-of-the-art classrooms.
                </p>
              </div>

              <div className="space-y-6">
                {/* Address Item */}
                <div className="flex items-start gap-4 group">
                  <div className="p-3 bg-secondary rounded-xl text-primary group-hover:scale-110 transition-transform">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Address</h4>
                    <p className="text-muted-foreground text-sm">123 Education Hub, Sector 5, Kota, Rajasthan</p>
                  </div>
                </div>

                {/* Contact Item */}
                <div className="flex items-start gap-4 group">
                  <div className="p-3 bg-secondary rounded-xl text-primary group-hover:scale-110 transition-transform">
                    <Phone size={22} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Talk to Us</h4>
                    <p className="text-muted-foreground text-sm">+91 99887-76655</p>
                    <p className="text-muted-foreground text-sm">admissions@coachjee.com</p>
                  </div>
                </div>
              </div>

              <Button variant="outline" className="w-fit flex gap-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                Get Directions <ExternalLink size={16} />
              </Button>
            </div>

            {/* Right Side: The Map Container */}
            <div className="h-[450px] md:h-auto min-h-[450px] w-full relative">
              <iframe
                title="Institute Location"
                src={mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                /* Magic Trick: In dark mode, we invert the map colors slightly 
                   to prevent it from being a "white flash" on a dark site.
                */
                className="filter contrast-110 brightness-95 grayscale-[20%] 
                           hover:grayscale-0 dark:invert-[90%] dark:hue-rotate-180 
                           transition-all duration-700"
              ></iframe>
            </div>

          </CardContent>
        </Card>
      </div>
    </section>
  );
}