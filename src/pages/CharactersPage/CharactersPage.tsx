import { useState, useMemo } from 'react';
import { useSearchCharacters } from '../../hooks';
import { CharacterCard, SearchBar } from '../../components';
import './CharactersPage.css';

export const CharactersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);

  const debouncedSearchTerm = useMemo(() => searchTerm, [searchTerm]);

  const { data, isLoading, isError, error } = useSearchCharacters(debouncedSearchTerm, page);

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setPage(1);
  };

  const handlePrevPage = () => {
    setPage((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextPage = () => {
    setPage((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="characters-page">
      <header className="page-header">
        <h1>Rick and Morty Characters</h1>
        <SearchBar
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Search for a character..."
        />
      </header>

      {isLoading && (
        <div className="loading">
          <p>Loading...</p>
        </div>
      )}

      {isError && (
        <div className="error">
          <p>{error instanceof Error ? error.message : 'Failed to load characters'}</p>
        </div>
      )}

      {data && data.results.length > 0 && (
        <>
          <div className="characters-grid">
            {data.results.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>

          <div className="pagination">
            <button
              onClick={handlePrevPage}
              disabled={!data.info.prev}
              className="pagination-button"
            >
              Previous
            </button>
            <span className="page-info">
              Page {page} of {data.info.pages}
            </span>
            <button
              onClick={handleNextPage}
              disabled={!data.info.next}
              className="pagination-button"
            >
              Next
            </button>
          </div>
        </>
      )}

      {data && data.results.length === 0 && !isLoading && (
        <div className="no-results">
          <p>No characters found</p>
        </div>
      )}
    </div>
  );
};
