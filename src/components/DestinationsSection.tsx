import { Check, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const oneDayList = [
  "Mallikarjuna Swamy Temple",
  "Bramarambika Devi Temple",
  "Sakshi Ganapathi Temple",
  "Hatakeshwaram Temple",
  "Paladhara Panchadhara",
  "Dam View Point",
  "Pathala Ganga",
  "Octopus View Point",
];

const twoDayList = [
  "Mallikarjuna Swamy Temple",
  "Bramarambika Devi Temple",
  "Sakshi Ganapathi Temple",
  "Hatakeshwaram Temple",
  "Paladhara Panchadhara",
  "Jungle Safari Amrabad",
  "Pathala Ganga",
  "Ropeway & Boating",
  "Akka Mahadevi Caves",
  "Shivaji Spoorthi Kendram",
  "Chechu Laxmi Tribal Museum",
  "Mallamma Kanniru Temple",
];

const inclusions = [
  "Hyderabad to Srisailam Round Trip",
  "Tolls & Parkings",
  "AP State Permit",
  "Driver Accommodation & Beta",
];

const exclusions = [
  "Entry Fee For Tourist Attractions",
  "Lodging & Accommodation",
  "Breakfast & Lunch (any Meal)",
  "Guide Payments",
];

const DestinationsSection = () => (
  <section id="packages" className="section-padding bg-muted/50">
    <div className="container mx-auto text-center">
      <p className="text-secondary font-heading font-semibold text-sm tracking-widest uppercase mb-3">Tour Packages</p>
      <h2 className="section-title mb-4">Hyderabad to Srisailam Packages</h2>
      <p className="section-subtitle mb-16">Choose the perfect package for your pilgrimage journey.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* One Day Package */}
        <div className="glass-card p-8 text-left hover:shadow-[var(--shadow-elevated)] transition-all duration-300">
          <h3 className="font-heading font-bold text-2xl text-foreground mb-2">One Day Package</h3>
          <p className="text-muted-foreground text-sm mb-6">Visiting List</p>
          <ul className="space-y-3 mb-8">
            {oneDayList.map((item) => (
              <li key={item} className="flex items-center gap-3 text-foreground text-sm">
                <Check className="w-4 h-4 text-secondary flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-heading rounded-full" asChild>
            <a href="tel:+916303399499">
              <Phone className="w-4 h-4 mr-2" /> Book Now
            </a>
          </Button>
        </div>

        {/* Two Days Package */}
        <div className="glass-card p-8 text-left hover:shadow-[var(--shadow-elevated)] transition-all duration-300 border-2 border-secondary/30">
          <div className="inline-block bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-heading font-semibold mb-3">Popular</div>
          <h3 className="font-heading font-bold text-2xl text-foreground mb-2">Two Days Package</h3>
          <p className="text-muted-foreground text-sm mb-6">Visiting List</p>
          <ul className="space-y-3 mb-8">
            {twoDayList.map((item) => (
              <li key={item} className="flex items-center gap-3 text-foreground text-sm">
                <Check className="w-4 h-4 text-secondary flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-heading rounded-full" asChild>
            <a href="tel:+916303399499">
              <Phone className="w-4 h-4 mr-2" /> Book Now
            </a>
          </Button>
        </div>
      </div>

      {/* Inclusions & Exclusions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass-card p-8 text-left">
          <h3 className="font-heading font-bold text-xl text-foreground mb-5 flex items-center gap-2">
            <Check className="w-5 h-5 text-secondary" /> Inclusions
          </h3>
          <ul className="space-y-3">
            {inclusions.map((item) => (
              <li key={item} className="flex items-center gap-3 text-foreground text-sm">
                <Check className="w-4 h-4 text-secondary flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="glass-card p-8 text-left">
          <h3 className="font-heading font-bold text-xl text-foreground mb-5 flex items-center gap-2">
            <X className="w-5 h-5 text-destructive" /> Exclusions
          </h3>
          <ul className="space-y-3">
            {exclusions.map((item) => (
              <li key={item} className="flex items-center gap-3 text-muted-foreground text-sm">
                <X className="w-4 h-4 text-destructive flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-destructive font-medium">
            Note: Driver food not included. Customer should take care of driver food.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default DestinationsSection;
