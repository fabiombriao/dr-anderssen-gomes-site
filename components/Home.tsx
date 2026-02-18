import React from 'react';
import Hero from './Hero';
import StatsBar from './StatsBar';
import Testimonials from './Testimonials';
import About from './About';
import Method from './Method';
import Technology from './Technology';
import Journey from './Journey';

const Home: React.FC = () => {
    return (
        <main>
            <Hero />
            <StatsBar />
            <Testimonials />
            <About />
            <Method />
            <Technology />
            <Journey />
        </main>
    );
};

export default Home;
