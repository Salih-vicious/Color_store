import { Link, useOutletContext } from 'react-router-dom';
import ProductCard from './ProductCard';
import { GENDERS } from './constants';

const LandingView = () => {
  const { PRODUCTS } = useOutletContext();

  return (
    <div className="p-4">
      <section className="relative mb-8">
        <img
          src="https://picsum.photos/seed/hero/1200/400"
          alt="Hero Banner"
          className="w-full h-64 sm:h-80 md:h-96 object-cover rounded-xl"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 rounded-xl">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-center">
            Welcome to Color Store
          </h1>
          <p className="text-base sm:text-lg md:text-xl mb-6 text-center px-4">
            Discover the latest trends in fashion for Women, Men, and Kids
          </p>
          <button className="px-4 py-2 bg-teal-500 rounded-full hover:bg-teal-600 text-sm sm:text-base">
            Shop Now
          </button>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center">Featured Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {GENDERS.map(gender => (
            <Link
              key={gender}
              to={`/category/${gender}`}
              className="relative cursor-pointer"
            >
              <img
                src={`https://picsum.photos/seed/${gender.toLowerCase()}/400/300`}
                alt={gender}
                className="w-full h-48 sm:h-64 object-cover rounded-xl"
              />
              <div className="absolute bottom-4 left-4 bg-black/50 px-3 py-1 rounded-full text-sm">
                {gender}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center">New Arrivals</h2>
        <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(160px,1fr))] sm:grid-cols-[repeat(auto-fill,minmax(200px,1fr))]">
          {PRODUCTS.slice(-8).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center">Best Sellers</h2>
        <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(160px,1fr))] sm:grid-cols-[repeat(auto-fill,minmax(200px,1fr))]">
          {PRODUCTS.slice(0, 8).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mb-8 text-center">
        <h2 className="text-xl sm:text-2xl font-bold mb-4">About Us</h2>
        <p className="text-base sm:text-lg mb-4 px-4">
          Color Store is your one-stop shop for stylish and comfortable clothing for the whole family.
        </p>
        <p className="text-base sm:text-lg px-4">
          We offer a wide range of products in various colors and sizes to suit every taste and occasion.
        </p>
      </section>
    </div>
  );
};

export default LandingView;