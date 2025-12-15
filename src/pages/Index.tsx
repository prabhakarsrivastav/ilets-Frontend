import { Helmet } from "react-helmet-async";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import ServicesSection from "@/components/home/ServicesSection";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>one-EKA Solutions | Canadian Immigration Consulting</title>
        <meta
          name="description"
          content="Licensed RCIC immigration consulting services. Work, study, invest, and immigrate to Canada with trusted guidance from one-EKA Solutions."
        />
        <meta name="keywords" content="Canadian immigration, RCIC, work permit Canada, study permit, immigration consultant, Express Entry" />
        <link rel="canonical" href="https://one-eka.ca" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
