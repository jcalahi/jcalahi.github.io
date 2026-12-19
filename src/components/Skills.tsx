import { useMemo, useState } from 'react';
import type { Evidence, Skill, SkillGroup } from '../data/cv';

interface Props {
  skills: Skill[];
  evidence: Evidence[];
  initial?: string;
}

const GROUPS: SkillGroup[] = ['Frontend', 'Backend', 'Tooling & quality'];

export default function Skills({ skills, evidence, initial = 'react' }: Props) {
  const [picked, setPicked] = useState(initial);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const e of evidence) for (const id of e.skills) map.set(id, (map.get(id) ?? 0) + 1);
    return map;
  }, [evidence]);

  const active = skills.find((s) => s.id === picked);
  const items = evidence.filter((e) => e.skills.includes(picked));

  return (
    <div className="flex flex-wrap items-start gap-12">
      <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-8">
        {GROUPS.map((group) => (
          <div key={group} className="flex flex-col gap-3.5">
            <h3 className="text-[13px] font-semibold tracking-[0.08em] text-muted uppercase">{group}</h3>
            <div className="flex flex-wrap gap-2.5">
              {skills
                .filter((s) => s.group === group)
                .map((s) => {
                  const on = s.id === picked;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={on}
                      aria-controls="skill-evidence"
                      onClick={() => setPicked(s.id)}
                      className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-base font-medium transition-colors motion-reduce:transition-none ${
                        on
                          ? 'border-ink bg-ink text-white'
                          : 'border-[#d4d4cf] bg-white text-ink hover:border-ink'
                      }`}
                    >
                      {s.label}
                      <span className="text-[13px] opacity-70">{counts.get(s.id) ?? 0}</span>
                    </button>
                  );
                })}
            </div>
          </div>
        ))}
      </div>

      <div
        id="skill-evidence"
        aria-live="polite"
        className="flex min-h-[420px] min-w-0 flex-[1_1_440px] flex-col gap-5 rounded-2xl bg-paper p-8"
      >
        <div className="flex flex-wrap items-baseline gap-3">
          <span className="font-display text-[28px] font-semibold tracking-[-0.02em]">{active?.label}</span>
          <span className="text-sm text-muted">
            {items.length} {items.length === 1 ? 'example' : 'examples'}
          </span>
        </div>
        <ul className="flex flex-col">
          {items.map((e) => (
            <li key={e.text} className="flex flex-col gap-1 border-t border-[#e2e2dc] py-4">
              <span className="text-xs font-semibold tracking-[0.06em] text-accent uppercase">{e.company}</span>
              <span className="text-base text-[#1d1d1b]">{e.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
