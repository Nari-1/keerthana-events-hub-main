import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, Star } from "lucide-react";
import heroImage from "@/assets/hero-catering.jpg";

// Multiple hero slides (you can add more)
const slides = [
  {
    title: "Keerthana's Catering & Events",
    subtitle: "Quality catering services at the most affordable rate",
    location: "Kasibugga – Palasa",
    image: "/hero-catering.jpg",
  },
  {
    title: "Delicious Menus for Every Occasion",
    subtitle: "From weddings to birthdays, we serve happiness",
    location: "Serving across Andhra & Odisha",
    image: "/hero-food.jpg",
  },
  {
    title: "Celebrate with Keerthana's",
    subtitle: "Events crafted with care and love",
    location: "Your Happiness, Our Responsibility",
    image: "/hero-events.jpg",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  // Auto-slide every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Slide */}
     
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-hero"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-golden text-golden" />
            ))}
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight transition-opacity duration-700">
            {slides[current].title.split(" ")[0]}
            <span className="block text-transparent bg-gradient-warm bg-clip-text">
              {slides[current].title.split(" ").slice(1).join(" ")}
            </span>
          </h1>

          <p className="text-xl md:text-2xl mb-8 text-gray-200 transition-opacity duration-700">
            {slides[current].subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button
              variant="golden"
              size="lg"
              className="text-lg px-8 py-4"
              onClick={scrollToContact}
            >
              <Phone className="mr-2" />
              Book Your Event
            </Button>
            <Button
              variant="cream"
              size="lg"
              className="text-lg px-8 py-4"
              onClick={() =>
                document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              View Menu
            </Button>
          </div>

          <div className="flex items-center justify-center gap-2 text-cream transition-opacity duration-700">
            <MapPin className="w-5 h-5" />
            <span className="text-lg">{slides[current].location}</span>
          </div>
        </div>
      </div>

      {/* Dots Indicator */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-all ${
              i === current ? "bg-golden w-6" : "bg-white/50"
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
