import { MapPin, Phone, Mail } from "lucide-react";
import pnpLogo from "@/assets/pnp-logo-transparent.png";

const Footer = () => (
  <footer className="relative z-10 bg-transparent border-t border-white/10 backdrop-blur-sm text-foreground">
    <div className="container mx-auto section-padding pb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        <div>
          <img src={pnpLogo} alt="PNP Travels" className="h-20 w-auto mb-6" loading="lazy" style={{ filter: "brightness(0) invert(1)" }} />
          <p className="text-muted-foreground text-sm leading-relaxed">
            Your trusted partner for reliable and affordable cab services from Hyderabad to Srisailam and other popular pilgrimage destinations.
          </p>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-lg mb-4 text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {[
              { label: "Home", href: "/#home" },
              { label: "Services", href: "/#services" },
              { label: "Packages", href: "/#packages" },
              { label: "Vehicles", href: "/#vehicles" },
              { label: "Gallery", href: "/#gallery" },
              { label: "Contact", href: "/#booking" },
            ].map((l) => (
              <li key={l.label}>
                <a href={l.href} className="hover:text-primary transition-colors">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-lg mb-4 text-white">Our Routes</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {["Hyderabad to Srisailam", "Hyderabad to Yadagiri Gutta", "Hyderabad to Tirupathi", "Secunderabad to Srisailam", "Hyderabad Local Sightseeing"].map((s) => (
              <li key={s}><span className="hover:text-primary transition-colors cursor-pointer">{s}</span></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-lg mb-4 text-white">Contact Us</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 text-primary" /> Hyderabad, Telangana, India</li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary" />
              <a href="tel:+916303399499" className="hover:text-primary transition-colors">+91 6303 399 499</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary" />
              <a href="https://wa.me/916303399499" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">WhatsApp Us</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
        <p>© 2025 PNP Travels. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-secondary transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;