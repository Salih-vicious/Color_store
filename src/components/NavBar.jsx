import { Link, useLocation } from 'react-router-dom';
import { useOutletContext } from 'react-router-dom';

const NavBar = () => {
  const location = useLocation();
  const { searchQuery, handleSearch, GENDERS = ['Women', 'Men', 'Kids'] } = useOutletContext() || {};

  const handleGenderClick = (gender) => {
    console.log(`Navigating to /category/${gender}`);
  };

  return (
    <nav className="flex flex-col sm:flex-row items-center gap-2 bg-gray-800 p-4">
      <div className="font-bold text-lg">Color Store</div>
      <div className="flex flex-wrap gap-2 sm:ml-4">
        <Link
          to="/"
          className={`px-3 py-1 rounded-full text-sm sm:text-base ${location.pathname === '/' ? 'bg-teal-500' : 'bg-gray-700'}`}
        >
          Home
        </Link>
        {(GENDERS || []).map(gender => (
          <Link
            key={gender}
            to={`/category/${gender}`}
            onClick={() => handleGenderClick(gender)}
            className={`px-3 py-1 rounded-full text-sm sm:text-base ${location.pathname === `/category/${gender}` ? 'bg-teal-500' : 'bg-gray-700'}`}
          >
            {gender}
          </Link>
        ))}
      </div>
      <input
        placeholder="Search..."
        className="w-full sm:w-auto mt-2 sm:mt-0 sm:ml-auto bg-gray-700 rounded px-2 py-1 text-white placeholder-gray-400 text-sm"
        value={searchQuery || ''}
        onChange={(e) => handleSearch?.(e.target.value)}
      />
    </nav>
  );
};

export default NavBar;