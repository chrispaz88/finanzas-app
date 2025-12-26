import { useState } from 'react';
import SearchBar from '../components/search/SearchBar';
import FilteredTransactions from '../components/search/FilteredTransactions';

const Search = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="p-4 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Buscador</h1>
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      </div>

      <FilteredTransactions searchTerm={searchTerm} />
    </div>
  );
};

export default Search;
