import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const BookingSection = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", phone: "", date: "", pickup: "", drop: "", vehicle: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi! I'd like to book a cab.%0AName: ${form.name}%0APhone: ${form.phone}%0ADate: ${form.date}%0APickup: ${form.pickup}%0ADrop: ${form.drop}%0AVehicle: ${form.vehicle}`;
    window.open(`https://wa.me/916303399499?text=${message}`, "_blank");
    toast({ title: "Redirecting to WhatsApp! 🎉", description: "Complete your booking via WhatsApp." });
    setForm({ name: "", phone: "", date: "", pickup: "", drop: "", vehicle: "" });
  };

  return (
    <section id="booking" className="section-padding bg-background">
      <div className="container mx-auto max-w-3xl text-center">
        <p className="text-secondary font-heading font-semibold text-sm tracking-widest uppercase mb-3">Get Started</p>
        <h2 className="section-title mb-4">Book Now & Save Big</h2>
        <p className="section-subtitle mb-12">Travel smarter with PNP Travels and enjoy peace of mind on every kilometer.</p>

        <form onSubmit={handleSubmit} className="glass-card p-8 md:p-10 text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block font-heading">Full Name</label>
              <Input placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="rounded-lg" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block font-heading">Phone</label>
              <Input type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required className="rounded-lg" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block font-heading">Travel Date</label>
              <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required className="rounded-lg" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block font-heading">Vehicle Preference</label>
              <Input placeholder="e.g., Swift Dzire, Innova" value={form.vehicle} onChange={(e) => setForm({ ...form, vehicle: e.target.value })} className="rounded-lg" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block font-heading">Pickup Location</label>
              <Input placeholder="e.g., Hyderabad" value={form.pickup} onChange={(e) => setForm({ ...form, pickup: e.target.value })} required className="rounded-lg" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block font-heading">Drop Location</label>
              <Input placeholder="e.g., Srisailam" value={form.drop} onChange={(e) => setForm({ ...form, drop: e.target.value })} required className="rounded-lg" />
            </div>
          </div>
          <Button type="submit" size="lg" className="w-full mt-8 bg-secondary text-secondary-foreground hover:bg-secondary/90 font-heading rounded-full text-base py-6">
            <Send className="w-5 h-5 mr-2" /> Book via WhatsApp
          </Button>
        </form>
      </div>
    </section>
  );
};

export default BookingSection;