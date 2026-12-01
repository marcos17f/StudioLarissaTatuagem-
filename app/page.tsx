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
        <Styles />
        <Process />
        <Gallery />
        <Attendance />
        <QuoteForm />
        <Booking />
      </main>
      <Footer />
      <MotionEngine />
    </>
  );
}
