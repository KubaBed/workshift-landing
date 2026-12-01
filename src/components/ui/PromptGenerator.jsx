import React, { useMemo, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { track, EVENTS } from '../../lib/analytics';
import {
    GENERATOR_COPY,
    GENERATOR_DEFAULTS,
    GENERATOR_FIELDS,
    buildPrompt,
} from '../../data/promptGenerator';

const fieldCls =
    'w-full px-4 py-3 rounded-xl bg-sage border border-black/15 text-black placeholder:text-muted-light ' +
    'focus:outline-none focus:border-lime focus:ring-2 focus:ring-lime/40 font-sans text-base';

function Label({ htmlFor, children }) {
    return (
        <label htmlFor={htmlFor} className="block text-sm font-medium text-black mb-2">
            {children}
        </label>
    );
}

function Choice({ active, onClick, children }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={active}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                active ? 'bg-lime text-black border-lime' : 'bg-transparent text-muted-dark border-black/15 hover:border-black/40'
            }`}
        >
            {children}
        </button>
    );
}

/**
 * Generator promptów bez AI: formularz po lewej, prompt składany na żywo po prawej.
 * Treści i szablon: src/data/promptGenerator.js.
 */
export default function PromptGenerator() {
    const [values, setValues] = useState(GENERATOR_DEFAULTS);
    const [copied, setCopied] = useState(false);
    const prompt = useMemo(() => buildPrompt(values), [values]);
    const set = (key) => (value) => setValues((v) => ({ ...v, [key]: value }));
    const { role, task, context, format, tone, ask } = GENERATOR_FIELDS;

    const copy = async () => {
        if (!prompt) return;
        try {
            await navigator.clipboard.writeText(prompt);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
            track(EVENTS.GENERATOR_COPY, { format: values.format, tone: values.tone, role: values.role ? 'tak' : 'nie' });
        } catch {
            /* schowek niedostępny: tekst nadal da się zaznaczyć ręcznie */
        }
    };

    return (
        <div className="grid gap-6 lg:grid-cols-2 text-left">
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                    <Label htmlFor="pg-task">{task.label}</Label>
                    <textarea
                        id="pg-task"
                        rows={3}
                        value={values.task}
                        onChange={(e) => set('task')(e.target.value)}
                        placeholder={task.placeholder}
                        className={`${fieldCls} resize-y`}
                    />
                </div>

                <div>
                    <Label htmlFor="pg-role">{role.label}</Label>
                    <input
                        id="pg-role"
                        type="text"
                        value={values.role}
                        onChange={(e) => set('role')(e.target.value)}
                        placeholder={role.placeholder}
                        className={fieldCls}
                    />
                    <div className="flex flex-wrap gap-2 mt-2">
                        {role.suggestions.map((s) => (
                            <Choice key={s} active={values.role === s} onClick={() => set('role')(values.role === s ? '' : s)}>
                                {s}
                            </Choice>
                        ))}
                    </div>
                </div>

                <div>
                    <Label htmlFor="pg-context">{context.label}</Label>
                    <textarea
                        id="pg-context"
                        rows={2}
                        value={values.context}
                        onChange={(e) => set('context')(e.target.value)}
                        placeholder={context.placeholder}
                        className={`${fieldCls} resize-y`}
                    />
                </div>

                <fieldset>
                    <legend className="block text-sm font-medium text-black mb-2">{format.label}</legend>
                    <div className="flex flex-wrap gap-2">
                        {format.options.map((o) => (
                            <Choice key={o.key} active={values.format === o.key} onClick={() => set('format')(o.key)}>
                                {o.label}
                            </Choice>
                        ))}
                    </div>
                </fieldset>

                <fieldset>
                    <legend className="block text-sm font-medium text-black mb-2">{tone.label}</legend>
                    <div className="flex flex-wrap gap-2">
                        {tone.options.map((o) => (
                            <Choice key={o.key} active={values.tone === o.key} onClick={() => set('tone')(o.key)}>
                                {o.label}
                            </Choice>
                        ))}
                    </div>
                </fieldset>

                <label className="inline-flex items-center gap-3 text-sm text-black cursor-pointer select-none">
                    <input
                        type="checkbox"
                        checked={values.ask}
                        onChange={(e) => set('ask')(e.target.checked)}
                        className="w-4 h-4 accent-black"
                    />
                    {ask.label}
                </label>
            </form>

            <div className="flex flex-col rounded-2xl bg-black text-sage p-6 min-h-[320px] lg:sticky lg:top-24 self-start w-full">
                <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-sage/60">{GENERATOR_COPY.outputLabel}</span>
                    <button
                        type="button"
                        onClick={() => setValues(GENERATOR_DEFAULTS)}
                        className="inline-flex items-center gap-1.5 text-xs text-sage/60 hover:text-sage transition-colors"
                    >
                        <RotateCcw size={14} /> {GENERATOR_COPY.reset}
                    </button>
                </div>

                {prompt ? (
                    <pre className="flex-1 whitespace-pre-wrap font-sans text-[15px] leading-relaxed text-sage">{prompt}</pre>
                ) : (
                    <p className="flex-1 text-sage/50 leading-relaxed">{GENERATOR_COPY.empty}</p>
                )}

                <button
                    type="button"
                    onClick={copy}
                    disabled={!prompt}
                    className="mt-6 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-lime text-black font-semibold hover:bg-lime/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    {copied ? <Check size={18} /> : <Copy size={18} />}
                    {copied ? GENERATOR_COPY.copied : GENERATOR_COPY.copy}
                </button>
                <p className="mt-3 text-xs text-sage/50 text-center">{GENERATOR_COPY.privacy}</p>
            </div>
        </div>
    );
}
