import { BrowserRouter as Router, Routes, Route, ScrollRestoration, useLocation } from 'react-router';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Contact from './pages/Contact';
import ContentPage from './pages/ContentPage';
import { Toaster } from './components/ui/sonner';
import './i18n';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans antialiased selection:bg-accent selection:text-accent-foreground">
        <ScrollToTop />
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/:category/:subpage" element={<ContentPage />} />
            <Route path="/:category" element={<ContentPage />} />
            <Route path="/donate" element={<div className="pt-32 pb-24 text-center">
              <h1 className="text-4xl font-bold text-primary mb-4">Make a Donation</h1>
              <p className="text-muted-foreground">This section is currently being integrated with our secure payment provider.</p>
              <div className="mt-12 max-w-lg mx-auto p-12 bg-white rounded-3xl shadow-xl border border-muted">
                <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-8">
                  <span className="text-3xl">❤️</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">Your Support Matters</h3>
                <p className="mb-8">Your contribution directly funds literacy programs and vocational training for those in need.</p>
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {[10, 25, 50].map(val => (
                    <button key={val} className="py-4 border-2 border-primary rounded-xl font-bold hover:bg-primary hover:text-white transition-all">€{val}</button>
                  ))}
                </div>
                <button className="w-full py-4 bg-accent text-accent-foreground font-bold rounded-xl hover:bg-accent/90 transition-all">Continue to Payment</button>
              </div>
            </div>} />
          </Routes>
        </main>
        <Footer />
        <Toaster position="top-center" expand={true} richColors />
      </div>
    </Router>
  );
}

export default App;