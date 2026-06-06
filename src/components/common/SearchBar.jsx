import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiX } from 'react-icons/fi';
import { useSearch } from '@/context/SearchContext';
import useDebounce from '@/hooks/useDebounce';

export default function SearchBar() {
  const [input, setInput] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const { search, suggestions, clearSearch } = useSearch();
  const debouncedInput = useDebounce(input, 250);
  const navigate = useNavigate();
  const ref = useRef(null);

  useEffect(() => {
    if (debouncedInput.trim()) {
      search(debouncedInput);
      setShowSuggestions(true);
    } else {
      clearSearch();
      setShowSuggestions(false);
    }
  }, [debouncedInput, search, clearSearch]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      navigate(`/products?search=${encodeURIComponent(input.trim())}`);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    navigate(`/product/${suggestion.id}`);
    setInput('');
    setShowSuggestions(false);
    clearSearch();
  };

  return (
    <div ref={ref} className="relative flex-1 max-w-xl">
      <form onSubmit={handleSubmit} className="relative">
        <input
          id="search-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onFocus={() => input.trim() && setShowSuggestions(true)}
          placeholder="Search for Products, Brands and More"
          className="w-full py-2.5 pl-4 pr-12 text-sm bg-white rounded-sm border-0 
                     focus:outline-none focus:ring-2 focus:ring-flipkart-blue/30
                     placeholder:text-flipkart-gray-400 text-flipkart-gray-700"
        />
        <button
          type="submit"
          className="absolute right-0 top-0 h-full px-4 text-flipkart-blue hover:text-flipkart-blue-dark transition-colors"
        >
          <FiSearch size={18} />
        </button>
        {input && (
          <button
            type="button"
            onClick={() => {
              setInput('');
              clearSearch();
              setShowSuggestions(false);
            }}
            className="absolute right-10 top-0 h-full px-1 text-flipkart-gray-400 hover:text-flipkart-gray-600"
          >
            <FiX size={16} />
          </button>
        )}
      </form>

      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-sm shadow-modal z-50 overflow-hidden animate-slide-down">
          {suggestions.map((s) => (
            <button
              key={s.id}
              onClick={() => handleSuggestionClick(s)}
              className="flex items-center gap-3 w-full px-4 py-3 text-left hover:bg-flipkart-gray-50 transition-colors"
            >
              <img src={s.image} alt="" className="w-8 h-8 object-cover rounded" />
              <div>
                <p className="text-sm text-flipkart-gray-700 text-clamp-1">{s.name}</p>
                <p className="text-xs text-flipkart-gray-400 capitalize">{s.category.replace('-', ' ')}</p>
              </div>
            </button>
          ))}
          <button
            onClick={handleSubmit}
            className="w-full px-4 py-2.5 text-sm text-flipkart-blue font-medium bg-flipkart-gray-50 hover:bg-flipkart-blue-light transition-colors text-left"
          >
            See all results for "{input}"
          </button>
        </div>
      )}
    </div>
  );
}
