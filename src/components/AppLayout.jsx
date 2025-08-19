import { useState, useEffect, useMemo, useCallback } from 'react';
import { Outlet } from 'react-router-dom';
import NavBar from './NavBar';
import Footer from './Footer';
import { GENDERS, CATEGORIES, COLOR_SETS } from './constants'; // Verify path

const AppLayout = () => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedColor, setSelectedColor] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const PRODUCTS = useMemo(() => {
    const products = [];
    let id = 1;
    try {
      (GENDERS || []).forEach(gender => {
        (CATEGORIES[gender] || []).forEach(category => {
          for (let i = 1; i <= 8; i++) {
            const colorSetIndex = (i - 1) % (COLOR_SETS.length || 1);
            const colors = (COLOR_SETS[colorSetIndex] || []).slice(0, 7);
            products.push({ id, title: `${gender} ${category} ${i}`, gender, category, colors });
            id++;
          }
        });
      });
      return products;
    } catch (error) {
      console.error('Error generating products:', error);
      return [];
    }
  }, []);

  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
    setSelectedProduct(null);
  }, []);

  const handleResetFilters = useCallback(() => {
    setSelectedCategories([]);
    setSelectedColor(null);
    setSearchQuery('');
    setSelectedProduct(null);
  }, []);

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <NavBar handleSearch={handleSearch} searchQuery={searchQuery} />
      <Outlet context={{ PRODUCTS, selectedCategories, setSelectedCategories, selectedColor, setSelectedColor, searchQuery, handleResetFilters, setSelectedProduct, GENDERS }} />
      <Footer />
    </div>
  );
};

export default AppLayout;