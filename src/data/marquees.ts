import type { Tone } from './projects';
import { towns } from './content';

/** A band item is a phrase or an inline photo pill (crops come from tools/pill-photos.json). */
export type MqItem = string | { pill: string; tone?: Tone };

const p = (pill: string, tone: Tone = 'fog'): MqItem => ({ pill, tone });

/* Studio voice, American spelling. One band per spot; each page gets its own copy. */
export const marquees: Record<string, MqItem[]> = {
  homeIntro: [
    'Rooms for long winters', p('window-bench-over-casco-bay', 'fog'),
    'Made close to home', p('barn-at-dusk', 'tide'),
    'North light first', p('material-granite', 'granite'),
    'Built to be used', p('porch-with-sea-view', 'tide'),
  ],
  homeTowns: towns.flatMap((t, i): MqItem[] =>
    i % 3 === 2 ? [t, p(['porch-with-sea-view', 'barn-at-dusk', 'window-bench-over-casco-bay', 'studio-interior-worktables'][(i - 2) / 3 % 4], (['tide', 'tide', 'fog', 'oak'] as Tone[])[(i - 2) / 3 % 4])] : [t],
  ),
  studio: [
    'Five people, one long table', p('studio-team-at-work', 'oak'),
    'Small on purpose', p('studio-interior-worktables', 'oak'),
    'Same faces from first visit to last lamp', p('sample-library-wall', 'spruce'),
  ],
  services: [
    'Plans, samples, install', p('walnut-library-wall', 'oak'),
    'Every drawer pull accounted for', p('sample-library-wall', 'spruce'),
    'Measured twice, ordered once', p('studio-interior-worktables', 'oak'),
  ],
  work: [
    'Bayview Saltbox', p('porch-with-sea-view', 'tide'),
    'Rangeley Lake Camp', p('barn-at-dusk', 'tide'),
    'The Alder Inn', p('window-bench-over-casco-bay', 'fog'),
    'Harbor Rye Bakery', p('material-granite', 'granite'),
  ],
  journal: [
    'Notes on light', p('designing-for-february', 'fog'),
    'Materials, plans and winter', p('material-granite', 'granite'),
    'Written at the long table', p('studio-team-at-work', 'oak'),
  ],
  contact: [
    'Tell us about the house', p('barn-at-dusk', 'tide'),
    'We reply in two working days', p('window-bench-over-casco-bay', 'fog'),
    'Visits anywhere in Maine', p('porch-with-sea-view', 'tide'),
  ],
};
