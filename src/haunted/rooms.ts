export type RoomId = 'exterior' | 'foyer' | 'library' | 'gallery' | 'crypt' | 'attic';

type SectionId = 'home' | 'about' | 'services' | 'ai' | 'projects' | 'founder'
  | 'certifications' | 'pricing' | 'contact' | 'process' | 'faq';

type NavLabel = 'HOME' | 'ABOUT' | 'SERVICES' | 'AI AUTOMATION' | 'PROJECTS'
  | 'MAYER' | 'CREDENTIALS' | 'PRICING' | 'CONTACT';

export type AngleRange = readonly [minimum: number, maximum: number];

export interface RoomHotspot {
  readonly id: string;
  readonly label: string;
  readonly yaw: number;
  readonly pitch: number;
  readonly targetRoom?: RoomId;
  readonly sectionId?: SectionId;
}

export interface Room {
  readonly id: RoomId;
  readonly title: string;
  readonly image: `/images/rooms/${RoomId}.jpg`;
  readonly sectionIds: readonly SectionId[];
  readonly navLabels: readonly NavLabel[];
  readonly yawRange: AngleRange;
  readonly pitchRange: AngleRange;
  readonly entryYaw: number;
  readonly fov: number;
  readonly fullSphere: boolean;
  readonly accentColor: `#${string}`;
  readonly hotspots: readonly RoomHotspot[];
  readonly fogColor: `#${string}`;
  readonly relic?: boolean;
}

const roomDefaults = {
  yawRange: [-12, 12],
  pitchRange: [-8, 8],
  entryYaw: -12,
  fov: 64,
  fullSphere: false,
  accentColor: '#C4121C',
  fogColor: '#101F22',
} as const;

export const ROOMS: readonly Room[] = [
  {
    ...roomDefaults,
    id: 'exterior',
    title: 'THE GATE',
    image: '/images/rooms/exterior.jpg',
    sectionIds: ['home'],
    navLabels: ['HOME'],
    hotspots: [
      { id: 'forward', label: 'THE FOYER', yaw: 3, pitch: 13, targetRoom: 'foyer' },
    ],
  },
  {
    ...roomDefaults,
    id: 'foyer',
    title: 'THE FOYER',
    image: '/images/rooms/foyer.jpg',
    sectionIds: ['about', 'services'],
    navLabels: ['ABOUT', 'SERVICES'],
    relic: true,
    hotspots: [
      { id: 'back', label: 'THE GATE', yaw: -11, pitch: 13, targetRoom: 'exterior' },
      { id: 'forward', label: 'THE LIBRARY', yaw: 11, pitch: 13, targetRoom: 'library' },
      { id: 'pedestal', label: 'SERVICES', yaw: 0, pitch: -7, sectionId: 'services' },
    ],
  },
  {
    ...roomDefaults,
    id: 'library',
    title: 'THE LIBRARY',
    image: '/images/rooms/library.jpg',
    sectionIds: ['ai'],
    navLabels: ['AI AUTOMATION'],
    hotspots: [
      { id: 'back', label: 'THE FOYER', yaw: -11, pitch: 13, targetRoom: 'foyer' },
      { id: 'forward', label: 'THE GALLERY', yaw: 11, pitch: 13, targetRoom: 'gallery' },
    ],
  },
  {
    ...roomDefaults,
    id: 'gallery',
    title: 'THE GALLERY',
    image: '/images/rooms/gallery.jpg',
    sectionIds: ['projects', 'founder', 'certifications'],
    navLabels: ['PROJECTS', 'MAYER', 'CREDENTIALS'],
    hotspots: [
      { id: 'back', label: 'THE LIBRARY', yaw: -11, pitch: 13, targetRoom: 'library' },
      { id: 'forward', label: 'THE CRYPT', yaw: 11, pitch: 13, targetRoom: 'crypt' },
    ],
  },
  {
    ...roomDefaults,
    id: 'crypt',
    title: 'THE CRYPT',
    image: '/images/rooms/crypt.jpg',
    sectionIds: ['pricing'],
    navLabels: ['PRICING'],
    hotspots: [
      { id: 'back', label: 'THE GALLERY', yaw: -11, pitch: 13, targetRoom: 'gallery' },
      { id: 'forward', label: 'THE ATTIC', yaw: 11, pitch: 13, targetRoom: 'attic' },
    ],
  },
  {
    ...roomDefaults,
    id: 'attic',
    title: 'THE ATTIC',
    image: '/images/rooms/attic.jpg',
    sectionIds: ['contact'],
    navLabels: ['CONTACT'],
    hotspots: [
      { id: 'back', label: 'THE CRYPT', yaw: -11, pitch: 13, targetRoom: 'crypt' },
      { id: 'contact', label: 'CONTACT', yaw: 10, pitch: 10, sectionId: 'contact' },
    ],
  },
];
