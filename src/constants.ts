import { NavItem, Gig, Release, CollectiveMember } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Bio', href: '#bio' },
  { label: 'Music', href: '#music' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Dates', href: '#dates' },
  { label: 'Contact', href: '#contact' },
];

export const BIO_TEXT = {
  paragraph1: "Born in Spain and forged in the creative fires of Berlin, MAURER is a force to be reckoned with in the contemporary techno landscape. His musical identity draws heavily from deep hip-hop roots and the art of sampling, evolving into a powerful atmosphere characterized by groove-heavy, percussion-driven productions.",
  paragraph2: "Renowned for sets that seamlessly merge raw groove with driving techno, MAURER delivers immersive, dynamic club experiences. A staple in the Berlin circuit, his sound resonates with the energy of the underground, bridging the gap between old-school rhythm and futuristic sound design.",
  paragraph3: "Active within the collective scene (DRIPS), he continues to push boundaries, curating nights that celebrate the darker, more hypnotic side of electronic music."
};

export const UPCOMING_GIGS: Gig[] = [
  { id: '1', date: '2025-02-14', venue: 'RSO', city: 'Berlin', country: 'Germany', ticketLink: '#' },
  { id: '2', date: '2025-03-01', venue: 'About Blank', city: 'Berlin', country: 'Germany', ticketLink: '#' },
  { id: '3', date: '2025-03-15', venue: 'Tresor', city: 'Berlin', country: 'Germany', ticketLink: '#' },
  { id: '4', date: '2025-04-05', venue: 'Moog', city: 'Barcelona', country: 'Spain', ticketLink: '#' },
  { id: '5', date: '2025-04-19', venue: 'Radion', city: 'Amsterdam', country: 'Netherlands', ticketLink: '#' },
];

export const PAST_RELEASES: Release[] = [
  { id: '1', title: 'Concrete Waltz EP', label: 'DRIPS Records', year: '2023', image: 'https://picsum.photos/id/550/400/400', link: '#' },
  { id: '2', title: 'Midnight Structure', label: 'Modular Mind', year: '2022', image: 'https://picsum.photos/id/600/400/400', link: '#' },
  { id: '3', title: 'Raw Function', label: 'Self Released', year: '2022', image: 'https://picsum.photos/id/300/400/400', link: '#' },
];

export const COLLECTIVE_DATA: CollectiveMember[] = [
  { name: 'DRIPS', role: 'Collective', description: 'A Berlin-based event series and label focused on groovy, percussion-heavy techno.' },
];
