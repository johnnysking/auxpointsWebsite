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
    <html lang="fr" className="bg-black">
      <body className="min-h-dvh bg-black antialiased">
        <AnimationProvider>
          <div className="flex min-h-dvh flex-col bg-black">
            <Header />
            <main className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-black">
              {children}
            </main>
            <Footer />
          </div>
        </AnimationProvider>
      </body>
    </html>
  );
}

