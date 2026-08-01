import React, { useState, useEffect } from 'react';
import { TopBar } from './components/TopBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EmergencyDiagnosticAssistant } from './components/EmergencyDiagnosticAssistant';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { HowItWorks } from './components/HowItWorks';
import { AboutSection } from './components/AboutSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ServiceAreasSection } from './components/ServiceAreasSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingButtons } from './components/FloatingButtons';
import { CostCalculator } from './components/CostCalculator';
import { PrivacyModal } from './components/PrivacyModal';
import { NotFoundView } from './components/NotFoundView';
import { AdminPanel } from './components/AdminPanel';
import { getProfileImage, fetchProfileImageFromSupabase, runSupabaseDiagnostics } from './utils/storage';

export default function App() {
  const [currentLang, setCurrentLang] = useState<'en' | 'ar'>('en');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [estimatorOpen, setEstimatorOpen] = useState<boolean>(false);
  const [adminOpen, setAdminOpen] = useState<boolean>(false);
  const [profileImg, setProfileImg] = useState<string>(getProfileImage());
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);
  const [isNotFound, setIsNotFound] = useState<boolean>(false);

  // Run automated Supabase self-test and load profile image from database on page load
  useEffect(() => {
    runSupabaseDiagnostics();
    fetchProfileImageFromSupabase().then((url) => {
      if (url) {
        setProfileImg(url);
      }
    });
  }, []);

  // Set direction on HTML root when language toggles
  useEffect(() => {
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;
  }, [currentLang]);

  // Listen for live profile image updates across the website
  useEffect(() => {
    const handleImgUpdate = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setProfileImg(customEvent.detail);
      } else {
        fetchProfileImageFromSupabase().then((url) => {
          if (url) setProfileImg(url);
        });
      }
    };
    window.addEventListener('aashir_profile_img_updated', handleImgUpdate);
    return () => window.removeEventListener('aashir_profile_img_updated', handleImgUpdate);
  }, []);

  // Handle smooth scroll navigation
  const scrollToSection = (sectionId: string) => {
    if (isNotFound) {
      setIsNotFound(false);
    }
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleLanguage = () => {
    setCurrentLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  return (
    <div className={`min-h-screen bg-[#FAFAFC] text-slate-900 font-sans selection:bg-[#0B5ED7] selection:text-white ${currentLang === 'ar' ? 'rtl' : 'ltr'}`}>
      
      {/* Top Notification Bar */}
      <TopBar
        currentLang={currentLang}
        onToggleLang={toggleLanguage}
        onOpenEstimator={() => setEstimatorOpen(true)}
      />

      {/* Sticky Main Navigation */}
      <Navbar
        currentLang={currentLang}
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenEstimator={() => setEstimatorOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
        profileImage={profileImg}
      />

      {isNotFound ? (
        <NotFoundView
          currentLang={currentLang}
          onGoHome={() => scrollToSection('home')}
        />
      ) : (
        <main>
          {/* 1. Hero Section */}
          <HeroSection
            currentLang={currentLang}
            onOpenEstimator={() => setEstimatorOpen(true)}
            onNavigateContact={() => scrollToSection('contact')}
            profileImage={profileImg}
          />

          {/* 2. Rapid Emergency Diagnostic Assistant Banner */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-8 relative z-20 mb-8">
            <EmergencyDiagnosticAssistant currentLang={currentLang} />
          </div>

          {/* 3. Services Section */}
          <ServicesSection
            currentLang={currentLang}
            onOpenEstimator={() => setEstimatorOpen(true)}
          />

          {/* 4. Why Choose Us */}
          <WhyChooseUs currentLang={currentLang} />

          {/* 5. How It Works (4-Step Repair Workflow) */}
          <HowItWorks currentLang={currentLang} />

          {/* 6. About Company & Owner */}
          <AboutSection currentLang={currentLang} profileImage={profileImg} />

          {/* 7. Masonry Project Gallery with Lightbox */}
          <GallerySection currentLang={currentLang} />

          {/* 8. Customer Testimonials */}
          <TestimonialsSection currentLang={currentLang} />

          {/* 9. Service Areas in Salalah & Dhofar */}
          <ServiceAreasSection currentLang={currentLang} />

          {/* 10. 10 SEO FAQs */}
          <FaqSection currentLang={currentLang} />

          {/* 11. Contact Form & Direct Phone Info */}
          <ContactSection currentLang={currentLang} profileImage={profileImg} />
        </main>
      )}

      {/* Footer */}
      <Footer
        currentLang={currentLang}
        onNavigate={scrollToSection}
        onOpenPrivacy={() => setLegalModalType('privacy')}
        onOpenTerms={() => setLegalModalType('terms')}
        onOpenAdmin={() => setAdminOpen(true)}
        onScrollTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />

      {/* Floating Action Buttons (WhatsApp, Call, Calculator, Top) */}
      <FloatingButtons
        currentLang={currentLang}
        onOpenEstimator={() => setEstimatorOpen(true)}
      />

      {/* Instant Online Cost Estimator Modal */}
      <CostCalculator
        currentLang={currentLang}
        isOpen={estimatorOpen}
        onClose={() => setEstimatorOpen(false)}
      />

      {/* Privacy Policy & Terms Modal */}
      <PrivacyModal
        currentLang={currentLang}
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />

      {/* Admin Panel Modal (Inquiries, Profile Photo & Security Credentials) */}
      <AdminPanel
        currentLang={currentLang}
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        onProfilePictureChanged={() => setProfileImg(getProfileImage())}
      />

    </div>
  );
}
