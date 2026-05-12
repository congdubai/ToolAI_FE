import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

export const ExportPanel = () => {
  const { script, characters, settings } = useApp();
  const [jobId, setJobId] = useState<string | null>(null);
  const [status, setStatus] = useState<string>('IDLE');
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const startRendering = async () => {
    setStatus('STARTING');
    try {
      const response = await fetch('http://localhost:8080/api/video/render', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          script: script.map(line => ({
            character: line.speaker,
            text: line.text
          })),
          characterVoiceIds: characters.reduce((acc, c) => ({
            ...acc, [c.name]: c.voiceId
          }), {}),
          characterImagePaths: characters.reduce((acc, c) => ({
            ...acc, [c.name]: c.image
          }), {})
        }),
      });
      const data = await response.json();
      setJobId(data.jobId);
      setStatus('PROCESSING');
    } catch (error) {
      console.error(error);
      setStatus('FAILED');
    }
  };

  useEffect(() => {
    let interval: any;
    if (jobId && status === 'PROCESSING') {
      interval = setInterval(async () => {
        try {
          const response = await fetch(`http://localhost:8080/api/video/status/${jobId}`);
          const data = await response.json();
          if (data.status.startsWith('COMPLETED')) {
            setStatus('COMPLETED');
            setDownloadUrl(data.status.split(': ')[1]);
            clearInterval(interval);
          } else if (data.status.startsWith('FAILED')) {
            setStatus('FAILED');
            clearInterval(interval);
          }
        } catch (error) {
          console.error(error);
        }
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [jobId, status]);

  return (
    <div className="p-6 bg-slate-800 rounded-xl shadow-lg mt-6 border-t-4 border-indigo-500">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Export Video</h2>
          <p className="text-slate-400 text-sm mt-1">Ready to render? Click the button to start.</p>
        </div>

        <div className="flex-1 max-w-md w-full">
          {status === 'PROCESSING' && (
            <div className="w-full bg-slate-700 rounded-full h-4 overflow-hidden">
              <div className="bg-indigo-500 h-full animate-pulse" style={{ width: '100%' }}></div>
            </div>
          )}
          {status === 'COMPLETED' && (
            <div className="text-green-400 text-sm font-medium text-center">Rendering Complete!</div>
          )}
          {status === 'FAILED' && (
            <div className="text-red-400 text-sm font-medium text-center">Rendering Failed</div>
          )}
        </div>

        <div className="flex gap-4">
          {status === 'COMPLETED' && downloadUrl ? (
            <a
              href={`http://localhost:8080/api/video/download/${jobId}`}
              target="_blank"
              className="px-8 py-3 bg-green-600 hover:bg-green-500 rounded-xl font-bold transition-all shadow-lg shadow-green-900/20"
            >
              Download MP4
            </a>
          ) : (
            <button
              onClick={startRendering}
              disabled={status === 'PROCESSING' || status === 'STARTING'}
              className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 rounded-xl font-bold transition-all shadow-lg shadow-indigo-900/20"
            >
              {status === 'PROCESSING' ? 'Rendering...' : 'Generate Video'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
