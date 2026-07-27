import AboutPreview from "../../components/home/AboutPreview/AboutPreview";
import AttorneyProfile from "../../components/home/AttorneyProfile/AttorneyProfile";
import CallToAction from "../../components/home/CallToAction/CallToAction";
import Hero from "../../components/home/Hero/Hero";
import PracticeAreas from "../../components/home/PracticeAreas/PracticeAreas";
import WhyChooseUs from "../../components/home/WhyChooseUs/WhyChooseUs";
import Footer from "../../components/layout/Footer/Footer";

export default function HomePage() {
  return (
    <>
      <main>
        <Hero />
        <PracticeAreas />
        <AboutPreview />
        <WhyChooseUs />
        <AttorneyProfile />
        <CallToAction />
      </main>

      <Footer />
    </>
  );
}