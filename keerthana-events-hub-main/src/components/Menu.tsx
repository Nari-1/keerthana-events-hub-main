import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Menu = () => {
  const menuData = {
    starters: {
      chicken: [
        { name: "Chicken Chips", price: 260 },
        { name: "Methi Chicken", price: 270, featured: true },
        { name: "Chicken Sanghai Lollypop", price: 280 },
        { name: "Chicken Wing Pop", price: 300 },
        { name: "Chicken Chitnet", price: 260 },
        { name: "Chicken Pepper", price: 260 },
        { name: "Chicken Malasiya", price: 260 },
        { name: "Chicken Maharani", price: 300, featured: true },
        { name: "Club Chicken", price: 440, featured: true },
      ],
      veg: [
        { name: "Panner 65 / Chilly", price: 230 },
        { name: "Panner Chakra / 555", price: 250 },
        { name: "Mushroom Stuffed Chilly", price: 300, featured: true },
        { name: "Mushroom BBQ", price: 260 },
        { name: "Mushroom Pops", price: 300, featured: true },
        { name: "Baby Corn Slicks", price: 250, featured: true },
        { name: "Veg Alebela", price: 200, featured: true },
      ]
    },
    mains: {
      biryanis: [
        { name: "Chicken Irani Dum Biryani", price: 250, featured: true },
        { name: "Keerthana Special Biryani", price: 400, featured: true },
        { name: "Mughlai Dum Biryani", price: 300, featured: true },
        { name: "Mutton Irani Dum Biryani", price: 400, featured: true },
        { name: "Kalmi Biryani", price: 320, featured: true },
        { name: "Mixed Biryani", price: 400 },
      ],
      curries: [
        { name: "Chicken Curry (Bone)", price: 220 },
        { name: "Chicken Hyderabadi", price: 240, featured: true },
        { name: "Kabab Masala (2pcs/4pcs)", price: "220/420" },
        { name: "Andhra Chicken", price: 260, featured: true },
        { name: "Handi Chicken", price: 260, featured: true },
        { name: "Mutton Curry", price: 300 },
        { name: "Mutton Ginger", price: 350 },
      ]
    },
    specialties: [
      { name: "Keerthanas Platter", price: 450, featured: true },
      { name: "Chicken Solapuri", price: 260 },
      { name: "Crispy Chicken Pakoda", price: 270, featured: true },
      { name: "Butter Garlic Chicken", price: 300, featured: true },
      { name: "Barle Chicken", price: 300, featured: true },
      { name: "Chicken Manchurian Noodles", price: 200, featured: true },
    ]
  };

  const MenuCard = ({ item, category }: { item: any, category: string }) => (
    <Card className="border-golden/20 hover:shadow-elegant transition-smooth">
      <CardContent className="p-4">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <h4 className="font-semibold text-warm-brown mb-1">{item.name}</h4>
            {item.featured && (
              <Badge className="bg-gradient-warm text-white border-0 mb-2">
                Special
              </Badge>
            )}
          </div>
          <div className="text-right">
            <span className="text-xl font-bold text-golden-dark">₹{item.price}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <section id="menu" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-warm-brown mb-4">
            Our Menu
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Authentic Indian cuisine crafted with love and the finest ingredients
          </p>
        </div>

        <Tabs defaultValue="starters" className="w-full">
          <TabsList className="grid grid-cols-3 w-full max-w-md mx-auto mb-12">
            <TabsTrigger value="starters" className="text-sm">Starters</TabsTrigger>
            <TabsTrigger value="mains" className="text-sm">Main Course</TabsTrigger>
            <TabsTrigger value="specialties" className="text-sm">Specialties</TabsTrigger>
          </TabsList>

          <TabsContent value="starters">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-warm-brown mb-6 flex items-center gap-2">
                  <span className="w-3 h-3 bg-spice-orange rounded-full"></span>
                  Chicken Starters
                </h3>
                <div className="grid gap-3">
                  {menuData.starters.chicken.map((item, index) => (
                    <MenuCard key={index} item={item} category="chicken" />
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-warm-brown mb-6 flex items-center gap-2">
                  <span className="w-3 h-3 bg-accent rounded-full"></span>
                  Veg Starters
                </h3>
                <div className="grid gap-3">
                  {menuData.starters.veg.map((item, index) => (
                    <MenuCard key={index} item={item} category="veg" />
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="mains">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-warm-brown mb-6 flex items-center gap-2">
                  <span className="w-3 h-3 bg-golden rounded-full"></span>
                  Biryanis
                </h3>
                <div className="grid gap-3">
                  {menuData.mains.biryanis.map((item, index) => (
                    <MenuCard key={index} item={item} category="biryani" />
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-warm-brown mb-6 flex items-center gap-2">
                  <span className="w-3 h-3 bg-spice-orange rounded-full"></span>
                  Curries & Gravies
                </h3>
                <div className="grid gap-3">
                  {menuData.mains.curries.map((item, index) => (
                    <MenuCard key={index} item={item} category="curry" />
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="specialties">
            <div className="max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-warm-brown mb-6 text-center">
                Keerthana's Signature Dishes
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {menuData.specialties.map((item, index) => (
                  <MenuCard key={index} item={item} category="specialty" />
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="text-center mt-12 p-6 bg-cream rounded-xl">
          <p className="text-muted-foreground mb-2">
            <strong>Note:</strong> Any item order will take 20 minutes
          </p>
          <p className="text-muted-foreground">
            Running order will take 20 minutes
          </p>
        </div>
      </div>
    </section>
  );
};

export default Menu;