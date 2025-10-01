import React, { useState, useCallback, useRef } from 'react';
import { fileToBase64 } from '../utils/fileUtils';

interface ImageData {
  base64: string;
  mimeType: string;
}

interface ImageUploaderProps {
  id: string;
  label: string;
  onImageUpload: (imageData: ImageData) => void;
  disabled: boolean;
}

const PhotoIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);


export const ImageUploader: React.FC<ImageUploaderProps> = ({ id, label, onImageUpload, disabled }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        const dataUrl = await fileToBase64(file);
        setPreview(dataUrl);
        const [meta, base64] = dataUrl.split(',');
        const mimeType = meta.match(/:(.*?);/)?.[1];
        if (base64 && mimeType) {
          onImageUpload({ base64, mimeType });
        }
      } catch (error) {
        console.error("Error reading file:", error);
        setPreview(null);
      }
    }
  }, [onImageUpload]);

  const handleAreaClick = () => {
    if (!disabled) {
      inputRef.current?.click();
    }
  };

  return (
    <div className="flex flex-col items-center">
      <label htmlFor={id} className="text-lg font-semibold text-gray-300 mb-2">{label}</label>
      <div 
        onClick={handleAreaClick}
        className={`w-full h-64 border-2 border-dashed rounded-lg flex items-center justify-center transition-colors duration-300 ${
          disabled ? 'cursor-not-allowed bg-gray-800' : 'cursor-pointer bg-gray-700/50 border-gray-600 hover:border-green-500 hover:bg-gray-700'
        } ${preview ? 'p-2' : ''}`}
      >
        <input 
          ref={inputRef}
          type="file" 
          id={id}
          accept="image/png, image/jpeg, image/webp"
          className="hidden"
          onChange={handleFileChange}
          disabled={disabled}
        />
        {preview ? (
          <img src={preview} alt="Preview" className="max-w-full max-h-full object-contain rounded-md" />
        ) : (
          <div className="text-center text-gray-500">
            <PhotoIcon />
            <p>انقر لتحميل صورة</p>
            <p className="text-sm">PNG, JPG, WEBP</p>
          </div>
        )}
      </div>
    </div>
  );
};