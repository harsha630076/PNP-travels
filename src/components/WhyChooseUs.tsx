import { ShieldCheck, Users, ThumbsUp } from "lucide-react";

const stats = [
  { icon: Users, value: "1,337+", label: "Happy Customer's" },
  { icon: ShieldCheck, value: "3+", label: "Years Driver Experience" },
  { icon: ThumbsUp, value: "27%", label: "Satisfaction Guaranty" },
];

const WhyChooseUs = () => (
  <section className="section-padding bg-primary text-primary-foreground relative overflow-hidden">
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-secondary blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-primary-foreground blur-3xl" />
    </div>
    <div className="container mx-auto text-center relative z-10">
      <p className="text-secondary font-heading font-semibold text-sm tracking-widest uppercase mb-3">Our Track Record</p>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-4">Why Choose PNP Travels?</h2>
      <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto mb-16">
        We go above and beyond to make your travel experience seamless and memorable.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center group">
            <div className="w-20 h-20 rounded-full bg-primary-foreground/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-secondary group-hover:scale-110 transition-all duration-300">
              <s.icon className="w-9 h-9 text-primary-foreground" />
            </div>
            <h3 className="font-heading font-bold text-4xl mb-2">{s.value}</h3>
            <p className="text-primary-foreground/70 text-sm">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;