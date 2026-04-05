import { Star } from "lucide-react";

const testimonials = [
  { name: "Rajesh Kumar", role: "Hyderabad to Srisailam", stars: 5, text: "Excellent service! The driver was very professional and the car was well-maintained. Reached Srisailam comfortably and on time. Highly recommended!", avatar: "RK" },
  { name: "Priya Reddy", role: "Family Trip to Tirupathi", stars: 5, text: "Booked Innova for our family trip. Very smooth ride, affordable pricing, and the driver knew all the best routes. Will definitely book again!", avatar: "PR" },
  { name: "Suresh Babu", role: "Group Tour Yadagiri Gutta", stars: 5, text: "Organized a group trip and everything was perfect. Punctual pickup, clean vehicle, and transparent billing. Best cab service in Hyderabad!", avatar: "SB" },
];

const TestimonialsSection = () => (
  <section className="section-padding bg-muted/50">
    <div className="container mx-auto text-center">
      <p className="text-secondary font-heading font-semibold text-sm tracking-widest uppercase mb-3">Testimonials</p>
      <h2 className="section-title mb-4">What Our Travelers Say</h2>
      <p className="section-subtitle mb-16">Real stories from real travelers who journeyed with us.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t) => (
          <div key={t.name} className="glass-card p-8 text-left hover:shadow-[var(--shadow-elevated)] transition-all duration-300 hover:-translate-y-2">
            <div className="flex gap-1 mb-4">
              {Array.from({ length: t.stars }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
              ))}
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-heading font-bold text-sm">
                {t.avatar}
              </div>
              <div>
                <p className="font-heading font-semibold text-foreground">{t.name}</p>
                <p className="text-muted-foreground text-xs">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
