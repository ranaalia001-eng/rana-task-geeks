import type { Character } from '../../types';
import { Link } from 'react-router-dom';
import './CharacterCard.css';

interface CharacterCardProps {
  character: Character;
}

export const CharacterCard = ({ character }: CharacterCardProps) => {
  return (
    <Link to={`/character/${character.id}`} className="character-card">
      <img src={character.image} alt={character.name} className="character-image" />
      <div className="character-info">
        <h3 className="character-name">{character.name}</h3>
        <p className="character-status">
          <span className={`status-indicator ${character.status.toLowerCase()}`}></span>
          {character.status} - {character.species}
        </p>
        <p className="character-location">
          <span className="label">Last known location:</span>
          <span className="value">{character.location.name}</span>
        </p>
      </div>
    </Link>
  );
};
