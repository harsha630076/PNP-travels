import g1 from "@/assets/srisailam.jpg";
import g2 from "@/assets/yadagirigutta.webp";
import g3 from "@/assets/tirupathi.jpg";
import g4 from "@/assets/hyderabad-local.avif";
import g5 from "@/assets/pnp-logo-transparent.png";

const images = [
  { src: g1, alt: "Srisailam Temple", span: "md:col-span-2" },
  { src: g2, alt: "Yadagiri Gutta Temple", span: "" },
  { src: g3, alt: "Tirupathi Tirumala", span: "" },
  { src: g4, alt: "Hyderabad Local Sightseeing", span: "md:col-span-2" },
  { src: g5, alt: "PNP Travels", span: "md:col-span-2", isLogo: true },
];

const GallerySection = () => (
  <section id="gallery" className="section-padding bg-muted/50">
    <div className="container mx-auto text-center">
      <p className="text-secondary font-heading font-semibold text-sm tracking-widest uppercase mb-3">Memories</p>
      <h2 className="section-title mb-4">Travel Gallery</h2>
      <p className="section-subtitle mb-12">Glimpses of the beautiful destinations we cover.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((img, i) => (
          <div
            key={i}
            className={`relative overflow-hidden rounded-xl group cursor-pointer ${img.span}`}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className={`w-full h-56 md:h-64 group-hover:scale-110 transition-transform duration-500 ${
                (img as any).isLogo ? "object-contain bg-primary p-8" : "object-cover"
              }`}
            />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors duration-300 flex items-center justify-center">
              <p className="text-primary-foreground font-heading font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm">
                {img.alt}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default GallerySection;