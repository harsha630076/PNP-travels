import { useParams, Navigate, Link } from "react-router-dom";
import { servicesData } from "@/data/services";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Check, CheckCircle2, XCircle, MapPin, Phone, ArrowLeft } from "lucide-react";

const ServiceDetails = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/" replace />;
  }

  // Fallback to empty array if no gallery strings are defined
  const displayImages = service.gallery || []; 

  return (
    <div className="min-h-screen relative overflow-hidden bg-transparent">

      <div className="relative z-10 text-foreground">
        <Navbar />
        
        {/* Hero Section */}
        <div className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src={service.img} 
              alt={service.name} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60 pointer-events-none" />
          </div>
          <div className="container mx-auto relative z-10 px-4">
            <Link to="/" className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors backdrop-blur-sm bg-black/30 px-3 py-1.5 rounded-full text-sm font-medium border border-white/10">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back
            </Link>
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6 animate-fade-up">
                {service.name}
              </h1>
              <p className="text-white/90 text-lg max-w-2xl mx-auto animate-fade-up delay-100 mb-8">
                {service.desc}
              </p>
              <a 
                href="tel:+916303399499"
                className="inline-flex bg-red-600 text-white py-3 px-8 rounded-full font-bold justify-center items-center hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1 transform duration-200"
              >
                <Phone className="w-5 h-5 mr-2" /> Book Now
              </a>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto space-y-12">
            
            {/* Itinerary */}
            {service.oneDayItinerary && service.oneDayItinerary.length > 0 && (
              <section className="bg-card/40 backdrop-blur-md rounded-2xl p-6 md:p-8 shadow-2xl border border-white/5">
                <h3 className="text-2xl font-heading font-bold mb-6 flex items-center bg-gradient-to-r from-primary to-indigo-400 bg-clip-text text-transparent">
                  <MapPin className="text-primary mr-3 w-6 h-6" /> One Day Package Itinerary
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {service.oneDayItinerary.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="bg-indigo-500/20 text-indigo-300 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold mr-3 shrink-0 shadow-sm border border-indigo-500/30">
                        {index + 1}
                      </span>
                      <span className="text-muted-foreground font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {service.twoDayItinerary && service.twoDayItinerary.length > 0 && (
              <section className="bg-card/40 backdrop-blur-md rounded-2xl p-6 md:p-8 shadow-2xl border border-white/5">
                <h3 className="text-2xl font-heading font-bold mb-6 flex items-center bg-gradient-to-r from-primary to-indigo-400 bg-clip-text text-transparent">
                  <MapPin className="text-primary mr-3 w-6 h-6" /> Two Days Package Itinerary
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {service.twoDayItinerary.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="bg-indigo-500/20 text-indigo-300 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold mr-3 shrink-0 shadow-sm border border-indigo-500/30">
                        {index + 1}
                      </span>
                      <span className="text-muted-foreground font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {service.inclusions && service.inclusions.length > 0 && (
                <section className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-green-500/10 shadow-lg">
                  <h3 className="text-xl font-heading font-bold mb-4 flex items-center text-green-400">
                    <CheckCircle2 className="mr-2 w-5 h-5 text-green-500" /> Inclusions
                  </h3>
                  <ul className="space-y-3">
                    {service.inclusions.map((item, index) => (
                      <li key={index} className="flex items-start text-muted-foreground font-medium">
                        <Check className="w-5 h-5 mr-2 text-green-500/70 shrink-0" /> {item}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {service.exclusions && service.exclusions.length > 0 && (
                <section className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-red-500/10 shadow-lg">
                  <h3 className="text-xl font-heading font-bold mb-4 flex items-center text-red-400">
                    <XCircle className="mr-2 w-5 h-5" /> Exclusions
                  </h3>
                  <ul className="space-y-3">
                    {service.exclusions.map((item, index) => (
                      <li key={index} className="flex items-start text-muted-foreground font-medium">
                        <XCircle className="w-4 h-4 mr-2 mt-0.5 text-red-500/70 shrink-0" /> {item}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
            
            {/* Gallery Images */}
            {displayImages.length > 0 && (
              <section className="pt-8 mb-8 pb-4">
                <h3 className="text-3xl font-heading font-bold mb-8 text-center text-foreground">Glimpses of Your Journey</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                  {displayImages.map((img, idx) => (
                    <div 
                      key={idx} 
                      className={`relative rounded-2xl overflow-hidden shadow-[0px_10px_20px_-3px_rgba(0,0,0,0.3),0px_4px_6px_-2px_rgba(0,0,0,0.1)] border border-white/5 hover:shadow-2xl hover:shadow-primary/20 transform hover:-translate-y-3 transition-all duration-500 group aspect-square ${idx % 2 === 0 ? 'hover:rotate-1' : 'hover:-rotate-1'}`}
                    >
                      <img 
                        src={img} 
                        alt={`Location highlight ${idx + 1}`} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    </div>
                  ))}
                </div>
              </section>
            )}

          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default ServiceDetails;
