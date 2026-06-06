import { createContext, useContext, useState, useCallback } from 'react';
import { searchProducts } from '@/assets/data/products';

const SearchContext = createContext(null);

export function SearchProvider({ children }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const search = useCallback((q) => {
    setQuery(q);
    if (!q.trim()) {
      setResults([]);
      setSuggestions([]);
      return;
    }
    setIsSearching(true);
    const found = searchProducts(q);
    setResults(found);
    setSuggestions(found.slice(0, 6).map((p) => ({ id: p.id, name: p.name, category: p.category, image: p.image })));
    setIsSearching(false);
  }, []);

  const clearSearch = useCallback(() => {
    setQuery('');
    setResults([]);
    setSuggestions([]);
  }, []);

  return (
    <SearchContext.Provider value={{ query, results, suggestions, isSearching, setQuery, search, clearSearch }}>
      {children}
    </SearchContext.Provider>
  );
}

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) throw new Error('useSearch must be used within SearchProvider');
  return context;
};

export default SearchContext;
