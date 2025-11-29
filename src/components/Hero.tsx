import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import profileImage from "@/assets/profile.jpg";

const Hero = () => {
  const stats = [
    { value: "100%", label: "Projects Completed" },
    { value: "90%", label: "Client Satisfaction" },
    { value: "2+", label: "Years Experience" },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center pt-20 pb-16 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      
      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm text-muted-foreground">Available for freelance work</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-red-300">FRONTEND</span>
                <br />
                <span className="text-gradient">DEVELOPER</span>
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl max-w-lg leading-relaxed">
               Frontend Developer passionate about crafting responsive and interactive web applications. Skilled in React, JavaScript  modern UI frameworks, turning designs into seamless user experiences that delight and engage users.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button variant="hero" size="lg">
                View Projects
                <ArrowRight className="ml-2" size={18} />
              </Button>
  
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-8 border-t border-border/50">
              {stats.map((stat, index) => (
                <div key={index} className="space-y-1">
                  <span className="font-display text-3xl md:text-4xl font-bold text-primary">
                    {stat.value}
                  </span>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Profile */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-75" />
              
              {/* Profile image container */}
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-2 border-primary/30 animate-float">
                <img
                  src={profileImage}
                  alt="Creative Designer Profile"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-2xl px-6 py-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                    <span className="text-2xl">📚</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">FRONTEND DEV</p>
                    {/* <p className="text-sm text-muted-foreground"></p> */}
                  </div>
                </div>
              </div>
            </div>  
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
