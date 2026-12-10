import "./globals.css";
import Header from "./Header";
import Footer from "./Footer";
import { AnimationProvider } from "./components/AnimationContext";

export const metadata = {
  title: "aux points",
  description: "Collectif multidisciplinaire dans les Basses-Laurentides",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className="overflow-hidden bg-black">
      <body className="antialiased bg-black overflow-hidden">
        <AnimationProvider>
          <div className="h-screen flex flex-col overflow-hidden bg-black">
            <Header />
            <main className="flex-1 flex items-center justify-center overflow-hidden bg-black">
              {children}
            </main>
            <Footer />
          </div>
        </AnimationProvider>
      </body>
    </html>
  );
}

