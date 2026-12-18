import React, {useState} from 'react';
import {ImageOff} from 'lucide-react';
import {Product, ProductImageItem} from '../types/catalog';

interface ProductVisualProps {
  product: Product;
  imageIndex?: number;
  imageItem?: ProductImageItem;
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  product,
  imageIndex = 0,
  imageItem,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);
  const item = imageItem || product.images[imageIndex] || product.images[0];

  if (!item?.url || imgError) {
    return (
      <div
        className={`w-full h-full bg-[#F7F8FA] flex flex-col items-center justify-center p-3 text-[#71717A] ${className}`}
      >
        <ImageOff className="w-6 h-6 mb-1 opacity-60" />
        <span className="text-[11px] font-medium text-center line-clamp-1">
          {product.name}
        </span>
      </div>
    );
  }

  return (
    <img
      src={item.url}
      alt={item.label ? `${product.name} - ${item.label}` : product.name}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      style={{
        objectPosition: item.objectPosition || '50% 50%',
        transform: item.scale ? `scale(${item.scale})` : undefined,
      }}
      className={`w-full h-full object-cover transition-transform duration-200 ${className}`}
    />
  );
};
