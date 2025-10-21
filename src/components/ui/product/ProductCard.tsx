"use client";

import React, { useState } from 'react';
import { Button } from '@heroui/react';
import Image from 'next/image';
import { TProduct } from '@/types/product';
import { Icon, ShoppingBag } from 'lucide-react';

interface ProductColor {
  name: string;
  hex: string;
}

interface ProductCardProps {
  product: TProduct;
  onBuyNow?: () => void;
  onAddToCart?: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onBuyNow,
  onAddToCart,
}) => {
  const { id, image, price, title, badge, colors } = product;

  const [selectedColor, setSelectedColor] = useState<string>(colors[0]?.hex || '');
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative w-full max-w-sm transition-all duration-300 ease-out"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Hover Border Effect */}
      <div
        className={`absolute inset-0 border-4 transition-all duration-300 ${
          isHovered ? 'border-secondary' : 'border-primary'
        } ${isHovered ? 'shadow-lg' : ''}`}
        style={{
          transform: isHovered ? 'translate(8px, 8px)' : 'translate(0, 0)',
        }}
      />

      {/* Card Content */}
      <div className="relative bg-white border-4 border-primary p-4 transition-all duration-300">
        {/* Badge */}
        {badge && (
          <div className="mb-3">
            <span className="text-xs font-bold text-neutral-500 tracking-wide">
              {badge}
            </span>
          </div>
        )}

        {/* Product Image */}
        <div className="mb-4 bg-neutral-100 rounded overflow-hidden h-64 flex items-center justify-center">
          <Image
            src={image}
            alt={title}
            width={240}
            height={240}
            className="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
          />
        </div>

        {/* Product Title */}
        <h3 className="text-lg font-bold text-neutral-800 mb-3 line-clamp-2">
          {title}
        </h3>

        {/* Price */}
        <div className="mb-4">
          <span className="text-2xl font-bold text-neutral-900">
            ${price.toFixed(2)}
          </span>
        </div>

        {/* Color Selector */}
        <div className="mb-4 flex gap-3 items-center">
          {colors.map((color) => (
            <button
              key={color.hex}
              onClick={() => setSelectedColor(color.hex)}
              className={`w-6 h-6 rounded-full border-2 transition-all duration-200 ${
                selectedColor === color.hex
                  ? 'border-primary scale-110'
                  : 'border-neutral-300 hover:border-primary'
              }`}
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 items-center justify-center">
          <Button
          isIconOnly
            onPress={onAddToCart}
            variant='flat'
            color='secondary'
            title="Add to cart"
          >
            <ShoppingBag size={24} />
          </Button>
          <Button
            onPress={onBuyNow}
            className="flex-1 bg-primary text-white font-bold rounded hover:bg-primary-600 transition-all duration-200"
            size="lg"
          >
            Buy now
          </Button>
        </div>
      </div>
    </div>
  );
};

