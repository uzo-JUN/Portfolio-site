import { Plus, Minus } from "lucide-react";
import { useState } from "react";

const services = [
  {
    number: "01",
    title: "Branding Design",
    description: "Creating unique brand identities that resonate with your target audience. From logo design to complete brand guidelines, I help businesses stand out in a crowded marketplace.",
    features: ["Logo Design", "Visual Identity", "Brand Strategy"],
  },
  {
    number: "02",
    title: "UI/UX Design",
    description: "Designing intuitive and engaging user experiences that drive results. Every pixel is crafted with purpose to ensure seamless user journeys across all touchpoints.",
    features: ["User Research", "Wireframing", "Prototyping", "Usability Testing"],
  },
  {
    number: "03",
    title: "Web Development",
    description: "Building responsive, high-performance websites that look stunning on any device. Modern tech stack with clean code for optimal speed",
    features: ["React/Next.js", "Responsive Design", "Performance Optimization",],
  },
];

const Services = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="services" className="py-24 bg-card/50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-primary font-medium mb-4 block">Services</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            What I Do
          </h2>
          <p className="text-muted-foreground text-lg">
            Comprehensive design solutions tailored to elevate your brand and digital presence.
          </p>
        </div>

        {/* Services Accordion */}
        <div className="space-y-4">
          {services.map((service, index) => (
            <div
              key={index}
              className={`border border-border rounded-2xl overflow-hidden transition-all duration-500 ${
                openIndex === index ? "bg-secondary/50" : "bg-transparent"
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full flex items-center justify-between p-6 md:p-8 text-left"
              >
                <div className="flex items-center gap-6">
                  <span className="text-primary font-display text-xl font-bold">
                    {service.number}
                  </span>
                  <h3 className="font-display text-xl md:text-2xl font-semibold text-foreground">
                    {service.title}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center transition-all duration-300 hover:border-primary hover:bg-primary/10">
                  {openIndex === index ? (
                    <Minus className="text-primary" size={20} />
                  ) : (
                    <Plus className="text-foreground" size={20} />
                  )}
                </div>
              </button>

              <div
                className={`grid transition-all duration-500 ${
                  openIndex === index ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 md:px-8 pb-8">
                    <div className="pl-16 space-y-6">
                      <p className="text-muted-foreground leading-relaxed max-w-2xl">
                        {service.description}
                      </p>
                      <div className="flex flex-wrap gap-3">
                        {service.features.map((feature, featureIndex) => (
                          <span
                            key={featureIndex}
                            className="px-4 py-2 bg-background rounded-full text-sm text-foreground border border-border"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
