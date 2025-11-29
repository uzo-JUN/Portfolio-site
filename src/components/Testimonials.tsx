import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechStart",
    content: "Working with this creative designer has been transformative for our brand. Their attention to detail and innovative approach exceeded all expectations.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Founder, DesignLab",
    content: "Exceptional talent and professionalism. The UI/UX work delivered was not only beautiful but also significantly improved our user engagement metrics.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Marketing Director",
    content: "A true creative partner who understands brand storytelling. The designs captured our vision perfectly and resonated deeply with our target audience.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-card/50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-primary font-medium mb-4 block">Testimonials</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Hear from 
            <br />
             <span className="text-gradient">Customers.</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group p-8 rounded-3xl border border-border bg-background hover:border-primary/30 transition-all duration-500 hover-lift"
            >
              {/* Quote Icon */}
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Quote className="text-primary" size={24} />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-primary text-primary" />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted-foreground leading-relaxed mb-6">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-border">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                  <span className="font-display font-bold text-foreground">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
