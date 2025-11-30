import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { useEffect } from "react";

// Wrap App with favicon logic
const RootWithFavicon = () => {
  useEffect(() => {
    const favicon = document.getElementById("dynamic-favicon") as HTMLLinkElement;

    if (!favicon) return;

    const icons = ["/logo.png", "/catering.jpg"]; // your two images in public/
    let index = 0;

    const interval = setInterval(() => {
      index = (index + 1) % icons.length;
      favicon.href = icons[index];
    }, 2000); // change every 2 seconds

    return () => clearInterval(interval);
  }, []);

  return <App />;
};

createRoot(document.getElementById("root")!).render(<RootWithFavicon />);
