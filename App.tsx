import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfUse from './components/TermsOfUse';

const App: React.FC = () => {
  return (
    <Router>
      <div className="w-full overflow-x-hidden relative">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/politicas-de-privacidade" element={<PrivacyPolicy />} />
          <Route path="/termos-de-uso" element={<TermsOfUse />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
};

export default App;