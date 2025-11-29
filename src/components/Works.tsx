import { ArrowUpRight } from "lucide-react";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const projects = [
  {
    number: "01",
    title: "STUDENTS PORTAL",
    category: "JAVASCRIPT",
    description: "A sleek portal for students.",
    image: project1,
  },
  {
    number: "02",
    title: "REAL ESTATE LANDING PAGE",
    category: "HTML5",
    description: "Modern clean interface and features.",
    image: project2,
  },
  {
    number: "03",
    title: "STUDENTS GRADES",
    category: "JAVASCRIPT",
    description: "Complete overhaul to calculate the grades of students",
    image: project3,
  },
];

const Works = () => {
  return (
    <section id="works" className="py-24">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <span className="text-primary font-medium mb-4 block">Portfolio</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-red-500">
              My Selected
              <br />
              Works
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            Explore my selection of projects that showcase my expertise and creativity.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative grid md:grid-cols-2 gap-8 p-6 md:p-8 rounded-3xl border border-border bg-card/30 hover:bg-card/60 hover:border-primary/30 transition-all duration-500 hover-lift cursor-pointer"
            >
              {/* Image */}
              <div className={`relative overflow-hidden rounded-2xl ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <span className="absolute top-4 left-4 font-display text-6xl font-bold text-foreground/10">
                  {project.number}
                </span>
              </div>

              {/* Content */}
              <div className={`flex flex-col justify-center space-y-4 ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                <span className="text-primary text-sm font-medium">{project.category}</span>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
                <div className="pt-4">
                  <a
                    href="https://github.com/uzo-JUN"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-foreground group-hover:text-primary transition-colors duration-300"
                  >
                    View Project
                    <ArrowUpRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </a>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Works;
