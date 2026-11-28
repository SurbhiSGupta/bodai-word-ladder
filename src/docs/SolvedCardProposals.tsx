/**
 * Phase 6 proposal: what today's card offers once today's puzzle is solved. Before, the big
 * button only reopened the solved ladder; now it should lead to more play.
 */

import { Button } from '../components/Button.tsx';
import type { ReactNode } from 'react';

function Card({ children }: { children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 rounded-lg bg-ink p-5 text-bg shadow-raised dark:bg-surface dark:text-ink">
      <span className="text-label text-accent">☀ Today's puzzle</span>
      <div className="flex flex-col">
        <span className="text-title">Saturday, Nov 28</span>
        <span className="text-small opacity-80">Solved in 5 steps ✓</span>
      </div>
      <p className="text-heading tracking-[0.2em] uppercase">held → tomb</p>
      {children}
    </section>
  );
}

function Column({ name, note, children }: { name: string; note: string; children: ReactNode }) {
  return (
    <figure className="flex w-[360px] flex-col gap-2">
      <figcaption className="flex min-h-16 flex-col">
        <span className="text-heading">{name}</span>
        <span className="text-small text-muted">{note}</span>
      </figcaption>
      <div className="flex flex-col gap-3 rounded-lg border border-edge bg-bg p-4">{children}</div>
    </figure>
  );
}

export function SolvedCardCompare() {
  return (
    <div className="flex flex-wrap gap-4">
      <Column name="Before" note="The big button only reopens the ladder you already solved.">
        <Card>
          <Button size="lg">See your ladder</Button>
        </Card>
      </Column>
      <Column
        name="Option A · Play next, with a small link"
        note="Play next starts a new 4-letter puzzle. Your solved ladder is a quiet link underneath."
      >
        <Card>
          <Button size="lg">Play next</Button>
          <button type="button" className="text-small underline underline-offset-4 opacity-80">
            See your ladder
          </button>
        </Card>
      </Column>
      <Column
        name="Option B · Two buttons side by side"
        note="Same idea, but See your ladder is a button too, so it's easier to tap."
      >
        <Card>
          <div className="flex gap-2">
            <Button variant="quiet" size="lg" className="flex-1 whitespace-nowrap">
              Your ladder
            </Button>
            <Button size="lg" className="flex-[2]">
              Play next
            </Button>
          </div>
        </Card>
      </Column>
    </div>
  );
}
