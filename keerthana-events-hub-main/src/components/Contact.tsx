import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, Clock, Mail } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone Numbers",
      details: ["9014428070", "8125584815", "7396111001"],
      action: "tel:+919014428070"
    },
    {
      icon: MapPin,
      title: "Location",
      details: ["Kasibugga – Palasa", "Opp. S.R. Shopping Mall", "K.T. Road"],
      action: "https://maps.app.goo.gl/gYtBAjQFjkhvKFtLA"
    },
    {
      icon: Clock,
      title: "Service Hours",
      details: ["Available 7 Days a Week", "Advance booking recommended", "Custom timings for events"],
      action: null
    },
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-elegant">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-warm-brown mb-4">
            Contact Us
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to plan your perfect event? Get in touch with us today
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {contactInfo.map((info, index) => (
            <Card key={index} className="border-golden/20 hover:shadow-warm transition-smooth text-center">
              <CardHeader>
                <div className="bg-gradient-warm p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <info.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-warm-brown">{info.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-muted-foreground">
                      {detail}
                    </p>
                  ))}
                </div>
                {info.action && (
                  <Button 
                    variant="golden" 
                    className="mt-4"
                    onClick={() => window.open(info.action!, '_blank')}
                  >
                    {info.icon === Phone ? "Call Now" : "View Location"}
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Call to Action */}
        <div className="bg-warm-brown text-white p-8 rounded-2xl text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Book Your Event?
          </h3>
          <p className="text-lg text-gray-200 mb-6">
            Call us now for instant booking and custom menu planning
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="golden" 
              size="lg"
              className="text-lg px-8 py-4"
              onClick={() => window.open('tel:+919014428070', '_self')}
            >
              <Phone className="mr-2" />
              Call: 9014428070
            </Button>
            <Button 
              variant="cream" 
              size="lg"
              className="text-lg px-8 py-4"
              onClick={() => window.open('tel:+918125584815', '_self')}
            >
              <Phone className="mr-2" />
              Call: 8125584815
            </Button>
          </div>
        </div>

        {/* Services Note */}
        <div className="text-center mt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-golden/20">
              <CardHeader>
                <CardTitle className="text-warm-brown">Catering Services</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-muted-foreground">• Wedding & Reception Catering</p>
                <p className="text-muted-foreground">• Birthday Party Services</p>
                <p className="text-muted-foreground">• Corporate Event Catering</p>
                <p className="text-muted-foreground">• Custom Menu Planning</p>
              </CardContent>
            </Card>
            
            <Card className="border-golden/20">
              <CardHeader>
                <CardTitle className="text-warm-brown">Sri Sai Vedika Function Hall</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-muted-foreground">• Large Capacity Venue</p>
                <p className="text-muted-foreground">• Complete Decoration Setup</p>
                <p className="text-muted-foreground">• Combined Catering Packages</p>
                <p className="text-muted-foreground">• Event Coordination</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;