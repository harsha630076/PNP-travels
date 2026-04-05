import { Phone, MapPin, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import innova from "@/assets/innova.png";
import dzire from "@/assets/dzire.png";

const HeroSection = () => (
  <section id="home" className="relative min-h-[95vh] flex items-center justify-center overflow-hidden pt-28 pb-16">
    
    {/* Global Background handles the background now, so we keep this container transparent */}
    <div className="container mx-auto px-4 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        
        {/* Left Column - Text Content */}
        <div className="text-center lg:text-left animate-slide-up max-w-2xl mx-auto lg:mx-0">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-medium text-sm mb-6 shadow-inner">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            Premium Travels in Hyderabad
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6">
            Best Taxi Service for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Srisailam</span>
          </h1>
          
          <p className="text-slate-300 text-base md:text-lg lg:text-xl mb-10 font-body leading-relaxed">
            Trusted, affordable & on-time. Reliable and comfortable cab services from Hyderabad to Srisailam and beyond. Experienced drivers, well-maintained vehicles, and timely pickups for a smooth journey.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button
              size="lg"
              className="bg-gradient-to-r from-indigo-500 to-blue-600 text-white hover:from-indigo-600 hover:to-blue-700 font-heading text-base px-8 py-6 rounded-full shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] transition-all hover:-translate-y-1"
              asChild
            >
              <a href="tel:+916303399499">
                <Phone className="w-5 h-5 mr-2" />
                Call Now For Booking
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-indigo-400/30 text-indigo-100 bg-white/5 hover:bg-white/10 font-heading text-base px-8 py-6 rounded-full backdrop-blur-sm transition-all hover:border-indigo-400/50"
              asChild
            >
              <a href="#packages">
                <MapPin className="w-5 h-5 mr-2" />
                View Packages <ChevronRight className="w-4 h-4 ml-1" />
              </a>
            </Button>
          </div>
        </div>

        {/* Right Column - Cars Images */}
        <div className="relative w-full h-[400px] lg:h-[600px] flex items-center justify-center animate-fade-in delay-200">
          {/* Subtle glowing orb behind cars */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="relative w-full max-w-[600px]">
            {/* Background vehicle (Dzire) - scaled down, partially opacity */}
            <img 
              src={dzire} 
              alt="Sedan Cab" 
              className="absolute -top-12 -right-8 w-2/3 opacity-70 blur-[1px] transform scale-x-[-1] drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-0 hidden md:block animate-float"
              style={{ animationDelay: '1s' }}
            />
            {/* Main vehicle (Innova) */}
            <img 
              src={innova} 
              alt="Premium SUV Cab" 
              className="relative z-10 w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)] transform scale-[1.15] hover:scale-[1.2] transition-transform duration-700 ease-out"
            />
          </div>
        </div>

      </div>
    </div>

    {/* Scroll indicator */}
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
      <div className="w-6 h-10 rounded-full border-2 border-slate-400/40 flex items-start justify-center p-1.5 backdrop-blur-sm">
        <div className="w-1.5 h-3 bg-indigo-400/80 rounded-full animate-bounce" />
      </div>
    </div>
  </section>
);

export default HeroSection;