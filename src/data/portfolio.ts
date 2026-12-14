export type PortfolioItem = { title: string; category: string; image: string; kind?: 'video'; shape?: string };
export const portfolio: PortfolioItem[] = [
  { title: 'The Jaipur Celebration', category: 'Weddings', image: 'photo-1519741497674-611481863552', shape: 'tall' },
  { title: 'A Promise in the Hills', category: 'Pre-Wedding', image: 'photo-1537633552985-df8429e8048b' },
  { title: 'An Evening in Gold', category: 'Engagement', image: 'photo-1511285560929-80b456fea0bc', shape: 'wide' },
  { title: 'The Wedding Film', category: 'Cinematic Films', image: 'photo-1507504031003-b417219a0fde', kind: 'video' },
  { title: 'A Day to Remember', category: 'Weddings', image: 'photo-1523438885200-e635ba2c371e' },
  { title: 'The Celebration', category: 'Events', image: 'photo-1470229722913-7c0e2dbbafd3', shape: 'tall' },
  { title: 'Birthday in Bloom', category: 'Birthday', image: 'photo-1530103862676-de8c9debad1d' },
  { title: 'Together, Always', category: 'Pre-Wedding', image: 'photo-1511988617509-a57c8a288659', shape: 'wide' },
];
export const films = [
 { title: 'A Celebration of Us', type: 'Wedding Highlight', image: 'photo-1519741497674-611481863552', duration: '04:32', videoUrl: '' },
 { title: 'Before the Vows', type: 'Pre-Wedding Film', image: 'photo-1537633552985-df8429e8048b', duration: '03:18', videoUrl: '' },
 { title: 'A Night to Remember', type: 'Wedding Teaser', image: 'photo-1511285560929-80b456fea0bc', duration: '01:24', videoUrl: '' },
];
