/**
 * Central Wedding Configuration File
 * ----------------------------------
 * Edit all couple details, dates, venues, events, timeline stories,
 * gallery photos, RSVP settings, WhatsApp number, and music from this single file.
 */

export const weddingConfig = {
  // 1. Couple Information
  couple: {
    brideName: 'Khushi',
    groomName: 'Abhishek',
    brideFullName: 'Khushi Gupta',
    groomFullName: 'Abhishek Gupta',
    initials: 'K & A',
    brideParents: 'Daughter of Mr. Anil Gupta & Mrs. Rama Gupta',
    groomParents: 'Son of Late Mr. Santosh Gupta & Mrs. Ranjani Gupta',
    brideBio:
      'Warm, graceful, and full of light—she brings kindness, laughter, and timeless charm into every moment.',
    groomBio:
      'Thoughtful, grounded, and devoted—he believes in quiet strength, family values, and turning simple days into cherished memories.',
    heroImage: '/images/couple-hero.jpg',
    brideImage: '/images/bride.jpg',
    groomImage: '/images/groom.jpg',
  },

  // 2. Wedding Date, Time & Core Copy
  wedding: {
    // ISO 8601 format with timezone offset (used by the live countdown timer)
    dateISO: '2026-12-12T20:00:00+05:30',
    invitationLabel: 'WEDDING INVITATION',
    familyLead: 'Together with our families',
    displayDate: '12 DECEMBER 2026',
    dayNumber: '12',
    monthName: 'DECEMBER',
    yearNumber: '2026',
    timeLabel: '8:00 PM Onwards',
    locationShort: 'Bilaspur',
    hashtag: '#KhushiFoundHerAbhi',
    weddingMessage:
      'Together with our families, we joyfully invite you to celebrate the beginning of our forever. Your presence, warmth, and blessings mean the world to us as we step into this new chapter hand in hand.',
    postWeddingMessage:
      'Thank you for celebrating our forever with us. With gratitude and love, Khushi & Abhishek.',
  },

  // 3. Primary Wedding Venue
  venue: {
    name: 'Dream Palace',
    address: 'Near Vasant Vihar, Rajkishor Nagar, Bilaspur, Chhattisgarh',
    date: 'Saturday, 12 December 2026',
    time: '8:00 PM Onwards',
    note: 'We look forward to welcoming you and your family with warmth and joy.',
    googleMapsUrl: 'https://maps.google.com/?q=Dream+Palace+Rajkishor+Nagar+Bilaspur',
  },

  // 4. Wedding Celebrations & Functions
  events: [
    {
      id: 'bhajan-sandhya',
      name: 'Bhajan Sandhya & Suruchi Bhoj',
      date: '8 December 2026',
      time: '7:00 PM Onwards',
      venue: 'Sujipura Samudayik Bhavan, Community Hall Sujipura, Jabalpur',
      description:
        'An auspicious evening of devotional melodies, family prayers, and a warm traditional feast.',
      attire: 'Traditional Indian Ethnic',
      icon: 'sparkles',
      mapsUrl: 'https://maps.google.com/?q=Sujipura+Samudayik+Bhavan+Jabalpur',
    },
    {
      id: 'mandap',
      name: 'Mandap',
      date: '9 December 2026',
      time: '11:00 AM Onwards',
      venue: 'Sujipura Samudayik Bhavan, Community Hall Sujipura, Jabalpur',
      description:
        'Sacred morning rituals and elders’ blessings as the wedding mandap is lovingly adorned.',
      attire: 'Ivory, Cream & Soft Pastels',
      icon: 'leaf',
      mapsUrl: 'https://maps.google.com/?q=Sujipura+Samudayik+Bhavan+Jabalpur',
    },
    {
      id: 'haldi',
      name: 'Haldi',
      date: '9 December 2026',
      time: '2:00 PM Onwards',
      venue: 'Sujipura Samudayik Bhavan, Community Hall Sujipura, Jabalpur',
      description:
        'A joyful afternoon of sacred turmeric, marigold petals, folk songs, and warm blessings.',
      attire: 'Shades of Yellow, Ivory & Marigold',
      icon: 'sun',
      mapsUrl: 'https://maps.google.com/?q=Sujipura+Samudayik+Bhavan+Jabalpur',
    },
    {
      id: 'sangeet',
      name: 'Sangeet Night',
      date: '11 December 2026',
      time: '7:00 PM Onwards',
      venue: 'Dream Palace, Near Vasant Vihar, Rajkishor Nagar, Bilaspur',
      description:
        'An evening of music, family performances, celebratory dining, and dancing under the lights.',
      attire: 'Champagne Gold, Silk & Evening Elegance',
      icon: 'music',
      mapsUrl: 'https://maps.google.com/?q=Dream+Palace+Rajkishor+Nagar+Bilaspur',
    },
    {
      id: 'reception',
      name: 'Grand Reception',
      date: '12 December 2026',
      time: '8:00 PM Onwards',
      venue: 'Dream Palace, Near Vasant Vihar, Rajkishor Nagar, Bilaspur',
      description:
        'Join us to bless the newlyweds and share an unforgettable evening of love, celebration, and dinner.',
      attire: 'Traditional Heritage or Formal Evening Wear',
      icon: 'wine',
      mapsUrl: 'https://maps.google.com/?q=Dream+Palace+Rajkishor+Nagar+Bilaspur',
    },
  ],

  // 5. Our Story Timeline
  story: [
    {
      id: 'how-we-met',
      date: 'October 2021',
      title: 'How We Met',
      description:
        'A sunlit afternoon conversation turned into hours of effortless laughter—and the quiet feeling that we had found home.',
      image: '/images/photo-04.jpg',
    },
    {
      id: 'first-memory',
      date: 'March 2022',
      title: 'Our First Memory',
      description:
        'Playful evenings, friendly games, and turning ordinary days into our favorite memories together.',
      image: '/images/photo-05.jpg',
    },
    {
      id: 'the-proposal',
      date: 'December 2025',
      title: 'The Proposal',
      description:
        'Under warm evening lights, a quiet promise was whispered—to walk side by side through every season ahead.',
      image: '/images/photo-03.jpg',
    },
    {
      id: 'forever-begins',
      date: 'December 2026',
      title: 'Forever Begins',
      description:
        'With blessings from above and love from our dearest family and friends, we step joyfully into forever.',
      image: '/images/photo-02.jpg',
    },
  ],

  // 6. Photo Gallery (Replace files in /public/images/ with your real photos)
  // aspect: 'portrait' | 'tall' | 'landscape' | 'square' controls masonry rhythm
  galleryImages: [
    {
      id: 1,
      src: '/images/photo-01.jpg',
      alt: 'Joyful candid laughter together on heritage steps',
      caption: 'Pure Joy',
      aspect: 'tall',
    },
    {
      id: 2,
      src: '/images/photo-02.jpg',
      alt: 'Couple dancing beneath a carved temple archway',
      caption: 'Sacred Blessings',
      aspect: 'portrait',
    },
    {
      id: 3,
      src: '/images/photo-03.jpg',
      alt: 'Evening portrait together under warm lights',
      caption: 'Evening Glow',
      aspect: 'tall',
    },
    {
      id: 4,
      src: '/images/photo-04.jpg',
      alt: 'Warm daytime smile surrounded by greenery',
      caption: 'Sunlit Afternoons',
      aspect: 'portrait',
    },
    {
      id: 5,
      src: '/images/photo-05.jpg',
      alt: 'Playful date afternoon playing pool together',
      caption: 'Playful Moments',
      aspect: 'tall',
    },
    {
      id: 6,
      src: '/images/photo-06.jpg',
      alt: 'Quiet serene embrace on heritage sandstone steps',
      caption: 'Side by Side',
      aspect: 'portrait',
    },
  ],

  // 7. RSVP & WhatsApp Settings
  rsvp: {
    heading: 'KINDLY RESPOND',
    subheading: 'Please confirm your presence by 1 November 2026',
    // Include country code without '+' or spaces, e.g., '919876543210'
    whatsappNumber: '919876543210',
    whatsappButtonLabel: 'RSVP via WhatsApp',
    whatsappMessageTemplate:
      'Hello, I would like to confirm my presence for the wedding of {bride} & {groom}.',
  },

  // 8. Background Music Configuration
  music: {
    src: '/music/wedding-music.mp3',
    title: 'Shehnai & Acoustic Strings',
    autoplayOnOpen: true,
  },
};
