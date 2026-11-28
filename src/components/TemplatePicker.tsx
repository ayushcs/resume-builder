import React from 'react';
import { Check } from 'lucide-react';
import { ACCENT_COLORS, TEMPLATE_OPTIONS } from '../data/defaults';
import type { FontScale, PaperSize, ResumeSettings, TemplateId } from '../types/resume';

interface TemplatePickerProps {
  settings: ResumeSettings;
  onChange: (next: ResumeSettings) => void;
}

export const TemplatePicker: React.FC<TemplatePickerProps> = ({
  settings,
  onChange,
}) => {
  const update = <K extends keyof ResumeSettings>(
    key: K,
    value: ResumeSettings[K]
  ) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <div className="design-panel">
      <div className="design-group">
        <label className="group-label">Template</label>
        <div className="template-grid">
          {TEMPLATE_OPTIONS.map((tpl) => {
            const active = settings.template === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                className={`template-card ${active ? 'active' : ''}`}
                onClick={() => update('template', tpl.id as TemplateId)}
              >
                <div className="template-card-head">
                  <span className="template-name">{tpl.name}</span>
                  {active && <Check size={14} className="template-check" />}
                </div>
                <span className="template-tagline">{tpl.tagline}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="design-row">
        <div className="design-group">
          <label className="group-label">Accent Color</label>
          <div className="color-swatches">
            {ACCENT_COLORS.map((color) => {
              const active = settings.accentColor === color.value;
              return (
                <button
                  key={color.value}
                  type="button"
                  title={color.name}
                  aria-label={color.name}
                  className={`color-swatch ${active ? 'active' : ''}`}
                  style={{ backgroundColor: color.value }}
                  onClick={() => update('accentColor', color.value)}
                />
              );
            })}
          </div>
        </div>

        <div className="design-group">
          <label className="group-label">Paper Size</label>
          <div className="segmented">
            {(['a4', 'letter'] as PaperSize[]).map((size) => (
              <button
                key={size}
                type="button"
                className={settings.paperSize === size ? 'active' : ''}
                onClick={() => update('paperSize', size)}
              >
                {size.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="design-group">
          <label className="group-label">Text Size</label>
          <div className="segmented">
            {(
              [
                { id: 'sm', label: 'Compact' },
                { id: 'md', label: 'Standard' },
                { id: 'lg', label: 'Large' },
              ] as Array<{ id: FontScale; label: string }>
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={settings.fontScale === opt.id ? 'active' : ''}
                onClick={() => update('fontScale', opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
