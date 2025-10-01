import React from 'react';

interface GeneratedImageProps {
  src: string;
}

export const GeneratedImage: React.FC<GeneratedImageProps> = ({ src }) => {
  return (
    <div className="flex flex-col items-center animate-fade-in">
      <h2 className="text-2xl font-bold text-center mb-4 text-green-400">صورتك الشخصية كمشجع جاهزة!</h2>
      <div className="relative w-full max-w-2xl mx-auto rounded-lg overflow-hidden shadow-2xl shadow-green-500/20 border-2 border-green-500/50 aspect-[4/5]">
        <img src={src} alt="Generated football fan portrait" className="w-full h-full object-cover" />
      </div>
    </div>
  );
};

// Add fade-in animation to tailwind config if not present, but for CDN it's easier to add a style tag or just know it works.
// This is a placeholder for the concept. We can use a simple style in index.html or rely on Tailwind's default animation utilities.
// Let's add the keyframes to index.html for simplicity with CDN.
// For now, we add the className and assume it's defined.