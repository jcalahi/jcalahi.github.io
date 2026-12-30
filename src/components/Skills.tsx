import { useState } from 'react';
import { skillGroups, type Evidence, type Skill, type SkillId } from '../data/cv';

type Props = {
  skills: readonly Skill[];
  evidence: Evidence[];
};

export default function Skills({ skills, evidence }: Props) {
  const [picked, setPicked] = useState<SkillId>('react');

  const counts = new Map<SkillId, number>();
  for (const item of evidence) {
    for (const id of item.skills) counts.set(id, (counts.get(id) ?? 0) + 1);
  }

  const active = skills.find((skill) => skill.id === picked);
  const items = evidence.filter((item) => item.skills.includes(picked));

  return (
    <div className="flex flex-wrap items-start gap-12">
      <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-8">
        {skillGroups.map((group) => (
          <div key={group} className="flex flex-col gap-3.5">
            <h3 className="text-[13px] font-semibold tracking-[0.08em] text-muted uppercase">{group}</h3>
            <div className="flex flex-wrap gap-2.5">
              {skills
                .filter((skill) => skill.group === group)
                .map((skill) => {
                  const on = skill.id === picked;
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      aria-pressed={on}
                      aria-controls="skill-evidence"
                      onClick={() => setPicked(skill.id)}
                      className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-base font-medium transition-colors motion-reduce:transition-none ${
                        on
                          ? 'border-ink bg-ink text-white'
                          : 'border-line-strong bg-white text-ink hover:border-ink'
                      }`}
                    >
                      {skill.label}
                      <span className="text-[13px] opacity-70">{counts.get(skill.id) ?? 0}</span>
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
          {items.map((item) => (
            <li key={item.text} className="flex flex-col gap-1 border-t border-line-soft py-4">
              <span className="text-xs font-semibold tracking-[0.06em] text-accent uppercase">{item.company}</span>
              <span className="text-base text-ink">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
