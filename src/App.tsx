import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Servicos from './components/Servicos';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import './index.css';

const App: React.FC = () => {
  return (
    <>
      <Header />

      <Hero />

      <main className="py-12">
        <Servicos />
        <Testimonials />
      </main>

      <Footer />
    </>
  );
};

export default App;