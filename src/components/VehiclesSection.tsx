import { Users, Fuel, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import dzire from "@/assets/dzire.png";
import ertiga from "@/assets/ertiga.png";
import innova from "@/assets/innova.png";
import crysta from "@/assets/crysta.png";
import tempo from "@/assets/tempo.png";

const vehicles = [
  { img: dzire, name: "Swift Dzire", seats: "4+1", price: "₹13/km", fuel: "AC" },
  { img: ertiga, name: "Maruti Ertiga", seats: "6+1", price: "₹16/km", fuel: "AC" },
  { img: innova, name: "Toyota Innova", seats: "7+1", price: "₹18/km", fuel: "AC" },
  { img: crysta, name: "Innova Crysta", seats: "6+1", price: "₹21/km", fuel: "AC" },
  { img: tempo, name: "Tempo Traveller", seats: "12", price: "₹26/km", fuel: "AC" },
];

const VehiclesSection = () => (
  <section id="vehicles" className="section-padding bg-background">
    <div className="container mx-auto text-center">
      <p className="text-secondary font-heading font-semibold text-sm tracking-widest uppercase mb-3">Our Fleet</p>
      <h2 className="section-title mb-4">Our Special Cabs</h2>
      <p className="section-subtitle mb-16">Choose from our well-maintained fleet — comfort and safety guaranteed.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {vehicles.map((v) => (
          <div key={v.name} className="glass-card overflow-hidden group hover:shadow-[var(--shadow-elevated)] transition-all duration-300 hover:-translate-y-2">
            <div className="relative h-48 overflow-hidden bg-muted/30 flex items-center justify-center p-4">
              <img src={v.img} alt={v.name} loading="lazy" className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-5">
              <h3 className="font-heading font-semibold text-lg text-foreground mb-1">{v.name}</h3>
              <p className="text-secondary font-heading font-bold text-xl mb-4">{v.price}</p>
              <div className="flex justify-between text-xs text-muted-foreground mb-5 border-t border-border pt-3">
                <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{v.seats} Seater</span>
                <span className="flex items-center gap-1"><Fuel className="w-3.5 h-3.5" />{v.fuel}</span>
              </div>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-heading rounded-full" asChild>
                <a href="tel:+916303399499">
                  <Phone className="w-4 h-4 mr-1" /> Book Now
                </a>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default VehiclesSection;
