import { Montserrat } from "next/font/google";

export const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  // weights you actually use (important)
  weight: ["300", "400", "500", "600", "700"],
});
