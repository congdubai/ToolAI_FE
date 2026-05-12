import React from 'react';
import { useApp } from '../context/AppContext';

export const VideoSettings = () => {
  const { settings, setSettings } = useApp();

  return (
    <div className="p-6 bg-slate-800 rounded-xl shadow-lg mt-6">
      <h2 className="text-2xl font-bold text-white mb-6">Video Settings</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-2">Visual Style</label>
          <select 
            value={settings.style}
            onChange={(e) => setSettings({...settings, style: e.target.value})}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-sm outline-none"
          >
            <option>Modern</option>
            <option>Cinematic</option>
            <option>Retro</option>
            <option>Minimalist</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-2">Subtitles</label>
          <select 
            value={settings.subtitleStyle}
            onChange={(e) => setSettings({...settings, subtitleStyle: e.target.value})}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-sm outline-none"
          >
            <option>White with Shadow</option>
            <option>Yellow Box</option>
            <option>Dynamic Kinetic</option>
          </select>
        </div>
        <div className="flex items-center gap-3 h-full pt-6">
          <input 
            type="checkbox" 
            checked={settings.music}
            onChange={(e) => setSettings({...settings, music: e.target.checked})}
            className="w-5 h-5 rounded bg-slate-900 border-slate-700 text-indigo-600 focus:ring-indigo-500"
          />
          <span className="text-sm font-medium text-slate-300">Background Music</span>
        </div>
      </div>
    </div>
  );
};
