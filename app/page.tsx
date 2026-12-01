import { Attendance } from "@/components/Attendance";
import { Booking } from "@/components/Booking";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MotionEngine } from "@/components/MotionEngine";
import { Process } from "@/components/Process";
import { QuoteForm } from "@/components/QuoteForm";
import { Styles } from "@/components/Styles";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="container editorial-wrap">
          <div className="editorial-frame">
            <Gallery />
            <div className="editorial-split">
              <Process />
              <Styles />
            </div>
            <Attendance />
            <QuoteForm />
            <Booking />
            <Footer />
          </div>
        </div>
      </main>
      <MotionEngine />
    </>
  );
}
