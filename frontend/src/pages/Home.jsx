import { motion } from 'framer-motion';
import ContactForm from '../components/ContactForm';
import ExperienceTimeline from '../components/ExperienceTimeline';
import FeaturedPayEdge from '../components/FeaturedPayEdge';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Navbar from '../components/Navbar';
import PayEdgeDemo from '../components/PayEdgeDemo';
import ProjectsSection from '../components/ProjectsSection';
import SafeScanDemo from '../components/SafeScanDemo';
import SummaryCards from '../components/SummaryCards';
import TechStack from '../components/TechStack'; 

export default function Home() {
  console.log('🏠 Home.jsx rendering components');
  return (
    <div className="page-shell">
      <Navbar />
      <motion.div
        initial={{ opacity: 1 }}
        transition={{ staggerChildren: 0.1 }}
        className="space-y-0 [&>*]:motion-child"
      >
        <Hero />
        <SummaryCards />
        <FeaturedPayEdge />
        <PayEdgeDemo />
        <SafeScanDemo />
        <TechStack />
        <ExperienceTimeline />
        <ProjectsSection />
        <ContactForm />
        <Footer />
      </motion.div>
    </div>
  );
}
