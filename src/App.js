import React, { useState } from 'react';
import Header from './components/Header';
import SearchSection from './components/SearchSection';
import BrandLogos from './components/BrandLogos';
import CarListings from './components/CarListings';
import TransportTypes from './components/TransportTypes';
import NewsSection from './components/NewsSection';
import AutoRiaRecommends from './components/AutoRiaRecommends';
import CatalogSection from './components/CatalogSection';
import CommunitySection from './components/CommunitySection';
import AppDownload from './components/AppDownload';
import Footer from './components/Footer';
import ConsentModal from './components/ConsentModal';

function App() {
  const [showConsentModal, setShowConsentModal] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <SearchSection />
        <BrandLogos />
        <CarListings />
        <TransportTypes />
        <NewsSection />
        <AutoRiaRecommends />
        <CatalogSection />
        <CommunitySection />
        <AppDownload />
      </main>
      <Footer />
      {showConsentModal && (
        <ConsentModal onClose={() => setShowConsentModal(false)} />
      )}
    </div>
  );
}

export default App;