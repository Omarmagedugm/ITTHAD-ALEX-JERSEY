import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { Spinner } from './components/Spinner';
import { GeneratedImage } from './components/GeneratedImage';
import { ErrorMessage } from './components/ErrorMessage';
import { generateFanPortrait } from './services/geminiService';

interface ImageData {
  base64: string;
  mimeType: string;
}

export default function App() {
  const [personImage, setPersonImage] = useState<ImageData | null>(null);
  const [logoImage, setLogoImage] = useState<ImageData | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handlePersonImageUpload = useCallback((imageData: ImageData) => {
    setPersonImage(imageData);
  }, []);

  const handleLogoImageUpload = useCallback((imageData: ImageData) => {
    setLogoImage(imageData);
  }, []);

  const handleGenerate = async () => {
    if (!personImage || !logoImage) {
      setError("يرجى تحميل الصورة الشخصية وشعار الفريق.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const result = await generateFanPortrait(personImage, logoImage);
      setGeneratedImage(result);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("حدث خطأ غير معروف.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const isButtonDisabled = !personImage || !logoImage || isLoading;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans flex flex-col items-center py-8 px-4">
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        <main className="mt-8 bg-gray-800 border border-green-500/20 rounded-lg shadow-2xl shadow-green-500/10 p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <ImageUploader 
              id="person-uploader"
              label="١. قم بتحميل صورة شخصية" 
              onImageUpload={handlePersonImageUpload} 
              disabled={isLoading}
            />
            <ImageUploader 
              id="logo-uploader"
              label="٢. قم بتحميل شعار الاتحاد" 
              onImageUpload={handleLogoImageUpload}
              disabled={isLoading}
            />
          </div>
          
          <div className="text-center">
            <button
              onClick={handleGenerate}
              disabled={isButtonDisabled}
              className="w-full md:w-1/2 bg-green-600 hover:bg-green-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg text-lg transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg shadow-green-600/30 disabled:shadow-none"
            >
              {isLoading ? 'جاري إنشاء صورتك...' : 'إنشاء الصورة الشخصية'}
            </button>
          </div>

          <div className="mt-8">
            {isLoading && <Spinner />}
            {error && <ErrorMessage message={error} />}
            {generatedImage && <GeneratedImage src={generatedImage} />}
          </div>
        </main>
      </div>
       <footer className="w-full max-w-4xl mx-auto text-center mt-8 text-gray-500 text-sm">
          <p>مدعوم بواسطة Google Gemini. لأغراض الترفيه فقط.</p>
      </footer>
    </div>
  );
}