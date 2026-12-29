import React, { useRef, useState } from 'react';
import { Plus, RotateCcw, Trash2, Upload } from 'lucide-react';
import { ACCENT_THEMES, AccentThemeKey, CVData } from '../data/cvData';

interface CVEditorProps {
  data: CVData;
  onChange: (next: CVData) => void;
  onReset: () => void;
}

export const CVEditor: React.FC<CVEditorProps> = ({ data, onChange, onReset }) => {
  const [newProgram, setNewProgram] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateField = <K extends keyof CVData>(key: K, value: CVData[K]) => {
    onChange({ ...data, [key]: value });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('photoUrl', reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const addProgram = () => {
    const trimmed = newProgram.trim();
    if (!trimmed) return;
    updateField('programs', [...data.programs, trimmed]);
    setNewProgram('');
  };

  const removeProgram = (idx: number) => {
    updateField(
      'programs',
      data.programs.filter((_, i) => i !== idx)
    );
  };

  const updateSkill = (id: string, patch: { name?: string; level?: number }) => {
    updateField(
      'skills',
      data.skills.map((s) => (s.id === id ? { ...s, ...patch } : s))
    );
  };

  const addSkill = () => {
    updateField('skills', [
      ...data.skills,
      { id: `sk-${Date.now()}`, name: 'Nueva habilidad', level: 85 },
    ]);
  };

  const removeSkill = (id: string) => {
    updateField(
      'skills',
      data.skills.filter((s) => s.id !== id)
    );
  };

  const updateEducation = (
    id: string,
    patch: { institution?: string; degree?: string; period?: string }
  ) => {
    updateField(
      'education',
      data.education.map((ed) => (ed.id === id ? { ...ed, ...patch } : ed))
    );
  };

  const addEducation = () => {
    updateField('education', [
      ...data.education,
      {
        id: `ed-${Date.now()}`,
        institution: 'Nueva institución',
        degree: 'Título o carrera',
        period: '2026',
      },
    ]);
  };

  const removeEducation = (id: string) => {
    updateField(
      'education',
      data.education.filter((ed) => ed.id !== id)
    );
  };

  const updateExperience = (
    id: string,
    patch: { role?: string; company?: string; period?: string; description?: string }
  ) => {
    updateField(
      'experience',
      data.experience.map((ex) => (ex.id === id ? { ...ex, ...patch } : ex))
    );
  };

  const addExperience = () => {
    updateField('experience', [
      ...data.experience,
      {
        id: `ex-${Date.now()}`,
        role: 'Nuevo cargo',
        company: 'Empresa / Freelance',
        period: '2026',
        description: 'Descripción breve de responsabilidades y logros.',
      },
    ]);
  };

  const removeExperience = (id: string) => {
    updateField(
      'experience',
      data.experience.filter((ex) => ex.id !== id)
    );
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Appearance Controls */}
      <section className="bg-white rounded-2xl border border-zinc-200 p-5 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-base font-bold text-[#18191b]">
            Estilo visual
          </h2>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-[#18191b] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restaurar original</span>
          </button>
        </div>

        <div>
          <label className="block text-xs font-medium text-zinc-600 mb-2">
            Color de acento
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(Object.keys(ACCENT_THEMES) as AccentThemeKey[]).map((key) => {
              const t = ACCENT_THEMES[key];
              const active = data.accentTheme === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => updateField('accentTheme', key)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'border-[#18191b] bg-zinc-100 text-[#18191b]'
                      : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-[#18191b] shrink-0"
                    style={{ backgroundColor: t.accent }}
                    aria-hidden="true"
                  />
                  <span className="truncate">{t.label.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-zinc-600 mb-2">
              Tratamiento de foto
            </label>
            <div className="flex items-center gap-1 p-1 bg-zinc-100 rounded-lg">
              {(
                [
                  { id: 'original', label: 'Original' },
                  { id: 'muted', label: 'Suave' },
                  { id: 'bw', label: 'B / N' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateField('photoFilter', opt.id)}
                  className={`flex-1 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    data.photoFilter === opt.id
                      ? 'bg-white text-[#18191b] shadow-sm'
                      : 'text-zinc-600 hover:text-[#18191b]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-600 mb-2">
              Cambiar fotografía
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 text-xs font-semibold text-[#18191b] transition-colors cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Subir otra foto</span>
            </button>
          </div>
        </div>
      </section>

      {/* Personal Details */}
      <section className="bg-white rounded-2xl border border-zinc-200 p-5 space-y-4">
        <h2 className="font-display text-base font-bold text-[#18191b]">
          Datos principales
        </h2>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-zinc-600 mb-1">
              Nombre
            </label>
            <input
              type="text"
              value={data.firstName}
              onChange={(e) => updateField('firstName', e.target.value)}
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-[#18191b] focus:outline-none focus:border-[#18191b]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-600 mb-1">
              Apellido
            </label>
            <input
              type="text"
              value={data.lastName}
              onChange={(e) => updateField('lastName', e.target.value)}
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-[#18191b] focus:outline-none focus:border-[#18191b]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-zinc-600 mb-1">
            Título / Rol
          </label>
          <input
            type="text"
            value={data.roleTitle}
            onChange={(e) => updateField('roleTitle', e.target.value)}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-[#18191b] focus:outline-none focus:border-[#18191b]"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-zinc-600 mb-1">
            Resumen breve (bajo el título)
          </label>
          <textarea
            rows={3}
            value={data.introSummary}
            onChange={(e) => updateField('introSummary', e.target.value)}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-[#18191b] focus:outline-none focus:border-[#18191b]"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-zinc-600 mb-1">
            Perfil (columna izquierda)
          </label>
          <textarea
            rows={4}
            value={data.profileText}
            onChange={(e) => updateField('profileText', e.target.value)}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-[#18191b] focus:outline-none focus:border-[#18191b]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-zinc-600 mb-1">
              Correo electrónico
            </label>
            <input
              type="email"
              value={data.email}
              onChange={(e) => updateField('email', e.target.value)}
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-[#18191b] focus:outline-none focus:border-[#18191b]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-600 mb-1">
              Teléfono
            </label>
            <input
              type="text"
              value={data.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-[#18191b] focus:outline-none focus:border-[#18191b]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-600 mb-1">
              Ubicación
            </label>
            <input
              type="text"
              value={data.location}
              onChange={(e) => updateField('location', e.target.value)}
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-[#18191b] focus:outline-none focus:border-[#18191b]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-600 mb-1">
              Instagram
            </label>
            <input
              type="text"
              value={data.instagram}
              onChange={(e) => updateField('instagram', e.target.value)}
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-[#18191b] focus:outline-none focus:border-[#18191b]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-zinc-600 mb-1">
            Portafolio / Enlace
          </label>
          <input
            type="text"
            value={data.portfolioUrl}
            onChange={(e) => updateField('portfolioUrl', e.target.value)}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-[#18191b] focus:outline-none focus:border-[#18191b]"
          />
        </div>
      </section>

      {/* Programs */}
      <section className="bg-white rounded-2xl border border-zinc-200 p-5 space-y-3">
        <h2 className="font-display text-base font-bold text-[#18191b]">
          Programas y herramientas
        </h2>
        <div className="flex flex-wrap gap-2">
          {data.programs.map((program, idx) => (
            <span
              key={`${program}-${idx}`}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-300 text-xs font-medium text-[#18191b]"
            >
              <span>{program}</span>
              <button
                type="button"
                onClick={() => removeProgram(idx)}
                aria-label={`Quitar ${program}`}
                className="text-zinc-500 hover:text-red-600 cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Agregar herramienta (ej. Notion)"
            value={newProgram}
            onChange={(e) => setNewProgram(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addProgram();
              }
            }}
            className="flex-1 rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:border-[#18191b]"
          />
          <button
            type="button"
            onClick={addProgram}
            className="inline-flex items-center gap-1 px-4 py-2 rounded-lg bg-[#18191b] text-white text-xs font-semibold hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Agregar</span>
          </button>
        </div>
      </section>

      {/* Skills */}
      <section className="bg-white rounded-2xl border border-zinc-200 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-bold text-[#18191b]">
            Habilidades
          </h2>
          <button
            type="button"
            onClick={addSkill}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#18191b] hover:underline cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Agregar</span>
          </button>
        </div>

        <div className="space-y-2.5">
          {data.skills.map((skill) => (
            <div key={skill.id} className="flex items-center gap-2">
              <input
                type="text"
                value={skill.name}
                onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
                className="flex-1 rounded-lg border border-zinc-300 px-3 py-1.5 text-sm focus:outline-none focus:border-[#18191b]"
              />
              <input
                type="number"
                min={0}
                max={100}
                value={skill.level ?? ''}
                onChange={(e) =>
                  updateSkill(skill.id, {
                    level: e.target.value ? Number(e.target.value) : undefined,
                  })
                }
                aria-label="Porcentaje de dominio"
                className="w-16 rounded-lg border border-zinc-300 px-2 py-1.5 text-sm font-mono tabular-nums text-center focus:outline-none focus:border-[#18191b]"
              />
              <button
                type="button"
                onClick={() => removeSkill(skill.id)}
                aria-label="Eliminar habilidad"
                className="p-1.5 text-zinc-400 hover:text-red-600 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="bg-white rounded-2xl border border-zinc-200 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-bold text-[#18191b]">
            Educación
          </h2>
          <button
            type="button"
            onClick={addEducation}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#18191b] hover:underline cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Agregar</span>
          </button>
        </div>

        <div className="space-y-4">
          {data.education.map((edu) => (
            <div
              key={edu.id}
              className="rounded-xl bg-zinc-50 border border-zinc-200 p-3 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={edu.institution}
                  onChange={(e) =>
                    updateEducation(edu.id, { institution: e.target.value })
                  }
                  placeholder="Institución"
                  className="flex-1 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-sm font-medium focus:outline-none focus:border-[#18191b]"
                />
                <button
                  type="button"
                  onClick={() => removeEducation(edu.id)}
                  aria-label="Eliminar estudio"
                  className="p-1.5 text-zinc-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) =>
                    updateEducation(edu.id, { degree: e.target.value })
                  }
                  placeholder="Carrera o título"
                  className="col-span-2 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#18191b]"
                />
                <input
                  type="text"
                  value={edu.period}
                  onChange={(e) =>
                    updateEducation(edu.id, { period: e.target.value })
                  }
                  placeholder="Periodo"
                  className="rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs font-mono focus:outline-none focus:border-[#18191b]"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="bg-white rounded-2xl border border-zinc-200 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-bold text-[#18191b]">
            Experiencia laboral
          </h2>
          <button
            type="button"
            onClick={addExperience}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#18191b] hover:underline cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Agregar</span>
          </button>
        </div>

        <div className="space-y-4">
          {data.experience.map((exp) => (
            <div
              key={exp.id}
              className="rounded-xl bg-zinc-50 border border-zinc-200 p-3 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={exp.role}
                  onChange={(e) =>
                    updateExperience(exp.id, { role: e.target.value })
                  }
                  placeholder="Cargo"
                  className="flex-1 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-sm font-medium focus:outline-none focus:border-[#18191b]"
                />
                <button
                  type="button"
                  onClick={() => removeExperience(exp.id)}
                  aria-label="Eliminar experiencia"
                  className="p-1.5 text-zinc-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  value={exp.company}
                  onChange={(e) =>
                    updateExperience(exp.id, { company: e.target.value })
                  }
                  placeholder="Empresa"
                  className="col-span-2 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#18191b]"
                />
                <input
                  type="text"
                  value={exp.period}
                  onChange={(e) =>
                    updateExperience(exp.id, { period: e.target.value })
                  }
                  placeholder="Periodo"
                  className="rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs font-mono focus:outline-none focus:border-[#18191b]"
                />
              </div>
              <textarea
                rows={3}
                value={exp.description}
                onChange={(e) =>
                  updateExperience(exp.id, { description: e.target.value })
                }
                placeholder="Descripción de funciones"
                className="w-full rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#18191b]"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
