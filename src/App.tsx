import React from 'react';
import { jsx as _jsx } from 'react/jsx-runtime';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Layout } from './layouts/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Achievements } from './pages/Achievements';
import { Initiatives } from './pages/Initiatives';
import { ProgramDetails } from './pages/ProgramDetails';
import { Gallery } from './pages/Gallery';
import { Media } from './pages/Media';
import { Contact } from './pages/Contact';
import { ScrollToTop } from './components/ScrollToTop';
import { ScrollProgress } from './components/ScrollProgress';

const PageTransition = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      {/* @ts-expect-error - key is required by AnimatePresence but not explicitly typed in RoutesProps */}
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/about" element={<PageTransition><About /></PageTransition>} />
        <Route path="/achievements" element={<PageTransition><Achievements /></PageTransition>} />
        <Route path="/initiatives" element={<PageTransition><Initiatives /></PageTransition>} />
        <Route path="/initiatives/:id" element={<PageTransition><ProgramDetails /></PageTransition>} />
        <Route path="/gallery" element={<PageTransition><Gallery /></PageTransition>} />
        <Route path="/media" element={<PageTransition><Media /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <ScrollProgress />
      <Layout>
        <AnimatedRoutes />
      </Layout>
    </Router>
  );
}
