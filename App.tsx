import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import Testimonials from './components/Testimonials';
import About from './components/About';
import Method from './components/Method';
import Technology from './components/Technology';
import Journey from './components/Journey';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="w-full overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <StatsBar />
        <Testimonials />
        <About />
        <Method />
        <Technology />
        <Journey />
      </main>
      <Footer />
    </div>
  );
};

export default App;