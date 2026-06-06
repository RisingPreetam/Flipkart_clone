import { useState } from 'react';

export default function ImageGallery({ images, name }) {
  const [selected, setSelected] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });

  const allImages = images && images.length > 0 ? images : ['https://picsum.photos/seed/placeholder/600/600'];

  const handleMouseMove = (e) => {
    if (!zoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  return (
    <div className="flex flex-col-reverse md:flex-row gap-3">
      {/* Thumbnails */}
      <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-y-auto hide-scrollbar">
        {allImages.map((img, index) => (
          <button
            key={index}
            onClick={() => setSelected(index)}
            className={`shrink-0 w-14 h-14 md:w-16 md:h-16 rounded border-2 overflow-hidden transition-all
              ${index === selected ? 'border-flipkart-blue shadow-glow-blue' : 'border-flipkart-gray-200 hover:border-flipkart-blue/50'}`}
          >
            <img src={img} alt={`${name} view ${index + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      {/* Main image */}
      <div
        className="relative flex-1 bg-white rounded border overflow-hidden cursor-zoom-in"
        onMouseEnter={() => setZoomed(true)}
        onMouseLeave={() => setZoomed(false)}
        onMouseMove={handleMouseMove}
      >
        <img
          src={allImages[selected]}
          alt={name}
          className="w-full h-[300px] md:h-[450px] object-contain p-4 transition-transform duration-200"
          style={zoomed ? {
            transform: 'scale(2)',
            transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
          } : undefined}
        />
      </div>
    </div>
  );
}
