import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { BoneCounter } from '../components/BoneCounter.tsx';
import { Key } from '../components/Key.tsx';
import { Rung } from '../components/Rung.tsx';
import { Wordmark } from '../components/Wordmark.tsx';
import { ClimbCompare } from './ClimbProposals.tsx';
import { ChallengeCompare } from './ChallengeProposals.tsx';
import { OppositesCompare } from './OppositesProposals.tsx';
import { ShareCompare } from './ShareProposals.tsx';
import { ThemeCompare } from './ThemeProposals.tsx';
import { IconCompare, IconHomeScreens } from './IconProposals.tsx';
import { SolvedCardCompare } from './SolvedCardProposals.tsx';
import { HintCostCompare } from './HintCostProposals.tsx';

/**
 * Side-by-side color proposals, kept as a record of what was compared and chosen. Each column overrides a few light-mode tokens,
 * so the same components can be compared before anything changes for real.
 */
const LIGHT_OPTIONS: { name: string; note: string; tokens: Record<string, string> }[] = [
  {
    name: 'Before',
    note: 'Boduku’s cream and pale grey tiles',
    tokens: { '--bg': '#f6f4ec', '--tile': '#e2e8e6', '--edge': '#10303b24' },
  },
  {
    name: 'Option 1 · Warmer (chosen)',
    note: 'Warmer cream, tiles one step deeper. Picked on Nov 21, 2026.',
    tokens: { '--bg': '#f1ecdf', '--tile': '#d9e0dd', '--edge': '#10303b2e' },
  },
  {
    name: 'Option 2 · Deeper',
    note: 'Warmer cream still, tiles two steps deeper',
    tokens: { '--bg': '#ece5d5', '--tile': '#cfd8d4', '--edge': '#10303b33' },
  },
];

function Sample() {
  return (
    <div className="flex flex-col items-center gap-2 bg-bg px-4 py-5">
      <div className="flex w-full items-center justify-between">
        <Wordmark size="heading">Word Ladder</Wordmark>
        <BoneCounter used={8} total={10} size="sm" />
      </div>
      <Rung word="lost" role="start" size="md" />
      {['lest', 'vest', 'vent', 'vend'].map((word) => (
        <Rung key={word} word={word} endWord="veto" size="md" />
      ))}
      <Rung word="    " role="current" size="md" selectedIndex={0} />
      <div className="flex w-full gap-1 pt-2">
        {Array.from('asdfghjkl').map((letter) => (
          <Key key={letter} label={letter} />
        ))}
      </div>
    </div>
  );
}

function LightModeCompare() {
  return (
    <div data-theme="light" className="flex flex-wrap gap-4">
      {LIGHT_OPTIONS.map(({ name, note, tokens }) => (
        <figure key={name} className="flex w-[360px] flex-col gap-2">
          <figcaption className="flex flex-col">
            <span className="text-heading">{name}</span>
            <span className="text-small text-muted">{note}</span>
          </figcaption>
          <div
            className="overflow-hidden rounded-lg border border-edge"
            style={tokens as CSSProperties}
          >
            <Sample />
          </div>
        </figure>
      ))}
    </div>
  );
}

const meta = { title: 'Proposals' } satisfies Meta;
export default meta;

export const LightMode: StoryObj = {
  name: 'Light mode: warmer and deeper',
  render: () => <LightModeCompare />,
  globals: { theme: 'light' },
};

/** Phase 5: her climbing while Frisky waits. Press the buttons to play the same ladder in each. */
export const Climb: StoryObj = {
  name: 'The climb: side rail or flipped ladder',
  render: () => <ClimbCompare />,
};

/** Phase 5: where the Challenge of the day lives. */
export const Challenge: StoryObj = {
  name: 'Challenge of the day: card or invitation (invitation chosen)',
  render: () => <ChallengeCompare />,
};

/** Phase 5: how Home says it's Opposites day. */
export const Opposites: StoryObj = {
  name: 'Opposites day: quiet or flipped card (flipped chosen)',
  render: () => <OppositesCompare />,
};

/** Phase 5: the spoiler-free share. */
export const Share: StoryObj = {
  name: 'Share: little ladder or just the result (ladder chosen)',
  render: () => <ShareCompare />,
};

/** Phase 5: new color themes, light. Pick any, or none. */
export const ThemesLight: StoryObj = {
  name: 'New themes: light (all three chosen)',
  render: () => <ThemeCompare mode="light" />,
  globals: { theme: 'light' },
};

/** The same themes in dark mode. */
export const ThemesDark: StoryObj = {
  name: 'New themes: dark',
  render: () => <ThemeCompare mode="dark" />,
  globals: { theme: 'dark' },
};

/** Phase 6: the app icon for the home screen and the browser tab. */
export const Icon: StoryObj = {
  name: 'App icon: climb, ladder or rungs',
  render: () => <IconCompare />,
};

/** The climb and the ladder on a phone's home screen, next to Boduku. */
export const IconOnPhone: StoryObj = {
  name: 'App icon: climb vs ladder on a phone (ladder chosen)',
  render: () => <IconHomeScreens />,
};

/** Phase 6: once today's puzzle is solved, the big button leads to more play. */
export const SolvedCard: StoryObj = {
  name: 'Today card once solved: Play next (two buttons chosen)',
  render: () => <SolvedCardCompare />,
};

/** Phase 6: a hint costs a bone, so the price shows before the tap. */
export const HintCost: StoryObj = {
  name: 'Hint cost: price in the button or a tag (in the button chosen)',
  render: () => <HintCostCompare />,
};
