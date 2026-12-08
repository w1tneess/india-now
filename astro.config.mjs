import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  site: "https://india.advaitachandra.in",
  output: "static",
  fonts: [
    {
      // Text face. latin-ext carries the rupee sign; only latin is preloaded (see Base.astro).
      name: "Instrument Sans",
      cssVariable: "--font-sans",
      provider: fontProviders.fontsource(),
      weights: ["400 700"],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["system-ui", "sans-serif"],
    },
    {
      // Display and figures: a warm, slightly inked serif in the spirit of block-print lettering.
      name: "Fraunces",
      cssVariable: "--font-serif",
      provider: fontProviders.fontsource(),
      weights: ["300 700"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["Georgia", "serif"],
    },
  ],
});
