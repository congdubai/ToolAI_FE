import React, { createContext, useContext, useState, type ReactNode } from 'react';

export interface Character {
  id: string;
  name: string;
  image: string; // Base64 or local URL
  voiceId: string;
}

export interface DialogueLine {
  speaker: string;
  text: string;
}

export interface VideoSettings {
  style: string;
  music: boolean;
  subtitleStyle: string;
}

interface AppContextType {
  characters: Character[];
  setCharacters: React.Dispatch<React.SetStateAction<Character[]>>;
  script: DialogueLine[];
  setScript: React.Dispatch<React.SetStateAction<DialogueLine[]>>;
  settings: VideoSettings;
  setSettings: React.Dispatch<React.SetStateAction<VideoSettings>>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [script, setScript] = useState<DialogueLine[]>([]);
  const [settings, setSettings] = useState<VideoSettings>({
    style: 'Modern',
    music: true,
    subtitleStyle: 'White with Shadow',
  });

  return (
    <AppContext.Provider value={{ characters, setCharacters, script, setScript, settings, setSettings }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
