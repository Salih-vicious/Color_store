import { useNavigate } from 'react-router-dom';
import React from 'react';

const ProductCard = React.memo(({ product }) => {
  const navigate = useNavigate();
  const getRandomImageUrl = (seed) => `https://picsum.photos/seed/${seed}/400`;

  if (!product || !product.id || !product.colors || !product.colors[0]) {
    console.warn('Invalid product data:', product);
    return null;
  }

  const handleClick = () => {
    console.log('Navigating to /product/', product.id, 'with state:', { product, initialColor: product.colors[0] });
    navigate(`/product/${product.id}`, {
      state: { product, initialColor: product.colors[0] },
    });
  };

  return (
    <div
      className="bg-gray-800 rounded-xl overflow-hidden flex flex-col cursor-pointer hover:shadow-lg transition-all duration-200"
      onClick={handleClick}
    >
      <div className="relative w-full h-40 sm:h-52">
        <img
          src={getRandomImageUrl(product.id)}
          alt={product.title}
          className="w-full h-full object-cover rounded-t-xl"
          loading="lazy"
        />
      </div>
      <div className="p-2 flex flex-col flex-grow">
        <div className="text-sm sm:text-base">{product.title}</div>
        <div className="text-xs sm:text-sm text-gray-400 mt-auto">{product.category}</div>
      </div>
    </div>
  );
});

export default ProductCard;