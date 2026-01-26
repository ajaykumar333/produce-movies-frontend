import React from 'react';
import Header from '@/components/layout/Header';

const Favorites = () => {
  return (
    <div className="page">
      <Header />
      <main className="page-content">
        <div className="page-header">
          <h1>Favorites</h1>
          <p>Your favorite movies</p>
        </div>
      </main>
    </div>
  );
};

export default Favorites;