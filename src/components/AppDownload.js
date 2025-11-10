import React from 'react';

function AppDownload() {
  return (
    <section className="py-8 bg-ria-orange">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center text-white">
          <h2 className="text-2xl font-bold mb-4">AUTO.RIA Бесплатное для всех</h2>
          <p className="text-lg mb-6">Все для покупки и продажи авто в одном приложении</p>
          
          <div className="flex justify-center space-x-4">
            <img src="/images/app-store-white.png" alt="App Store" className="h-12" />
            <img src="/images/google-play-white.png" alt="Google Play" className="h-12" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default AppDownload;