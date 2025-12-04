import { useParams, Link } from 'react-router-dom';
import { useCharacter, useCharacterEpisodes } from '../../hooks';
import './CharacterDetailPage.css';

export const CharacterDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const characterId = parseInt(id || '0', 10);

  const { data: character, isLoading, isError, error } = useCharacter(characterId);
  const { data: episodes, isLoading: episodesLoading } = useCharacterEpisodes(
    character?.episode || []
  );

  if (isLoading) {
    return (
      <div className="character-detail-page">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  if (isError || !character) {
    return (
      <div className="character-detail-page">
        <div className="error">
          {error instanceof Error ? error.message : 'Not found'}
        </div>
        <Link to="/" className="back-link">
          ← Back
        </Link>
      </div>
    );
  }

  return (
    <div className="character-detail-page">
      <Link to="/" className="back-link">
        ← Back
      </Link>

      <div className="character-detail-container">
        <div className="character-header">
          <img src={character.image} alt={character.name} className="character-detail-image" />
          <div className="character-main-info">
            <h1 className="character-title">{character.name}</h1>
            <div className="info-row">
              <span className={`status-badge ${character.status.toLowerCase()}`}>
                {character.status}
              </span>
              <span className="species-badge">{character.species}</span>
              {character.type && <span className="type-badge">{character.type}</span>}
            </div>
            <div className="detail-group">
              <h3>Gender</h3>
              <p>{character.gender}</p>
            </div>
            <div className="detail-group">
              <h3>Origin</h3>
              <p>{character.origin.name}</p>
            </div>
            <div className="detail-group">
              <h3>Last Known Location</h3>
              <p>{character.location.name}</p>
            </div>
          </div>
        </div>

        <div className="episodes-section">
          <h2>Episodes ({character.episode.length})</h2>
          {episodesLoading && <p className="loading-text">Loading...</p>}
          {episodes && episodes.length > 0 && (
            <div className="episodes-grid">
              {episodes.map((episode) => (
                <div key={episode.id} className="episode-card">
                  <div className="episode-number">{episode.episode}</div>
                  <div className="episode-info">
                    <h3 className="episode-name">{episode.name}</h3>
                    <p className="episode-air-date">{episode.air_date}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
