'use client';

import { Calendar, FileText, Image as ImageIcon, MapPin, Tag, Type } from 'lucide-react';
import { useState } from 'react';
import { Field, fieldProps } from '@/components/ui/Field';
import { useToast } from '@/context/ToastContext';
import { PRESET_THUMBNAILS } from '@/data/community';
import { fromDateInput, toDateInput, tomorrow } from '@/lib/dates';
import { validateEventInput, type FieldErrors } from '@/lib/validation';
import { EVENT_TYPES, type EventInput, type EventType } from '@/types/event';

interface EventFormProps {
  initial?: EventInput;
  submitLabel: string;
  onSubmit: (input: EventInput) => Promise<void>;
}

// Used by the Create Event page and by the Update Event window.
export function EventForm({ initial, submitLabel, onSubmit }: EventFormProps) {
  const [form, setForm] = useState({
    title: initial?.title ?? '',
    description: initial?.description ?? '',
    eventType: initial?.eventType ?? ('' as EventType),
    thumbnailUrl: initial?.thumbnailUrl ?? '',
    location: initial?.location ?? '',
    eventDate: initial ? toDateInput(new Date(initial.eventDate)) : '',
  });
  const [errors, setErrors] = useState<FieldErrors<EventInput>>({});
  const [saving, setSaving] = useState(false);
  const { showToast } = useToast();

  const set = (name: keyof EventInput, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };
  const bind = (name: keyof EventInput) => ({
    ...fieldProps(`event-${name}`, errors[name]),
    value: form[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      set(name, e.target.value),
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const input: EventInput = {
      title: form.title.trim(),
      description: form.description.trim(),
      eventType: form.eventType,
      thumbnailUrl: form.thumbnailUrl.trim(),
      location: form.location.trim(),
      eventDate: fromDateInput(form.eventDate),
    };
    const found = validateEventInput(input);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      showToast('Please fix the highlighted fields.', 'error');
      return;
    }
    setSaving(true);
    try {
      await onSubmit(input);
    } catch (error) {
      showToast((error as Error).message, 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <Field id="event-title" label="Event Title" icon={Type} error={errors.title}>
        <input
          {...bind('title')}
          type="text"
          placeholder="e.g., Winter Clothes Distribution – Mirpur 10, Dhaka"
        />
      </Field>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field id="event-eventType" label="Event Type" icon={Tag} error={errors.eventType}>
          <select {...bind('eventType')}>
            <option value="" disabled>
              Select a type
            </option>
            {EVENT_TYPES.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </Field>
        <Field id="event-eventDate" label="Event Date" icon={Calendar} error={errors.eventDate}>
          <input {...bind('eventDate')} type="date" min={tomorrow()} />
        </Field>
      </div>

      <Field id="event-location" label="Location" icon={MapPin} error={errors.location}>
        <input {...bind('location')} type="text" placeholder="e.g., Mirpur 10, Dhaka" />
      </Field>

      <div>
        <Field
          id="event-thumbnailUrl"
          label="Thumbnail Image URL"
          icon={ImageIcon}
          error={errors.thumbnailUrl}
        >
          <input {...bind('thumbnailUrl')} type="url" placeholder="https://..." />
        </Field>
        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-500 dark:text-purple-300/75">
            Or pick a ready photo:
          </span>
          {PRESET_THUMBNAILS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => set('thumbnailUrl', preset.url)}
              className="text-xs px-3 py-2 rounded-lg border border-purple-200 dark:border-purple-500/35 bg-purple-50 dark:bg-[#1E0B3B] text-slate-700 dark:text-purple-200 hover:border-amber-400 hover:text-fuchsia-600 dark:hover:text-amber-300 transition-colors cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <Field id="event-description" label="Description" icon={FileText} error={errors.description}>
        <textarea
          {...bind('description')}
          rows={4}
          placeholder="Describe what volunteers will do, the meeting point, and what to bring..."
        />
      </Field>

      <button
        type="submit"
        disabled={saving}
        className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white btn-luxury-primary cursor-pointer disabled:opacity-60"
      >
        {saving ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
}
