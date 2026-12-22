import { defineConfig, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://review.computercenter.in",
  vite: { plugins: [tailwindcss()] },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Anek Latin",
      cssVariable: "--font-anek",
      weights: ["400 800"],
      styles: ["normal"],
      subsets: ["latin"],
    },
  ],
});
