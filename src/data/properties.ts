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
    id: 'willow-house', title: 'Kisumu Garden House', location: 'Milimani, Kisumu', price: 'KSh 18,500,000', priceNote: 'Asking price', category: 'For sale',
    image: photo('photo-1600607687939-ce8a6c25118c'), gallery: [photo('photo-1600607687939-ce8a6c25118c'), photo('photo-1600566753086-00f18fb6b3ea'), photo('photo-1600210492486-724fe5c67fb0')], beds: 3, baths: 2, area: '199 m²', tag: 'Just listed',
    description: 'A bright family home in leafy Milimani, with generous indoor-outdoor living and room to gather. Close to schools, shops, and the everyday conveniences of central Kisumu.',
    features: ['Private garden and outdoor dining', 'Three comfortable bedrooms', 'Fitted kitchen', 'Secure gated compound'],
  },
  {
    id: 'casa-luna', title: 'Lakeview Guest House', location: 'Dunga, Kisumu', price: 'KSh 8,500 / night', priceNote: 'From / night', category: 'Airbnb',
    image: photo('photo-1600607687920-4e2a09cf159d'), gallery: [photo('photo-1600607687920-4e2a09cf159d'), photo('photo-1600607687939-ce8a6c25118c'), photo('photo-1600566753190-17f0baa2a6c3')], beds: 2, baths: 2, area: '136 m²', tag: 'Guest favorite',
    description: 'A relaxed short-stay home near the lake, made for slow mornings and easy evenings. Enjoy a private outdoor space, breezy rooms, and convenient access to Dunga Beach and the city.',
    features: ['Private outdoor seating', 'Two ensuite bedrooms', 'Kitchen and dining area', 'Easy access to the lake'],
  },
  {
    id: 'oceanview-flat', title: 'Kiboko Court Apartment', location: 'Kisumu CBD, Kisumu', price: 'KSh 45,000 / mo', priceNote: 'Monthly rent', category: 'For rent',
    image: photo('photo-1600566753190-17f0baa2a6c3'), gallery: [photo('photo-1600566753190-17f0baa2a6c3'), photo('photo-1600607687939-ce8a6c25118c'), photo('photo-1600210492486-724fe5c67fb0')], beds: 2, baths: 2, area: '110 m²',
    description: 'A bright, well-kept apartment in a convenient central location. Enjoy a practical layout, a private balcony, and easy access to shops, offices, and public transport around Kisumu CBD.',
    features: ['Private balcony', 'Two bedrooms', 'Secure parking', 'Close to shops and transport'],
  },
  {
    id: 'atelier-residences', title: 'Lake Basin Apartments', location: 'Mamboleo, Kisumu', price: 'KSh 9,800,000', priceNote: 'Asking price', category: 'Apartment',
    image: photo('photo-1600210492486-724fe5c67fb0'), gallery: [photo('photo-1600210492486-724fe5c67fb0'), photo('photo-1600566753086-00f18fb6b3ea'), photo('photo-1600607687920-4e2a09cf159d')], beds: 2, baths: 2, area: '123 m²', tag: 'View by appointment',
    description: 'A spacious, modern apartment in the growing Mamboleo area. Practical open-plan living, good natural light, and access to local shopping make it an inviting option for homeowners and investors.',
    features: ['Open-plan living and dining', 'Two ensuite bedrooms', 'Secure shared compound', 'Near local shopping'],
  },
  {
    id: 'olive-grove-estate', title: 'Riat Hills View Plot', location: 'Riat Hills, Kisumu', price: 'KSh 5,500,000', priceNote: 'Asking price', category: 'Land',
    image: photo('photo-1500382017468-9049fed747ef'), gallery: [photo('photo-1500382017468-9049fed747ef'), photo('photo-1500530855697-b586d89ba3ee'), photo('photo-1470770841072-f978cf4d019e')], area: '2.4 acres', tag: 'Rare find',
    description: 'A generous plot in the Riat Hills area with open views and space to plan a family home. Conveniently connected to Kisumu while offering a quieter setting away from the busiest streets.',
    features: ['Approximately 0.4 acres', 'Elevated area views', 'Road access nearby', 'Suitable for a residential project'],
  },
  {
    id: 'palm-house', title: 'Kisumu City Stay', location: 'Milimani, Kisumu', price: 'KSh 11,000 / night', priceNote: 'From / night', category: 'Airbnb',
    image: photo('photo-1600566753086-00f18fb6b3ea'), gallery: [photo('photo-1600566753086-00f18fb6b3ea'), photo('photo-1600607687939-ce8a6c25118c'), photo('photo-1600210492486-724fe5c67fb0')], beds: 3, baths: 2, area: '172 m²', tag: 'Guest favorite',
    description: 'A comfortable furnished home for a weekend in Kisumu or a longer visit. Set in Milimani with space to gather, unwind, and reach the lakeside and city centre with ease.',
    features: ['Private garden seating', 'Three bedrooms', 'Equipped kitchen', 'Convenient Milimani location'],
  },
  {
    id: 'cedar-cottage', title: 'Nyamasaria Family Home', location: 'Nyamasaria, Kisumu', price: 'KSh 35,000 / mo', priceNote: 'Monthly rent', category: 'For rent',
    image: photo('photo-1600566752355-35792bedcfea'), gallery: [photo('photo-1600566752355-35792bedcfea'), photo('photo-1600566753086-00f18fb6b3ea'), photo('photo-1600210492486-724fe5c67fb0')], beds: 2, baths: 1, area: '87 m²',
    description: 'A welcoming two-bedroom home in Nyamasaria with a practical layout and a little outdoor space. A good fit for anyone looking for comfortable, straightforward living in Kisumu.',
    features: ['Private outdoor space', 'Two bedrooms', 'Off-street parking', 'Convenient road access'],
  },
  {
    id: 'ridgeview-residence', title: 'Riat Ridge Residence', location: 'Riat Hills, Kisumu', price: 'KSh 24,000,000', priceNote: 'Asking price', category: 'For sale',
    image: photo('photo-1600607687644-c7171b42498f'), gallery: [photo('photo-1600607687644-c7171b42498f'), photo('photo-1600607687939-ce8a6c25118c'), photo('photo-1600566753190-17f0baa2a6c3')], beds: 4, baths: 3, area: '266 m²', tag: 'New listing',
    description: 'A generously sized home in the Riat Hills area, with bright living spaces, room for a growing family, and a peaceful residential setting within reach of Kisumu town.',
    features: ['Four bedrooms', 'Spacious living and dining areas', 'Private compound', 'Residential setting with open views'],
  },
  {
    id: 'juniper-lot', title: 'Kondele Residential Plot', location: 'Kondele, Kisumu', price: 'KSh 2,800,000', priceNote: 'Asking price', category: 'Land',
    image: photo('photo-1470770841072-f978cf4d019e'), gallery: [photo('photo-1470770841072-f978cf4d019e'), photo('photo-1500530855697-b586d89ba3ee'), photo('photo-1500382017468-9049fed747ef')], area: '50 × 100 ft',
    description: 'A residential plot in the established Kondele area, offering a practical starting point for a home build or a long-term land investment. Buyers should independently verify title and services.',
    features: ['50 × 100 ft plot', 'Residential neighbourhood', 'Access road nearby', 'Verify title and utilities before purchase'],
  },
  {
    id: 'parker-loft', title: 'Kisumu Heights Apartment', location: 'Tom Mboya Estate, Kisumu', price: 'KSh 7,200,000', priceNote: 'Asking price', category: 'Apartment',
    image: photo('photo-1600607687920-4e2a09cf159d'), gallery: [photo('photo-1600607687920-4e2a09cf159d'), photo('photo-1600210492486-724fe5c67fb0'), photo('photo-1600566753190-17f0baa2a6c3')], beds: 1, baths: 1, area: '72 m²',
    description: 'A well-planned one-bedroom apartment in Tom Mboya Estate. Comfortable proportions and a convenient location make it an appealing first home or investment opportunity in Kisumu.',
    features: ['One bedroom', 'Bright open living space', 'Secure access', 'Convenient estate location'],
  },
]
