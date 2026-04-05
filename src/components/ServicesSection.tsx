import { Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { servicesData } from "@/data/services";

const ServicesSection = () => (
  <section id="services" className="section-padding bg-background">
    <div className="container mx-auto text-center">
      <p className="text-secondary font-heading font-semibold text-sm tracking-widest uppercase mb-3">What We Offer</p>
      <h2 className="section-title mb-4">Our Special Cabs For</h2>
      <p className="section-subtitle mb-16">Comfortable and affordable taxi services to popular pilgrimage & tourist destinations.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {servicesData.map((r) => (
          <div key={r.slug} className="group rounded-2xl overflow-hidden bg-card shadow-md hover:shadow-[var(--shadow-elevated)] transition-all duration-300 hover:-translate-y-2">
            <div className="relative h-52 overflow-hidden">
              <img src={r.img} alt={r.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="p-5 text-left flex flex-col h-[calc(100%-13rem)]">
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{r.name}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-grow">{r.desc}</p>
              <Button size="sm" className="bg-red-600 text-white hover:bg-red-700 font-heading mt-auto" asChild>
                <Link to={`/service/${r.slug}`}>
                  <Navigation className="w-4 h-4 mr-1" /> Explore
                </Link>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;