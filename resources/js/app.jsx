// resources/js/app.jsx
import React from "react";
import { createRoot } from "react-dom/client";
import { createInertiaApp } from "@inertiajs/react";
import { InertiaProgress } from "@inertiajs/progress";
import "../css/app.css"; // Tailwind + global styles

createInertiaApp({
  resolve: (name) =>
    import(`./Pages/${name}.jsx`).then((module) => module.default),
  setup({ el, App, props }) {
    const root = createRoot(el);
    root.render(<App {...props} />);
  },
});

InertiaProgress.init({ color: "#4B5563" });
