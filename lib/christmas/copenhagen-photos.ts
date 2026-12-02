import type { GuidePhoto } from '../guides/types';

// Isaac's 2025 photos: locations checked visually and against original EXIF
// GPS. Source filenames are recorded in the photo preparation script.
export const copenhagenHero: GuidePhoto = {
  src: '/copenhagen-christmas-guide/city-hall-hero.webp',
  alt: 'City Hall and the illuminated Christmas tree during my Copenhagen visit',
  width: 1920, height: 1080, year: 2025,
};
export const copenhagenMobileHero: GuidePhoto = {
  ...copenhagenHero, src: '/copenhagen-christmas-guide/city-hall-hero-mobile.webp', width: 900, height: 1200,
};
export const copenhagenMarketPhotos: (GuidePhoto & { description: string })[] = [
  { src: '/copenhagen-christmas-guide/nytorv-market.webp', alt: 'The illuminated Julemarked entrance and stalls on my visit to Nytorv', caption: 'Nytorv & Gammeltorv', description: 'My route reaches these neighbouring squares near the beginning, then returns to Nytorv at the end.', width: 1600, height: 900, year: 2025 },
  { src: '/copenhagen-christmas-guide/hojbro-plads-market.webp', alt: 'A daytime view across the Højbro Plads Christmas stalls during my visit', caption: 'Højbro Plads', description: 'I photographed the stalls here in 2025. A new organizer is running the market in 2026.', width: 1600, height: 900, year: 2025 },
  { src: '/copenhagen-christmas-guide/kongens-nytorv-lights.webp', alt: 'The illuminated hotel façade beside Kongens Nytorv on my evening visit', caption: 'Kongens Nytorv', description: 'Christmas lights around the square on my evening visit, before the walk continues toward Nyhavn.', width: 1600, height: 900, year: 2025 },
  { src: '/copenhagen-christmas-guide/nyhavn-waterfront.webp', alt: 'Colourful waterfront buildings and boats beside Nyhavn during my Copenhagen visit', caption: 'Nyhavn waterfront', description: 'The waterfront is part of my suggested route. Check the current listings for seasonal events here.', width: 1600, height: 900, year: 2025 },
  { src: '/copenhagen-christmas-guide/city-hall-christmas-tree.webp', alt: 'The Christmas tree lit up in front of City Hall during my Copenhagen visit', caption: 'Rådhuspladsen', description: 'My daytime route begins at City Hall Square. This photo shows the Christmas tree after dark.', width: 1600, height: 900, year: 2025 },
];
