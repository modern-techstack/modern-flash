export type StudioMovieCategory = 'Work In Progress' | 'Production' | 'Games' | 'Brand' | 'Primitives';

export interface StudioMovieEntry {
  slug: string;
  title: string;
  category: StudioMovieCategory;
  description: string;
  defaultLoop: boolean;
  hasSwfBuild: boolean;
}

export const STUDIO_MOVIES: StudioMovieEntry[] = [
  {
    slug: 'battletank',
    title: 'Battletank',
    category: 'Games',
    description: 'Turn-based 2-tank combat with ballistic physics.',
    defaultLoop: true,
    hasSwfBuild: false,
  },
  {
    slug: 'goldlabel',
    title: 'Goldlabel',
    category: 'Brand',
    description: '3D Goldlabel diamond logo choreography.',
    defaultLoop: false,
    hasSwfBuild: true,
  },
  {
    slug: 'govmint',
    title: 'Govmint',
    category: 'Brand',
    description: 'Government Standard civic design showcase.',
    defaultLoop: true,
    hasSwfBuild: true,
  },
  {
    slug: 'gpx-route',
    title: 'GPX Route',
    category: 'Production',
    description: 'Cesium 3D terrain and GPX route playback.',
    defaultLoop: true,
    hasSwfBuild: true,
  },
  {
    slug: 'ident',
    title: 'Ident',
    category: 'Brand',
    description: 'Modern Flash broadcast ident sequence.',
    defaultLoop: true,
    hasSwfBuild: true,
  },
  {
    slug: 'infodice',
    title: 'InfoDice',
    category: 'Production',
    description: 'Interactive 3D info dice stage.',
    defaultLoop: true,
    hasSwfBuild: true,
  },
  {
    slug: 'poker-dice',
    title: 'Poker Dice',
    category: 'Games',
    description: 'Five-dice poker roll and scoring MovieClip.',
    defaultLoop: true,
    hasSwfBuild: true,
  },
  {
    slug: 'timemachine',
    title: 'Time Machine',
    category: 'Production',
    description: 'Chronological timeline and era switcher.',
    defaultLoop: true,
    hasSwfBuild: true,
  },
  {
    slug: 'typewriter',
    title: 'Typewriter',
    category: 'Primitives',
    description: 'Mechanical typewriter text choreography.',
    defaultLoop: true,
    hasSwfBuild: true,
  },
  {
    slug: 'womblator',
    title: 'Womblator',
    category: 'Production',
    description: 'Video and vector stage hybrid showcase.',
    defaultLoop: true,
    hasSwfBuild: true,
  },
  {
    slug: 'flash-story',
    title: 'Flash Story',
    category: 'Brand',
    description: 'The Story of Flash lightning bolt vector sequence.',
    defaultLoop: false,
    hasSwfBuild: false,
  },
  {
    slug: 'blackjack',
    title: 'Blackjack',
    category: 'Games',
    description: 'Card dealing and table mechanics MovieClip.',
    defaultLoop: true,
    hasSwfBuild: false,
  },
  {
    slug: 'starfighter',
    title: 'StarFighter',
    category: 'Games',
    description: 'Arcade vector starfighter action MovieClip.',
    defaultLoop: true,
    hasSwfBuild: false,
  },
  {
    slug: 'pingpong',
    title: 'Ping Pong',
    category: 'Work In Progress',
    description: 'High-velocity ping pong rally across the stage.',
    defaultLoop: false,
    hasSwfBuild: false,
  },
  {
    slug: 'playing-cards',
    title: 'Playing Cards',
    category: 'Primitives',
    description: '3D card flip and suit primitive.',
    defaultLoop: true,
    hasSwfBuild: false,
  },
  {
    slug: 'three-d-dice',
    title: '3D Dice',
    category: 'Primitives',
    description: 'Interactive 3D SVG dice primitive.',
    defaultLoop: true,
    hasSwfBuild: false,
  },
  {
    slug: 'sound-fx',
    title: 'Sound FX',
    category: 'Primitives',
    description: 'Audio-reactive vector stage primitive.',
    defaultLoop: true,
    hasSwfBuild: false,
  },
  {
    slug: 'game-menu',
    title: 'Game Menu',
    category: 'Primitives',
    description: 'Interactive game menu overlay MovieClip.',
    defaultLoop: true,
    hasSwfBuild: false,
  },
  {
    slug: 'sprite',
    title: 'Sprite',
    category: 'Primitives',
    description: 'Animated character walk cycle sprite.',
    defaultLoop: true,
    hasSwfBuild: false,
  },
  {
    slug: 'lightning',
    title: 'Lightning Bolt',
    category: 'Primitives',
    description: 'Electric lightning surge vector primitive.',
    defaultLoop: true,
    hasSwfBuild: false,
  },
  {
    slug: 'logo',
    title: 'Logo',
    category: 'Primitives',
    description: '3D diamond logo elastic corkscrew.',
    defaultLoop: true,
    hasSwfBuild: false,
  },
  {
    slug: 'agent-text',
    title: 'Agent Text',
    category: 'Primitives',
    description: 'Kinetic typography MovieClip.',
    defaultLoop: true,
    hasSwfBuild: false,
  },
  {
    slug: 'budbuddies',
    title: 'BudBuddies',
    category: 'Production',
    description: 'Interactive BudBuddies stage experience.',
    defaultLoop: true,
    hasSwfBuild: true,
  },
  {
    slug: 'sharpies',
    title: 'Sharpies',
    category: 'Work In Progress',
    description: 'Interactive Sharpies stage experience.',
    defaultLoop: true,
    hasSwfBuild: false,
  },
  {
    slug: 'solvx',
    title: 'solvX AI Briefing',
    category: 'Production',
    description: 'Interactive 3D InfoDice stage powered by live AI news from solvx.uk.',
    defaultLoop: true,
    hasSwfBuild: true,
  },
];

export const DEFAULT_STUDIO_MOVIE =
  STUDIO_MOVIES.find((m) => m.category === 'Work In Progress')?.slug ??
  STUDIO_MOVIES[0]?.slug ??
  'battletank';

export function findStudioMovie(slug: string): StudioMovieEntry {
  const normalised = slug.trim().toLowerCase();
  return (
    STUDIO_MOVIES.find((m) => m.slug === normalised) ?? {
      slug: normalised || DEFAULT_STUDIO_MOVIE,
      title: slug || 'Battletank',
      category: 'Production',
      description: 'Custom MovieClip route.',
      defaultLoop: true,
      hasSwfBuild: false,
    }
  );
}

export function getSwfMovieSrc(slug: string): string {
  return `/movies/${slug}.swf.js`;
}
