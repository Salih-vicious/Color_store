import { useParams} from 'react-router-dom';
import ProductCard from './ProductCard';
import { CATEGORIES, COLORS } from './constants';
import React from 'react';
import { useMemo } from 'react';
import { useOutletContext } from 'react-router-dom';

const MainView = React.memo(() => {
  const {
    PRODUCTS = [],
    selectedCategories,
    setSelectedCategories,
    selectedColor,
    setSelectedColor,
    searchQuery,
    handleResetFilters,
    setSelectedProduct,
  } = useOutletContext() || {};
  const { gender } = useParams();

  console.log('MainView rendering with:', { gender, PRODUCTS, selectedCategories, selectedColor, searchQuery }); // Debug log

  if (!gender || !CATEGORIES[gender]) {
    console.warn('Invalid gender param:', gender);
    return <div className="p-4 text-white">Invalid category</div>;
  }

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      if (!p || !p.gender || !p.category || !p.colors) {
        console.warn('Invalid product data:', p);
        return false;
      }
      return (
        p.gender === gender &&
        (selectedCategories.length === 0 || selectedCategories.includes(p.category)) &&
        (!selectedColor || p.colors.includes(selectedColor)) &&
        (!searchQuery || p.title.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    });
  }, [PRODUCTS, gender, selectedCategories, selectedColor, searchQuery]);

  return (
    <div className="p-4">
      <div className="flex flex-col md:flex-row gap-4">
        <aside className="bg-gray-800 p-3 rounded-xl w-full md:w-56">
          <h3 className="text-sm text-gray-400 mb-2">Category</h3>
          <div className="mb-4 flex flex-wrap gap-2">
            {CATEGORIES[gender]?.map(cat => (
              <button
                key={cat}
                className={`px-3 py-1 rounded-full text-sm ${selectedCategories.includes(cat) ? 'bg-teal-500' : 'bg-gray-700'}`}
                onClick={() => {
                  setSelectedCategories(prev =>
                    prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
                  );
                  setSelectedProduct(null);
                }}
              >
                {cat}
              </button>
            )) || null}
          </div>
          <h3 className="text-sm text-gray-400 mb-2">Colors</h3>
          <div className="flex flex-wrap gap-2 mb-4">
            {Object.entries(COLORS).map(([name, hex]) => (
              <div
                key={name}
                className={`w-6 h-6 rounded-full border-2 border-white/20 cursor-pointer ${selectedColor === name ? 'ring-2 ring-teal-500' : ''}`}
                style={{ background: hex }}
                title={name}
                onClick={() => {
                  setSelectedColor(selectedColor === name ? null : name);
                  setSelectedProduct(null);
                }}
              />
            ))}
          </div>
          <button
            className="px-3 py-1 rounded-full bg-gray-700 hover:bg-gray-600 w-full text-sm"
            onClick={handleResetFilters}
          >
            Reset Filters
          </button>
        </aside>
        <main className="flex-1">
          <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(160px,1fr))] sm:grid-cols-[repeat(auto-fill,minmax(200px,1fr))]">
            {filteredProducts.length === 0 ? (
              <div className="text-gray-400 text-center col-span-full text-sm sm:text-base">
                No products found
              </div>
            ) : (
              filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>
        </main>
      </div>
    </div>
  );
});

export default MainView;