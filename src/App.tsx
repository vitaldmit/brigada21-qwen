import Header from "./components/Header";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import Services from "./components/Services";
import Process from "./components/Process";
import WhyUs from "./components/WhyUs";
import Works from "./components/Works";
import Cta from "./components/Cta";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";
import MobileCallBar from "./components/MobileCallBar";
import { ToastProvider } from "./components/Toast";

export default function App() {
  return (
    <ToastProvider>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <Ticker />
          <Services />
          <Process />
          <WhyUs />
          <Works />
          <Cta />
          <Contacts />
        </main>
        <Footer />
        {/* Отступ под плавающей панелью звонка на смартфонах */}
        <div className="h-[74px] md:hidden" aria-hidden="true" />
        <MobileCallBar />
      </div>
    </ToastProvider>
  );
}
