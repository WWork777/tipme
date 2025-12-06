import { Manrope } from "next/font/google";
import "./globals.css";
import  Header  from "../../components/header/header";
import Footer from "../../components/footer";
import YandexMetrika from "../../components/YandexMetrika/YandexMEtrika";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"], 
});

export const metadata = {
  icons: {
    icon:[
      {rel:'icon',url:'/favicon.svg', sizes:'any', type:'image/svg+xml'},
      {rel:'icon',url:'/favicon.ico',sizes:'any', type:'image/x-icon'},
      {rel:'icon',url:'/favicon.png',sizes:'any', type:'image/png'},
      {rel:'android-chrome',url:'/favicon-96x96.png',sizes:'96x96'},
      {rel:'android-chrome',url:'/web-app-manifest-192x192.png',sizes:'192x192'},
      {rel:'android-chrome',url:'/web-app-manifest-512x512.png',sizes:'512x512'}
    ],
    apple:[
      {rel:'apple-touch-icon',url:'/apple-touch-icon.png',sizes:'180x180'}
    ]
  },
  manifest: '/site.webmanifest.json',
  meta: [
    {name: 'yandex-verification', content: '2569f79751cd1e9f'}
  ]
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${manrope.variable}`}>
            <Header />
            {children}
            <Footer/>
            <YandexMetrika/>
      </body>
    </html>
  );
}
