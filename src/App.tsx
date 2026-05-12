import { AppProvider } from './context/AppContext';
import { CharacterSetup } from './components/CharacterSetup';
import { ScriptEditor } from './components/ScriptEditor';
import { VideoSettings } from './components/VideoSettings';
import { ExportPanel } from './components/ExportPanel';

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-slate-950 text-slate-100 pb-20">
        <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-black tracking-tighter text-indigo-400">AI VIDEO <span className="text-white">CREATOR</span></h1>
            <div className="flex gap-4 text-xs font-medium text-slate-400">
              <span>V1.0 MVP</span>
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-6 py-10 space-y-8">
          <section>
            <CharacterSetup />
          </section>
          
          <section>
            <ScriptEditor />
          </section>

          <section className="grid grid-cols-1 gap-8">
            <VideoSettings />
          </section>

          <section>
            <ExportPanel />
          </section>
        </main>
      </div>
    </AppProvider>
  );
}

export default App;
