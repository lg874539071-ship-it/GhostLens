
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ImageViewer } from './components/ImageViewer';
import { transformImage as transformImageAPI } from './services/geminiService';
import { ImageFile, MimeType } from './types';

const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<ImageFile | null>(null);
  const [transformedImage, setTransformedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Please upload a valid image file.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageFile({
          base64: reader.result as string,
          mimeType: file.type as MimeType,
        });
        setTransformedImage(null);
        setError(null);
      };
      reader.onerror = () => {
        setError('Failed to read the image file.');
      };
      reader.readAsDataURL(file);
    }
  };

  const transformImage = useCallback(async () => {
    if (!imageFile) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setTransformedImage(null);

    try {
      const transformed = await transformImageAPI(imageFile);
      setTransformedImage(transformed);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred during transformation.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [imageFile]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl mx-auto">
        <Header />
        <main className="mt-8">
          <div className="bg-gray-800/50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700">
            <ImageUploader
              onImageUpload={handleImageUpload}
              onTransform={transformImage}
              isLoading={isLoading}
              hasOriginalImage={!!imageFile}
            />
            {error && (
              <div className="mt-4 text-center text-red-400 bg-red-900/50 p-3 rounded-lg">
                <p><strong>Error:</strong> {error}</p>
              </div>
            )}
            <ImageViewer
              originalImage={imageFile?.base64 || null}
              transformedImage={transformedImage}
              isLoading={isLoading}
            />
          </div>
        </main>
        <footer className="text-center mt-12 text-gray-500 text-sm">
            <p>Powered by Gemini. All generated images are for artistic demonstration.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
