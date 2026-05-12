import React, { useState } from 'react';
import { useApp, type DialogueLine } from '../context/AppContext';

export const ScriptEditor = () => {
  const { script, setScript, characters } = useApp();
  const [topic, setTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const addLine = () => {
    setScript([...script, { speaker: characters[0]?.name || '', text: '' }]);
  };

  const updateLine = (index: number, updates: Partial<DialogueLine>) => {
    const newScript = [...script];
    newScript[index] = { ...newScript[index], ...updates };
    setScript(newScript);
  };

  const removeLine = (index: number) => {
    setScript(script.filter((_, i) => i !== index));
  };

  const generateWithAI = async () => {
    if (!topic) return alert('Enter a topic first');
    setIsGenerating(true);
    try {
      const response = await fetch('http://localhost:8080/api/script/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, characters: characters.map(c => c.name) }),
      });
      const data = await response.json();
      // GPT returns an object with the JSON array inside if using json_object mode, 
      // or just the string content if handled simply. 
      // Our backend returns the raw string from GPT.
      const parsed = typeof data === 'string' ? JSON.parse(data) : data;
      // Map character → speaker
      const mapped = parsed.map((l: any) => ({
        speaker: l.character || l.speaker || '',
        text: l.text || ''
      }));
      setScript(mapped);
    } catch (error) {
      console.error(error);
      alert('Failed to generate script');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="p-6 bg-slate-800 rounded-xl shadow-lg mt-6">
      <h2 className="text-2xl font-bold text-white mb-6">Script Editor</h2>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Enter video topic (e.g., A debate about coffee vs tea)"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="flex-1 bg-slate-900 border border-slate-700 rounded-lg p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
        />
        <button
          onClick={generateWithAI}
          disabled={isGenerating}
          className="px-6 py-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 rounded-lg transition-colors font-medium flex items-center"
        >
          {isGenerating ? 'Generating...' : 'AI Generate'}
        </button>
      </div>

      <div className="space-y-4">
        {script.map((line, idx) => (
          <div key={idx} className="flex gap-4 items-start bg-slate-900/30 p-4 rounded-lg">
            <select
              value={line.speaker}
              onChange={(e) => updateLine(idx, { speaker: e.target.value })}
              className="w-40 bg-slate-800 border border-slate-700 rounded p-2 text-sm outline-none"
            >
              <option value="">Select Character</option>
              {characters.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
            <textarea
              value={line.text}
              onChange={(e) => updateLine(idx, { text: e.target.value })}
              className="flex-1 bg-slate-800 border border-slate-700 rounded p-2 text-sm outline-none min-h-[60px]"
              placeholder="What do they say?"
            />
            <button
              onClick={() => removeLine(idx)}
              className="p-2 text-red-400 hover:text-red-300 transition-colors"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={addLine}
        className="mt-6 w-full py-3 border-2 border-dashed border-slate-700 hover:border-slate-500 rounded-xl text-slate-400 transition-all"
      >
        + Add Line
      </button>
    </div>
  );
};
