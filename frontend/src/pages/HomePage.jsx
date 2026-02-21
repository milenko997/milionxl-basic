import React from 'react';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Gallery } from '../components/Gallery';
import { Reviews } from '../components/Reviews';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';

export const HomePage = () => {
  return (
    <div className="bg-[#1A1A1A]">
      <Header />
      <Hero />
      <About />
      <Gallery />
      <Reviews />
      <Contact />
      <Footer />
    </div>
  );
};
