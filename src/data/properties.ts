export type PropertyCategory = 'For rent' | 'For sale' | 'Airbnb' | 'Apartment' | 'Land'

export type Property = {
  id: string
  title: string
  location: string
  price: string
  priceNote: string
  category: PropertyCategory
  image: string
  gallery: string[]
  beds?: number
  baths?: number
  area: string
  description: string
  features: string[]
  tag?: string
}

const photo = (id: string, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export const properties: Property[] = [
  {
    id: 'willow-house', title: 'The Willow House', location: 'Silver Lake, Los Angeles', price: '$1,245,000', priceNote: 'Listed for sale', category: 'For sale',
    image: photo('photo-1600607687939-ce8a6c25118c'), gallery: [photo('photo-1600607687939-ce8a6c25118c'), photo('photo-1600566753086-00f18fb6b3ea'), photo('photo-1600210492486-724fe5c67fb0')], beds: 3, baths: 2, area: '2,140 sq ft', tag: 'Just listed',
    description: 'A sunlit hillside retreat where considered architecture meets the easy rhythm of California living. Open living spaces spill onto a generous garden framed by mature trees.',
    features: ['Garden & outdoor dining', 'Floor-to-ceiling windows', 'Renovated chef’s kitchen', 'Quiet residential street'],
  },
  {
    id: 'casa-luna', title: 'Casa Luna', location: 'Joshua Tree, California', price: '$285 / night', priceNote: 'From / night', category: 'Airbnb',
    image: photo('photo-1600607687920-4e2a09cf159d'), gallery: [photo('photo-1600607687920-4e2a09cf159d'), photo('photo-1600607687939-ce8a6c25118c'), photo('photo-1600566753190-17f0baa2a6c3')], beds: 2, baths: 2, area: '1,460 sq ft', tag: 'Guest favorite',
    description: 'An architectural desert hideaway made for slow mornings and star-filled evenings. Enjoy the private soaking tub, mountain views, and thoughtfully designed interiors.',
    features: ['Private hot tub', 'Panoramic desert views', 'Outdoor firepit', 'Self check-in'],
  },
  {
    id: 'oceanview-flat', title: 'Oceanview Flat', location: 'Santa Monica, California', price: '$4,800 / mo', priceNote: 'Monthly rent', category: 'For rent',
    image: photo('photo-1600566753190-17f0baa2a6c3'), gallery: [photo('photo-1600566753190-17f0baa2a6c3'), photo('photo-1600607687939-ce8a6c25118c'), photo('photo-1600210492486-724fe5c67fb0')], beds: 2, baths: 2, area: '1,180 sq ft',
    description: 'A beautifully bright coastal home moments from the sand. The spacious balcony catches the afternoon light, while clean modern finishes make everyday living feel effortless.',
    features: ['Private ocean-view balcony', 'In-unit laundry', 'Secure parking included', 'Walk to the beach'],
  },
  {
    id: 'atelier-residences', title: 'Atelier Residences', location: 'Arts District, Los Angeles', price: '$895,000', priceNote: 'Listed for sale', category: 'Apartment',
    image: photo('photo-1600210492486-724fe5c67fb0'), gallery: [photo('photo-1600210492486-724fe5c67fb0'), photo('photo-1600566753086-00f18fb6b3ea'), photo('photo-1600607687920-4e2a09cf159d')], beds: 2, baths: 2, area: '1,320 sq ft', tag: 'Open Sunday',
    description: 'Loft-inspired living in a landmark creative district. This corner residence pairs soaring ceilings and original character with the comfort of a contemporary full-service building.',
    features: ['Soaring 12-foot ceilings', 'Residents’ rooftop terrace', 'Dedicated concierge', 'Two blocks to galleries'],
  },
  {
    id: 'olive-grove-estate', title: 'Olive Grove Estate', location: 'Ojai, California', price: '$675,000', priceNote: 'Listed for sale', category: 'Land',
    image: photo('photo-1500382017468-9049fed747ef'), gallery: [photo('photo-1500382017468-9049fed747ef'), photo('photo-1500530855697-b586d89ba3ee'), photo('photo-1470770841072-f978cf4d019e')], area: '2.4 acres', tag: 'Rare find',
    description: 'A rare chance to create something special on a gently rolling Ojai parcel, surrounded by established olive trees and expansive mountain views. Utilities are available at the road.',
    features: ['2.4 acres of usable land', 'Mountain and valley views', 'Utilities at the road', 'Minutes from downtown Ojai'],
  },
  {
    id: 'palm-house', title: 'Palm House', location: 'Venice, Los Angeles', price: '$365 / night', priceNote: 'From / night', category: 'Airbnb',
    image: photo('photo-1600566753086-00f18fb6b3ea'), gallery: [photo('photo-1600566753086-00f18fb6b3ea'), photo('photo-1600607687939-ce8a6c25118c'), photo('photo-1600210492486-724fe5c67fb0')], beds: 3, baths: 2, area: '1,850 sq ft', tag: 'Guest favorite',
    description: 'A design-forward Venice bungalow with room to gather and space to unwind. Tucked onto a leafy street, it puts the best of the neighborhood right at your doorstep.',
    features: ['Private landscaped patio', 'Bikes for guest use', 'Walk to Abbot Kinney', 'Fully equipped kitchen'],
  },
  {
    id: 'cedar-cottage', title: 'Cedar Cottage', location: 'Los Feliz, Los Angeles', price: '$3,650 / mo', priceNote: 'Monthly rent', category: 'For rent',
    image: photo('photo-1600566752355-35792bedcfea'), gallery: [photo('photo-1600566752355-35792bedcfea'), photo('photo-1600566753086-00f18fb6b3ea'), photo('photo-1600210492486-724fe5c67fb0')], beds: 2, baths: 1, area: '940 sq ft',
    description: 'A charming, tucked-away cottage beneath the trees in one of LA’s most beloved neighborhoods. Thoughtful updates preserve its original warmth and character.',
    features: ['Private front porch', 'Original hardwood floors', 'Washer and dryer', 'Close to Griffith Park'],
  },
  {
    id: 'ridgeview-residence', title: 'Ridgeview Residence', location: 'Topanga, California', price: '$1,890,000', priceNote: 'Listed for sale', category: 'For sale',
    image: photo('photo-1600607687644-c7171b42498f'), gallery: [photo('photo-1600607687644-c7171b42498f'), photo('photo-1600607687939-ce8a6c25118c'), photo('photo-1600566753190-17f0baa2a6c3')], beds: 4, baths: 3, area: '2,860 sq ft', tag: 'New price',
    description: 'A private sanctuary set high above the canyon, with wide-open views and rooms that blur the line between indoors and out. A rare blend of retreat and accessibility.',
    features: ['Wraparound canyon views', 'Heated pool', 'Detached studio', 'Half-acre wooded lot'],
  },
  {
    id: 'juniper-lot', title: 'Juniper Ridge Lot', location: 'Yucca Valley, California', price: '$198,000', priceNote: 'Listed for sale', category: 'Land',
    image: photo('photo-1470770841072-f978cf4d019e'), gallery: [photo('photo-1470770841072-f978cf4d019e'), photo('photo-1500530855697-b586d89ba3ee'), photo('photo-1500382017468-9049fed747ef')], area: '1.1 acres',
    description: 'Wide-open desert sky, sculptural Joshua trees, and the freedom to dream. This level parcel offers a peaceful setting with convenient access to town and nearby trailheads.',
    features: ['1.1-acre level parcel', 'Joshua tree landscape', 'Power nearby', 'No HOA'],
  },
  {
    id: 'parker-loft', title: 'Parker Loft', location: 'Downtown, Los Angeles', price: '$729,000', priceNote: 'Listed for sale', category: 'Apartment',
    image: photo('photo-1600607687920-4e2a09cf159d'), gallery: [photo('photo-1600607687920-4e2a09cf159d'), photo('photo-1600210492486-724fe5c67fb0'), photo('photo-1600566753190-17f0baa2a6c3')], beds: 1, baths: 1, area: '1,060 sq ft',
    description: 'A generous loft with a distinctly downtown point of view. Original brick, polished concrete, and oversized factory windows create a home that feels both grounded and inspiring.',
    features: ['Historic brick building', 'Oversized factory windows', '24-hour front desk', 'Rooftop pool and lounge'],
  },
]
