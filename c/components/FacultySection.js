import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award, Star } from "lucide-react";

const faculty = [
  {
    name: "Dr. Arsh Singh",
    role: "Head of Botany",
    qualification: "Ph.D., BHU Medical",
    stats: "15k+ Students Mentored",
    image: "/faculty/arsh.jpg",
    accent: "text-emerald-500 bg-emerald-500/10",
  },
  {
    name: "Er. Vivek Verma",
    role: "Physics Specialist",
    qualification: "B.Tech, IIT Kanpur",
    stats: "AIR 12 Mentor",
    image: "/faculty/vivek.jpg",
    accent: "text-blue-500 bg-blue-500/10",
  },
  {
    name: "Ms. Neha Gupta",
    role: "Organic Chemistry",
    qualification: "M.Sc. Gold Medalist",
    stats: "99.9 percentile Specialist",
    image: "/faculty/neha.jpg",
    accent: "text-purple-500 bg-purple-500/10",
  },
];

export default function ModernFaculty() {
  return (
    <section id="faculty" className="py-24 px-6 bg-background text-foreground transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="space-y-3">
            <Badge variant="outline" className="px-4 py-1 border-primary/30 text-primary">
              The A-Team
            </Badge>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Learn from the <span className="text-primary underline decoration-primary/30 underline-offset-8">Best</span>.
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground text-lg leading-relaxed">
            Our faculty consists of IITians and Doctors who don't just teach—they inspire success.
          </p>
        </div>

        {/* Faculty Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {faculty.map((member, i) => (
            <Card 
              key={i} 
              className="group relative overflow-hidden border-none bg-secondary/30 dark:bg-secondary/10 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2"
            >
              {/* Decorative Background Gradient (Shows on Hover) */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <CardContent className="p-8 relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <Avatar className="w-24 h-24 ring-4 ring-background shadow-2xl">
                    <AvatarImage src={member.image} className="object-cover" />
                    <AvatarFallback className="text-xl font-bold bg-muted">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <Badge className={`${member.accent} border-none font-semibold px-3 py-1`}>
                    {member.role}
                  </Badge>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                      {member.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-2 text-muted-foreground">
                      <GraduationCap className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium italic">{member.qualification}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-2 pt-4">
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-background/50 dark:bg-background/20">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-semibold">{member.stats}</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-background/50 dark:bg-background/20">
                      <Award className="w-4 h-4 text-primary" />
                      <span className="text-sm font-semibold italic truncate">Rank Producer 2024-25</span>
                    </div>
                  </div>
                </div>
              </CardContent>

              {/* Bottom Accent Bar */}
              <div className="h-1.5 w-0 bg-primary group-hover:w-full transition-all duration-500" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}