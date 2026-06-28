import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function FounderSection() {
  return (
    <section className="relative w-full py-16 md:py-24 overflow-hidden border-y bg-background">
      {/* Background Image: A subtle, out-of-focus library/study space */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.pexels.com/photos/256455/pexels-photo-256455.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80"
          alt="Classroom Background"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/95 to-background/50" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="flex flex-col-reverse md:flex-row items-center gap-10 lg:gap-16">
          
          {/* Text Content */}
          <div className="w-full md:w-1/2 space-y-6">
            <Badge variant="secondary" className="text-sm px-3 py-1">
              Meet the Founder
            </Badge>
            
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground">
              Rahul Sharma
            </h2>
            
            <p className="text-lg md:text-xl font-medium text-primary">
              B.Tech IIT Kanpur | 10+ Years Mentoring JEE/NEET Aspirants
            </p>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                "Education is not just about clearing exams; it's about building a temperament for problem-solving."
              </p>
              <p>
                After witnessing the struggles of countless students, Rahul founded this institute to bridge the gap between hard work and the right strategy. With a deep focus on conceptual clarity and rigorous testing, he has successfully guided over 500+ students to top NITs, IITs, and medical colleges across India.
              </p>
            </div>

            <div className="pt-4 flex gap-4">
              <Button size="lg" className="shadow-lg">
                View Teaching Methodology
              </Button>
            </div>
          </div>

          {/* Image Content: Professional portrait */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <div className="relative w-72 h-72 md:w-100 md:h-100 rounded-2xl overflow-hidden shadow-2xl ring-4 ring-primary/20 bg-muted">
              <Image
                src="https://images.pexels.com/photos/3184611/pexels-photo-3184611.jpeg?auto=compress&cs=tinysrgb&w=800&q=80"
                alt="Rahul Sharma - Founder"
                fill
                sizes="(max-width: 768px) 288px, 400px"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}