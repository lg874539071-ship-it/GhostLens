
import React from 'react';

export const Header: React.FC = () => (
  <header className="text-center">
    <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-400 to-red-600">
      Cinematic Horror Portrait
    </h1>
    <p className="mt-3 max-w-2xl mx-auto text-lg text-gray-400">
      Upload a portrait and transform it into a hauntingly beautiful, cinematic masterpiece.
    </p>
  </header>
);
