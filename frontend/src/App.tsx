import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './components/Home';
import Gallery from './components/Gallery';
import Biography from './components/Biography';
import Vision from './components/Vision';
import Contact from './components/Contact';
import ArtworkDetail from './components/ArtworkDetail';
import CategoryView from './components/CategoryView';
import Notice from './components/Notice';

/** Every page starts at the top, also when the previous one was scrolled down. */
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/biography" element={<Biography />} />
        <Route path="/vision" element={<Vision />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/category/:slug" element={<CategoryView />} />
        <Route path="/artwork/:id" element={<ArtworkDetail />} />
        <Route path="*" element={<Notice>This page does not exist.</Notice>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
