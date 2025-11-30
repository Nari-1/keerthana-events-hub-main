import { useState } from "react";
import { X } from "lucide-react";

const MenuPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuImages = [
    "/1.jpg", "/2.jpg", "/3.jpg", "/4.jpg", "/5.jpg",
    "/6.jpg", "/7.jpg", "/8.jpg", "/9.jpg"
  ];

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 z-[100] w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-110 transition"
      >
        <img
          src="/logo.png"
          alt="Menu Logo"
          className="w-10 h-10 object-contain"
        />
      </button>

      {/* Popup / Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="relative bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            
            {/* Sticky Header with Close Button */}
            <div className="sticky top-0 bg-white flex justify-end p-3 border-b shadow-sm z-10">
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-600 hover:text-black"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Menu Images */}
            <div className="space-y-6 p-6">
              {menuImages.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`Menu ${i + 1}`}
                  className="w-full rounded-lg shadow-md"
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MenuPopup;
