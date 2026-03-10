import { characters } from '../data/receipts';

interface CharacterDossierProps {
  onClose: () => void;
}

export function CharacterDossier({ onClose }: CharacterDossierProps) {
  const getRankIcon = (rank: string) => {
    switch (rank) {
      case 'Junior':
        return '⭐';
      case 'Senior':
        return '⭐⭐';
      case 'Executive':
        return '⭐⭐⭐';
      default:
        return '';
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/80 z-50 p-4">
      <div className="bg-slate-200 border-4 border-slate-900 p-6 max-w-md w-full pixel-corners max-h-[600px] overflow-y-auto">
        <h1 className="text-slate-900 mb-4 text-center pixel-text text-sm">
          CHARACTER DOSSIER
        </h1>

        <div className="space-y-2 mb-6">
          {characters.map((character, index) => (
            <div
              key={index}
              className="bg-white border-2 border-slate-700 p-3 flex justify-between items-center"
            >
              <div className="pixel-text text-slate-900 text-[10px]">
                {character.name}
              </div>
              <div className="pixel-text text-slate-700 text-[10px] flex items-center gap-2">
                <span>{character.rank}</span>
                <span>{getRankIcon(character.rank)}</span>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="w-full bg-slate-700 hover:bg-slate-600 text-white border-4 border-slate-900 py-3 pixel-text text-xs transition-colors pixel-corners"
        >
          CLOSE
        </button>
      </div>
    </div>
  );
}
