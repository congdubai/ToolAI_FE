import React from 'react';
import { useApp, type Character } from '../context/AppContext';

const VOICES = [
  { id: '21m00Tcm4TlvDq8ikWAM', name: 'Rachel' },
  { id: 'AZnzlk1Xhk9WOUz8mebn', name: 'Domi' },
  { id: 'EXAVITQu4vr4ARTe7Lrs', name: 'Bella' },
  { id: 'GBv7mTt0atIp3Br8iCZE', name: 'Thomas' },
];

export const CharacterSetup = () => {
  const { characters, setCharacters } = useApp();

  const addCharacter = () => {
    const newChar: Character = {
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      image: '',
      voiceId: VOICES[0].id,
    };
    setCharacters([...characters, newChar]);
  };

  const updateCharacter = (id: string, updates: Partial<Character>) => {
    setCharacters(characters.map(c => c.id === id ? { ...c, ...updates } : c));
  };

  const handleImageUpload = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateCharacter(id, { image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="p-6 bg-slate-800 rounded-xl shadow-lg">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Character Setup</h2>
        <button
          onClick={addCharacter}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors text-sm font-medium"
        >
          + Add Character
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {characters.map((char) => (
          <div key={char.id} className="p-4 border border-slate-700 rounded-lg bg-slate-900/50">
            <div className="flex gap-4">
              <div className="w-24 h-24 bg-slate-800 rounded-lg flex-shrink-0 overflow-hidden relative group border-2 border-dashed border-slate-600">
                {char.image ? (
                  <img src={char.image} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <span className="absolute inset-0 flex items-center justify-center text-slate-500 text-xs">No Image</span>
                )}
                <input
                  type="file"
                  onChange={(e) => handleImageUpload(char.id, e)}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>
              <div className="flex-1 space-y-3">
                <input
                  type="text"
                  placeholder="Character Name"
                  value={char.name}
                  onChange={(e) => updateCharacter(char.id, { name: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
                <select
                  value={char.voiceId}
                  onChange={(e) => updateCharacter(char.id, { voiceId: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  {VOICES.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
