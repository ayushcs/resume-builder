import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileCode2,
  FileText,
  Palette,
  Printer,
  RotateCcw,
  Save,
  Sparkles,
  Upload,
} from 'lucide-react';
import { EditorPanel } from './components/EditorPanel';
import { ResumePreview } from './components/ResumePreview';
import { TemplatePicker } from './components/TemplatePicker';
import {
  DEFAULT_SETTINGS,
  EMPTY_RESUME,
  SAMPLE_RESUME,
} from './data/defaults';
import type { ResumeData, ResumeSettings } from './types/resume';
import {
  loadResumeData,
  loadResumeSettings,
  parseImportedJson,
  saveResumeData,
  saveResumeSettings,
  slugifyFilename,
  triggerFileDownload,
} from './utils/storage';
import resumeStyles from './styles/resume.css?raw';

export function App() {
  const [data, setData] = useState<ResumeData>(() => loadResumeData());
  const [settings, setSettings] = useState<ResumeSettings>(() =>
    loadResumeSettings()
  );
  const [showDesign, setShowDesign] = useState(true);
  const [statusMessage, setStatusMessage] = useState<string>(
    'Auto-saved to browser storage'
  );
  const previewRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const ok = saveResumeData(data);
    if (ok) {
      const time = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
      setStatusMessage(`Saved locally at ${time}`);
    }
  }, [data]);

  useEffect(() => {
    saveResumeSettings(settings);
    document.documentElement.dataset.paperSize = settings.paperSize;
  }, [settings]);

  const handleManualSave = () => {
    const savedData = saveResumeData(data);
    const savedSettings = saveResumeSettings(settings);
    if (savedData && savedSettings) {
      setStatusMessage('Saved to localStorage!');
    } else {
      setStatusMessage('Could not access localStorage');
    }
  };

  const handlePrintPdf = () => {
    const previousTitle = document.title;
    const baseName = slugifyFilename(data.personal.fullName, 'resume');
    document.title = `${baseName}-resume`;
    window.print();
    setTimeout(() => {
      document.title = previousTitle;
    }, 500);
  };

  const handleDownloadJson = () => {
    const baseName = slugifyFilename(data.personal.fullName, 'resume');
    const payload = JSON.stringify({ data, settings }, null, 2);
    triggerFileDownload(
      payload,
      `${baseName}-resume.json`,
      'application/json;charset=utf-8'
    );
    setStatusMessage('Downloaded JSON backup');
  };

  const handleDownloadHtml = () => {
    if (!previewRef.current) return;
    const baseName = slugifyFilename(data.personal.fullName, 'resume');
    const rawTitle = data.personal.fullName
      ? `${data.personal.fullName} — Resume`
      : 'Resume';
    const title = rawTitle
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f1f5f9; padding: 24px; display: flex; justify-content: center; font-family: Inter, system-ui, -apple-system, sans-serif; }
    ${resumeStyles}
    @media print {
      body { background: #fff; padding: 0; }
      .resume-sheet { box-shadow: none !important; margin: 0 !important; }
    }
  </style>
</head>
<body>
  ${previewRef.current.outerHTML}
</body>
</html>`;
    triggerFileDownload(html, `${baseName}-resume.html`, 'text/html;charset=utf-8');
    setStatusMessage('Downloaded standalone HTML');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const imported = parseImportedJson(text);
      setData(imported.data);
      if (imported.settings) {
        setSettings((prev) => ({ ...prev, ...imported.settings }));
      }
      setStatusMessage(`Imported ${file.name}`);
    } catch (err) {
      setStatusMessage(
        err instanceof Error ? err.message : 'Failed to import JSON file'
      );
    } finally {
      e.target.value = '';
    }
  };

  const handleLoadSample = () => {
    setData(structuredClone(SAMPLE_RESUME));
    setStatusMessage('Loaded sample resume');
  };

  const handleClearAll = () => {
    if (
      window.confirm(
        'Clear all resume fields and start from a blank template? Your current localStorage copy will be replaced.'
      )
    ) {
      setData(structuredClone(EMPTY_RESUME));
      setSettings({ ...DEFAULT_SETTINGS, template: settings.template });
      setStatusMessage('Cleared to blank resume');
    }
  };

  return (
    <div className="app-root">
      <header className="topbar no-print">
        <div className="brand">
          <div className="brand-mark">
            <FileText size={18} />
          </div>
          <div>
            <h1>ResumeForge</h1>
            <span className="brand-sub">
              No login • Saved locally in your browser
            </span>
          </div>
        </div>

        <div className="save-pill" role="status" aria-live="polite">
          <CheckCircle2 size={14} />
          <span>{statusMessage}</span>
        </div>

        <div className="topbar-actions">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setShowDesign((prev) => !prev)}
            title="Toggle template and theme controls"
          >
            <Palette size={15} />
            <span>{showDesign ? 'Hide Templates' : 'Templates'}</span>
          </button>

          <button
            type="button"
            className="btn btn-ghost"
            onClick={handleLoadSample}
            title="Fill with sample resume data"
          >
            <Sparkles size={15} />
            <span>Sample</span>
          </button>

          <button
            type="button"
            className="btn btn-ghost"
            onClick={handleClearAll}
            title="Start blank"
          >
            <RotateCcw size={15} />
            <span>Clear</span>
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleManualSave}
            title="Save to browser localStorage"
          >
            <Save size={15} />
            <span>Save</span>
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => fileInputRef.current?.click()}
            title="Import a saved JSON resume"
          >
            <Upload size={15} />
            <span>Import</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={handleImportFile}
          />

          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleDownloadJson}
            title="Download editable JSON backup"
          >
            <Download size={15} />
            <span>JSON</span>
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleDownloadHtml}
            title="Download standalone HTML resume"
          >
            <FileCode2 size={15} />
            <span>HTML</span>
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={handlePrintPdf}
            title="Print or Save as PDF"
          >
            <Printer size={15} />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </header>

      <main className="workspace">
        <section className="left-column no-print" aria-label="Resume Editor">
          {showDesign && (
            <TemplatePicker settings={settings} onChange={setSettings} />
          )}
          <EditorPanel data={data} onChange={setData} />
        </section>

        <section className="preview-column" aria-label="Resume Preview">
          <div className="preview-stage">
            <ResumePreview
              data={data}
              settings={settings}
              previewRef={previewRef}
            />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
