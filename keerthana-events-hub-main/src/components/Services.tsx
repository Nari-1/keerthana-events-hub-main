import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Utensils, 
  Building, 
  Users, 
  Calendar, 
  Heart, 
  Briefcase,
  Phone
} from "lucide-react";

const Services = () => {
  const cateringServices = [
    { icon: Heart, title: "Weddings", description: "Make your special day memorable with our exquisite wedding catering" },
    { icon: Users, title: "Reception Parties", description: "Elegant reception catering for your celebrations" },
    { icon: Calendar, title: "Birthdays", description: "Birthday party catering that delights all ages" },
    { icon: Users, title: "Picnics", description: "Outdoor catering for picnics and gatherings" },
    { icon: Briefcase, title: "Corporate Events", description: "Professional catering for business meetings and events" },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-elegant">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-warm-brown mb-4">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From intimate gatherings to grand celebrations, we provide complete catering and event solutions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Catering Services */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-gradient-warm p-3 rounded-full">
                <Utensils className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-warm-brown">Catering Services</h3>
            </div>
            
            <div className="grid gap-4">
              {cateringServices.map((service, index) => (
                <Card key={index} className="border-golden/20 hover:shadow-warm transition-smooth">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-golden/10 p-2 rounded-lg">
                        <service.icon className="w-6 h-6 text-golden-dark" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-warm-brown mb-2">{service.title}</h4>
                        <p className="text-muted-foreground">{service.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Function Hall */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-gradient-warm p-3 rounded-full">
                <Building className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-warm-brown">Sri Sai Vedika Function Hall</h3>
            </div>
            
            <Card className="border-golden/20 hover:shadow-warm transition-smooth h-fit">
              <CardHeader>
                <CardTitle className="text-xl text-warm-brown">
                  Premium Venue for Your Events
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-cream p-4 rounded-lg">
                    <h5 className="font-semibold text-warm-brown mb-2">Capacity</h5>
                    <p className="text-muted-foreground">Large seating for grand celebrations</p>
                  </div>
                  <div className="bg-cream p-4 rounded-lg">
                    <h5 className="font-semibold text-warm-brown mb-2">Decoration</h5>
                    <p className="text-muted-foreground">Elegant setup included</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-golden rounded-full"></div>
                    <span className="text-muted-foreground">Perfect for weddings and receptions</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-golden rounded-full"></div>
                    <span className="text-muted-foreground">Professional event coordination</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-golden rounded-full"></div>
                    <span className="text-muted-foreground">Complete package with catering</span>
                  </div>
                </div>
                
                <Button 
                  variant="golden" 
                  className="w-full mt-6"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <Phone className="mr-2 w-4 h-4" />
                  Book Function Hall
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Value Proposition */}
        <div className="text-center bg-warm-brown text-white p-8 rounded-2xl">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            "We provide quality catering services at the most affordable rate"
          </h3>
          <p className="text-lg text-gray-200">
            Your trusted choice in Kasibugga – Palasa for all events, small to large
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;