import React from 'react';
import { Spinner } from './Spinner';

interface ImageViewerProps {
  originalImage: string | null;
  transformedImage: string | null;
  isLoading: boolean;
}

const ImagePanel: React.FC<{ title: string; imageUrl: string | null; children?: React.ReactNode }> = ({ title, imageUrl, children }) => (
  <div className="w-full flex flex-col items-center">
    <h2 className="text-xl font-semibold text-gray-400 mb-4">{title}</h2>
    <div className="aspect-square w-full max-w-md bg-gray-900 rounded-xl shadow-lg border border-gray-700 flex items-center justify-center overflow-hidden">
      {imageUrl ? (
        <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
      ) : (
        children
      )}
    </div>
  </div>
);


export const ImageViewer: React.FC<ImageViewerProps> = ({ originalImage, transformedImage, isLoading }) => {
  if (!originalImage && !isLoading) return null;

  return (
    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Fix: Pass the required `imageUrl` prop. `ImagePanel` will render the image if `imageUrl` is provided, otherwise it will render the children as a fallback. */}
      <ImagePanel title="Before" imageUrl={originalImage}>
        <div className="text-gray-500">Upload an image to begin</div>
      </ImagePanel>
      {/* Fix: Pass the required `imageUrl` prop. `ImagePanel` will render the image if `imageUrl` is provided, otherwise it will render the children as a fallback. */}
      <ImagePanel title="After" imageUrl={isLoading ? null : transformedImage}>
        {isLoading ? (
          <div className="flex flex-col items-center text-gray-400">
            <Spinner />
            <p className="mt-4">Conjuring cinematic horror...</p>
          </div>
        ) : (
          <div className="text-gray-500 p-4 text-center">Your transformed portrait will appear here</div>
        )}
      </ImagePanel>
    </div>
  );
};
