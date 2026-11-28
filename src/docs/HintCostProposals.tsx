/**
 * Phase 6 proposal: showing that a hint costs a bone before the player taps it. Each column
 * is the row of buttons above the keyboard, with a normal turn and a last-bone turn.
 */

import { Button } from '../components/Button.tsx';
import type { ReactNode } from 'react';

function Row({ hint }: { hint: ReactNode }) {
  return (
    <div className="flex gap-2">
      <Button variant="quiet">Undo</Button>
      <Button variant="quiet">Redo</Button>
      {hint}
      <Button variant="quiet" aria-label="Look up">
        🔍
      </Button>
      <Button variant="quiet" className="ml-auto">
        New
      </Button>
    </div>
  );
}

/** Option A: the price sits inside the button. */
function Inline({ last }: { last?: boolean }) {
  return (
    <Button variant="quiet" disabled={last} className="gap-1 px-3 whitespace-nowrap">
      💡<span className="text-small font-semibold text-muted">−1🦴</span>
    </Button>
  );
}

/** Option B: a little price tag on the button's corner. */
function Badge({ last }: { last?: boolean }) {
  return (
    <span className="relative inline-flex">
      <Button variant="quiet" disabled={last}>
        💡
      </Button>
      {!last && (
        <span className="pointer-events-none absolute -top-2 -right-2 rounded-pill bg-accent px-1.5 text-[11px] leading-5 font-bold whitespace-nowrap text-accent-ink shadow-card">
          −1🦴
        </span>
      )}
    </span>
  );
}

function Column({ name, note, children }: { name: string; note: string; children: ReactNode }) {
  return (
    <figure className="flex w-[380px] flex-col gap-2">
      <figcaption className="flex min-h-16 flex-col">
        <span className="text-heading">{name}</span>
        <span className="text-small text-muted">{note}</span>
      </figcaption>
      <div className="flex flex-col gap-4 rounded-lg border border-edge bg-bg p-4 pt-5">
        {children}
      </div>
    </figure>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <span className="-mb-2 text-label text-muted">{children}</span>;
}

export function HintCostCompare() {
  return (
    <div className="flex flex-wrap gap-4">
      <Column name="Before" note="The cost only shows up after the tap, in the hint sheet.">
        <Label>Any turn</Label>
        <Row
          hint={
            <Button variant="quiet" aria-label="Hint">
              💡
            </Button>
          }
        />
      </Column>
      <Column
        name="Option A · Price in the button"
        note="−1🦴 sits right next to the bulb. On your last bone the button fades out."
      >
        <Label>Any turn</Label>
        <Row hint={<Inline />} />
        <Label>Last bone</Label>
        <Row hint={<Inline last />} />
      </Column>
      <Column
        name="Option B · A price tag"
        note="A small yellow tag on the corner, like a price sticker. On your last bone the tag goes and the button fades."
      >
        <Label>Any turn</Label>
        <Row hint={<Badge />} />
        <Label>Last bone</Label>
        <Row hint={<Badge last />} />
      </Column>
    </div>
  );
}
