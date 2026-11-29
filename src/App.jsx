import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MetricsSection from './components/MetricsSection';
import TrackSelector from './components/TrackSelector';
import CourseCatalog from './components/CourseCatalog';
import LiveJobRadar from './components/LiveJobRadar';
import SalaryCalculator from './components/SalaryCalculator';
import CareerBlueprint from './components/CareerBlueprint';
import DualExperienceHUD from './components/DualExperienceHUD';
import StudentStories from './components/StudentStories';
import PartnerWall from './components/PartnerWall';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import MobileBottomBar from './components/MobileBottomBar';
import SyllabusModal from './components/SyllabusModal';
import CounselingModal from './components/CounselingModal';

import { coursesData } from './data/coursesData';
import { liveJobsData } from './data/jobsData';
import { tracksData } from './data/tracksData';
import { hiringPartnersData } from './data/partnersData';
import { testimonialsData } from './data/testimonialsData';
import { faqData } from './data/faqData';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isConsultModalOpen, setIsConsultModalOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* Top Navbar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenConsultModal={() => setIsConsultModalOpen(true)}
        onSelectCourse={(course) => setSelectedCourse(course)}
        courses={coursesData}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          onOpenConsultModal={() => setIsConsultModalOpen(true)}
          darkMode={darkMode}
        />

        {/* Metrics Section */}
        <MetricsSection
          darkMode={darkMode}
        />

        {/* Specialized Career Tracks */}
        <TrackSelector
          tracks={tracksData}
          courses={coursesData}
          onSelectCourse={(course) => setSelectedCourse(course)}
          onOpenConsultModal={() => setIsConsultModalOpen(true)}
          darkMode={darkMode}
        />

        {/* Full Programs & Courses Catalog */}
        <CourseCatalog
          courses={coursesData}
          onSelectCourse={(course) => setSelectedCourse(course)}
          onOpenConsultModal={() => setIsConsultModalOpen(true)}
          darkMode={darkMode}
        />

        {/* Real-time Job Radar */}
        <LiveJobRadar
          jobs={liveJobsData}
          courses={coursesData}
          onSelectCourse={(course) => setSelectedCourse(course)}
          onOpenConsultModal={() => setIsConsultModalOpen(true)}
          darkMode={darkMode}
        />

        {/* Salary & ROI Calculator */}
        <SalaryCalculator
          onOpenConsultModal={() => setIsConsultModalOpen(true)}
          darkMode={darkMode}
        />

        {/* 4-Phase Career Pathway */}
        <CareerBlueprint
          onOpenConsultModal={() => setIsConsultModalOpen(true)}
          darkMode={darkMode}
        />

        {/* Online vs TIDEL Park Chennai Campus HUD */}
        <DualExperienceHUD
          onOpenConsultModal={() => setIsConsultModalOpen(true)}
          darkMode={darkMode}
        />

        {/* Student Testimonials & Success Stories */}
        <StudentStories
          testimonials={testimonialsData}
          onOpenConsultModal={() => setIsConsultModalOpen(true)}
          darkMode={darkMode}
        />

        {/* 250+ Hiring Partner Wall */}
        <PartnerWall
          partners={hiringPartnersData}
          darkMode={darkMode}
        />

        {/* Searchable FAQ Accordion */}
        <FAQSection
          faqList={faqData}
          onOpenConsultModal={() => setIsConsultModalOpen(true)}
          darkMode={darkMode}
        />
      </main>

      {/* Footer */}
      <Footer
        courses={coursesData}
        onSelectCourse={(course) => setSelectedCourse(course)}
        onOpenConsultModal={() => setIsConsultModalOpen(true)}
        darkMode={darkMode}
      />

      {/* Mobile Floating App Bar */}
      <MobileBottomBar
        onOpenConsultModal={() => setIsConsultModalOpen(true)}
      />

      {/* Syllabus Modal */}
      {selectedCourse && (
        <SyllabusModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
          onOpenConsultModal={() => {
            setSelectedCourse(null);
            setIsConsultModalOpen(true);
          }}
          darkMode={darkMode}
        />
      )}

      {/* Counseling Booking Modal */}
      <CounselingModal
        isOpen={isConsultModalOpen}
        onClose={() => setIsConsultModalOpen(false)}
        darkMode={darkMode}
      />

    </div>
  );
}
