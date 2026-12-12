import { SITE } from '../../site.ts';

type TokenKind = 'k' | 't' | 'n' | 's' | 'c' | 'p';
type TokenItem = string | [TokenKind, string];

// Token classes: k keyword, t type, n property, s string, c comment, p punct
const str = (v: string): [TokenKind, string] => ['s', `'${v}'`];
const list = (items: string[]): TokenItem[] => [
  ['p', '['],
  ...items.flatMap<TokenItem>((x, i) => (i ? [['p', ', '], str(x)] : [str(x)])),
  ['p', ']'],
];
const prop = (key: string, value: TokenItem[], indent = 1): TokenItem[] => [
  '  '.repeat(indent),
  ['n', key],
  ['p', ': '],
  ...value,
  ['p', ','],
];

const LINES: TokenItem[][] = [
  [['c', '// whoami.tsx']],
  [
    ['k', 'import type'],
    ['p', ' { '],
    ['t', 'Engineer'],
    ['p', ' } '],
    ['k', 'from'],
    ' ',
    str('@syahreza/profile'),
    ['p', ';'],
  ],
  [],
  [
    ['k', 'export const'],
    ' ',
    ['n', 'syahreza'],
    ['p', ': '],
    ['t', 'Engineer'],
    ['p', ' = {'],
  ],
  prop('name', [str(SITE.name)]),
  prop('role', [str('Software Engineer')]),
  prop('currentCompany', [str(SITE.company)]),
  prop('location', [str(SITE.locationShort)]),
  prop('education', [str('B.Sc. IT, Universitas Brawijaya')]),
  prop('focus', [list(['Backend', 'ERP'])].flat()),
  ['  ', ['n', 'stack'], ['p', ': {']],
  prop('backend', list(['Laravel', 'Inertia.js', 'Golang']), 2),
  prop('frontend', list(['React', 'TypeScript']), 2),
  prop('data', list(['MongoDB', 'PostgreSQL', 'Redis']), 2),
  ['  ', ['p', '},']],
  prop('currentProjects', [str('ERP & warehouse system for manufacturing')]),
  prop('openTo', list(['Engineering roles', 'Freelance'])),
  prop('contact', [str(SITE.email)]),
  [['p', '};']],
];

function Token({ t }: { t: TokenItem }) {
  if (typeof t === 'string') return t;
  const [cls, text] = t;
  return <span className={`tok-${cls}`}>{text}</span>;
}

function Whoami() {
  return (
    <figure
      className="crop-marks w-full max-w-full border border-line bg-surface/70"
      aria-label="Developer profile written as a TypeScript object"
    >
      <span className="cm-b" aria-hidden="true" />
      <div className="flex items-center justify-between border-b border-line bg-raised/60 pr-4">
        <div className="flex">
          <span className="relative border-r border-line bg-surface px-4 py-2.5 font-mono text-xs text-ink">
            <span className="mr-2 text-[#7fb2d9]">TSX</span>
            whoami.tsx
            <span
              aria-hidden="true"
              className="absolute inset-x-0 -bottom-px h-px bg-accent"
            />
          </span>
        </div>
        <span className="label hidden text-[10px]! sm:inline">read-only</span>
      </div>

      <pre className="overflow-x-auto py-4 font-mono text-[12px] leading-[1.75] text-ink sm:text-[12.5px] lg:text-[12px] xl:text-[12.5px]">
        <code>
          {LINES.map((tokens, i) => (
            <span
              key={i}
              className="enter block whitespace-pre pr-4"
              style={{ '--d': `${200 + i * 28}ms` }}
            >
              <span
                aria-hidden="true"
                className="mr-4 inline-block w-8 select-none pr-2 text-right text-dim"
              >
                {i + 1}
              </span>
              {tokens.map((t, j) => (
                <Token key={j} t={t} />
              ))}
            </span>
          ))}
          <span
            className="enter block"
            style={{ '--d': `${200 + LINES.length * 28}ms` }}
          >
            <span
              aria-hidden="true"
              className="mr-4 inline-block w-8 select-none pr-2 text-right text-dim"
            >
              {LINES.length + 1}
            </span>
            <span
              aria-hidden="true"
              className="caret inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-accent"
            />
          </span>
        </code>
      </pre>

      <div className="flex items-center justify-between border-t border-line bg-raised/60 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-dim">
        <span>TypeScript React</span>
        <span>UTF-8 · LF</span>
      </div>
    </figure>
  );
}

export default Whoami;
