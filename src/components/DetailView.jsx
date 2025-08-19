import { useState, useEffect } from 'react';
import { useLocation, useNavigate, useOutletContext } from 'react-router-dom';
import { COLORS } from './constants';

const DetailView = () => {
  const { state } = useLocation();
  console.log('DetailView state:', state); // Debug state
  const { PRODUCTS = [], setSelectedProduct, setSelectedColor } = useOutletContext() || {};
  console.log('DetailView context:', { PRODUCTS, setSelectedProduct, setSelectedColor }); // Debug context
  const { product: initialProduct, initialColor } = state || {};
  const [selectedProduct, setLocalSelectedProduct] = useState(initialProduct);
  const [selectedColor, setLocalSelectedColor] = useState(initialColor);
  const navigate = useNavigate();

  useEffect(() => {
    console.log('useEffect triggered with:', { initialProduct, initialColor });
    if (!initialProduct || !initialColor) {
      console.warn('Redirecting due to missing product or color');
      navigate('/category/Women');
      return;
    }
    setLocalSelectedProduct(initialProduct);
    setLocalSelectedColor(initialColor);
  }, [initialProduct, initialColor, navigate]);

  const getRandomImageUrl = (seed, color = null) => {
    const seedWithColor = color ? `${seed}-${color}` : `${seed}`;
    return `https://picsum.photos/seed/${seedWithColor}/400`;
  };

  if (!selectedProduct) return <div className="p-4 text-white">Product not found</div>;

  const handleBack = () => {
    setSelectedProduct(null);
    setSelectedColor(null);
    navigate(`/category/${selectedProduct.gender || 'Women'}`);
  };

  return (
    <div className="p-4">
      <button
        className="mb-4 px-3 py-1 rounded-full bg-gray-700 hover:bg-gray-600 text-sm"
        onClick={handleBack}
      >
        Back to Products
      </button>
      <div className="flex flex-col md:flex-row gap-4">
        <div className="w-full md:w-1/2 h-64 sm:h-80 md:h-96">
          <img
            src={getRandomImageUrl(selectedProduct.id, selectedColor)}
            alt={selectedProduct.title}
            className="w-full h-full object-cover rounded-xl"
            loading="lazy"
          />
        </div>
        <div className="flex-1">
          <h2 className="text-lg sm:text-xl font-bold">{selectedProduct.title}</h2>
          <p className="text-sm text-gray-400 mb-4">{selectedProduct.category}</p>
          <h3 className="text-sm text-gray-400 mb-2">Colors</h3>
          <div className="flex flex-wrap gap-2">
            {selectedProduct.colors.map(color => (
              <div
                key={color}
                className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-white/20 cursor-pointer ${selectedColor === color ? 'ring-2 ring-teal-500' : ''}`}
                style={{ background: COLORS[color] || '#ccc' }}
                title={color}
                onClick={() => setLocalSelectedColor(color)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailView;