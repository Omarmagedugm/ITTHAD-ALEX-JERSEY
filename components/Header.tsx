import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-300 via-green-500 to-green-300">
        مولد صور مشجعي كرة القدم بالذكاء الاصطناعي
      </h1>
      <p className="mt-2 text-lg text-gray-400">
        أنشئ صورة مذهلة وواقعية للغاية لمشجع نادي الاتحاد السكندري.
      </p>
    </header>
  );
};