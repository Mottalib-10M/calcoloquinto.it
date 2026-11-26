/** Champ date du site (calendrier natif du navigateur). Valeur = numéro de jour depuis 1970-01-01 (engine/dates.ts) ;
 *  un champ vidé garde la dernière date valable, jamais une date fausse. */
const MS = 86_400_000;
interface Props { id: string; label: string; value: number; onChange: (v: number) => void; help?: string }
export default function DateField({ id, label, value, onChange, help }: Props) {
  const iso = new Date(value * MS).toISOString().slice(0, 10);
  return (
    <div className="grid grid-rows-subgrid row-span-3 content-start gap-y-0">
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-navy-700">{label}</label>
      <input id={id} type="date" value={iso} min="1990-01-01" max="2040-12-31"
        onChange={(e) => { const t = Date.parse(e.target.value + 'T00:00:00Z'); if (Number.isFinite(t)) onChange(Math.round(t / MS)); }}
        aria-describedby={help ? `${id}-help` : undefined}
        className="tabular-nums w-full rounded-lg border border-navy-300 bg-white h-12 px-4 text-lg text-navy-900 focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-500/20" />
      {help && <p id={`${id}-help`} className="mt-1 text-xs text-navy-700">{help}</p>}
    </div>
  );
}
