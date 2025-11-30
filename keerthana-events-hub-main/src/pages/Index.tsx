import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Menu from "@/components/Menu";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Services />
        <Menu />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="bg-warm-brown text-white py-10 mt-10">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-3">About Us</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              At Keerthana's Catering & Events, we provide top-notch catering services 
              for weddings, parties, and corporate events. Our mission is to deliver 
              delicious food and unforgettable experiences at the most affordable rates.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="#home" className="hover:text-white">Home</a></li>
              <li><a href="#services" className="hover:text-white">Services</a></li>
              <li><a href="#menu" className="hover:text-white">Menu</a></li>
              <li><a href="#contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-3">Contact Us</h3>
            <p className="text-gray-300 text-sm">📍Kasibugga, Palasa, Andra Pradesh, India</p>
            <p className="text-gray-300 text-sm">📞 +91 9014428070</p>
            <div className="flex justify-center md:justify-start space-x-4 mt-3">
              <a href="#" className="hover:text-white">🌐</a>
              <a href="#" className="hover:text-white">📘</a>
              <a href="#" className="hover:text-white">📸</a>
              <a href="#" className="hover:text-white">🐦</a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-600 mt-8 pt-4 text-center text-sm text-gray-400">
          © 2025 Keerthana's Catering & Events. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Index;
