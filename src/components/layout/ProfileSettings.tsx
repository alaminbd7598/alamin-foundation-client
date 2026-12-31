'use client';

import { Image as ImageIcon, User as UserIcon } from 'lucide-react';
import { useState } from 'react';
import { Field, fieldProps } from '@/components/ui/Field';
import { Modal } from '@/components/ui/Modal';
import { Avatar } from '@/components/ui/Photo';
import { useToast } from '@/context/ToastContext';
import { useAuth } from '@/hooks/useAuth';
import { validateName, validatePhoto } from '@/lib/validation';
import type { User } from '@/types/event';

export function ProfileSettings({ user, onClose }: { user: User; onClose: () => void }) {
  const [name, setName] = useState(user.name);
  const [photoURL, setPhotoURL] = useState(user.photoURL);
  const [errors, setErrors] = useState<{ name?: string; photo?: string }>({});
  const [saving, setSaving] = useState(false);
  const { updateProfile } = useAuth();
  const { showToast } = useToast();

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = { name: validateName(name), photo: validatePhoto(photoURL) };
    setErrors(found);
    if (found.name || found.photo) return;

    setSaving(true);
    try {
      await updateProfile({ name: name.trim(), photoURL: photoURL.trim() });
      showToast('Profile updated successfully!', 'success');
      onClose();
    } catch (error) {
      showToast((error as Error).message, 'error');
      setSaving(false);
    }
  };

  return (
    <Modal title="Profile Settings" onClose={onClose}>
      <form onSubmit={handleSave} noValidate className="space-y-4">
        <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-purple-50/70 dark:bg-[#0E041D] border border-purple-200/70 dark:border-purple-500/25">
          <Avatar
            src={photoURL}
            name={name}
            className="w-14 h-14 rounded-2xl border-2 border-fuchsia-500/60 shrink-0"
          />
          <div className="min-w-0">
            <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{name}</p>
            <p className="text-xs text-slate-500 dark:text-purple-300/70 truncate mt-0.5">
              {user.email}
            </p>
          </div>
        </div>
        <Field id="settings-name" label="Display Name" icon={UserIcon} error={errors.name}>
          <input
            {...fieldProps('settings-name', errors.name)}
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Field>
        <Field id="settings-photo" label="Photo URL" icon={ImageIcon} error={errors.photo}>
          <input
            {...fieldProps('settings-photo', errors.photo)}
            type="url"
            placeholder="https://..."
            value={photoURL}
            onChange={(e) => setPhotoURL(e.target.value)}
          />
        </Field>
        <button
          type="submit"
          disabled={saving}
          className="w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white btn-luxury-primary cursor-pointer disabled:opacity-60"
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </Modal>
  );
}
