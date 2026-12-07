import { useTranslation } from 'react-i18next';
import { Paperclip } from 'lucide-react';
import { api } from '../../lib/api';
import { preparePhoto } from '../../lib/image';

/** Upload a slip: photos are made smaller on the phone first; a PDF goes as it is. */
export async function uploadSlip(url: string, file: File) {
  await api.postFile(url, file.type.startsWith('image/') ? await preparePhoto(file, 1600, 0.82) : file);
}

/** Optional slip or receipt: pick a photo or PDF, or (when one is kept at keptUrl) view, replace or remove it. */
export function SlipPicker({ keptUrl, file, removed, onFile, onRemove }: { keptUrl?: string | null; file: File | null; removed?: boolean; onFile: (f: File | null) => void; onRemove?: () => void }) {
  const { t } = useTranslation();
  const kept = !!keptUrl && !removed && !file;
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
        {t('budget.slip.label')} <span className="font-normal text-slate-500">({t('budget.slip.optional')})</span>
      </p>
      {kept ? (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <a href={keptUrl!} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 font-medium text-brand-700 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-brand-300 dark:ring-slate-700">
            <Paperclip className="size-4" /> {t('budget.slip.view')}
          </a>
          <label className="cursor-pointer rounded-xl px-3 py-2 font-medium text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-900">
            {t('budget.slip.replace')}
            <input type="file" accept="image/*,application/pdf" className="sr-only" onChange={(e) => onFile(e.target.files?.[0] ?? null)} />
          </label>
          <button type="button" onClick={() => onRemove?.()} className="rounded-xl px-3 py-2 font-medium text-rose-600 hover:bg-white dark:hover:bg-slate-900">
            {t('budget.slip.remove')}
          </button>
        </div>
      ) : (
        <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-slate-300 px-3 py-3 text-sm hover:border-brand-400 dark:border-slate-700">
          <Paperclip className="size-5 shrink-0 text-brand-700 dark:text-brand-300" />
          <span className="min-w-0 flex-1 truncate">{file ? file.name : t('budget.slip.add')}</span>
          {file && (
            <button type="button" className="text-xs font-medium text-slate-500" onClick={(e) => { e.preventDefault(); onFile(null); }}>
              {t('budget.slip.clear')}
            </button>
          )}
          <input id="budget-slip" type="file" accept="image/*,application/pdf" className="sr-only" onChange={(e) => onFile(e.target.files?.[0] ?? null)} />
        </label>
      )}
    </div>
  );
}
