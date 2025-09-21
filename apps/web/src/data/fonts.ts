import { Archivo } from "next/font/google";
import localFont from "next/font/local";

export const archivo = Archivo({
  subsets: ["latin"],
  variable: "--archivo",
});

export const comicFont = localFont({
  src: "../../public/fonts/comic.ttf",
  variable: "--comic",
});

export const codePro = localFont({
  src: [
    {
      path: "../../public/fonts/CodeProBlack.woff2",
      style: "normal",
      weight: "900",
    },
    {
      path: "../../public/fonts/CodeProBold.woff2",
      style: "normal",
      weight: "bold",
    },
    {
      path: "../../public/fonts/CodeProRegular.woff2",
      style: "normal",
      weight: "normal",
    },
    {
      path: "../../public/fonts/CodeProLight.woff2",
      style: "normal",
      weight: "300",
    },
  ],
  variable: "--code-pro",
});
