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
    brideFullName: 'Khushi Sharma',
    groomFullName: 'Abhishek Verma',
    initials: 'K & A',
    brideParents: 'Daughter of Mr. Rajesh Sharma & Mrs. Meera Sharma',
    groomParents: 'Son of Mr. Sanjay Verma & Mrs. Sunita Verma',
    brideBio:
      'An architect with a gentle heart, a love for classical ragas, handwritten letters, and sunlit courtyard mornings.',
    groomBio:
      'A product designer who believes in quiet kindness, long coastal drives, and turning ordinary evenings into warm memories.',
    heroImage: '/images/couple-hero.jpg',
    brideImage: '/images/bride.jpg',
    groomImage: '/images/groom.jpg',
  },

  // 2. Wedding Date, Time & Core Copy
  wedding: {
    // ISO 8601 format with timezone offset (used by the live countdown timer)
    dateISO: '2026-12-12T19:00:00+05:30',
    invitationLabel: 'WEDDING INVITATION',
    familyLead: 'Together with our families',
    displayDate: '12 DECEMBER 2026',
    dayNumber: '12',
    monthName: 'DECEMBER',
    yearNumber: '2026',
    timeLabel: '7:00 PM Onwards',
    locationShort: 'Udaipur, Rajasthan',
    hashtag: '#KhushiFoundHerAbhi',
    weddingMessage:
      'Together with our families, we joyfully invite you to celebrate the beginning of our forever. Your presence, warmth, and blessings mean the world to us as we step into this new chapter hand in hand.',
    postWeddingMessage:
      'Thank you for celebrating our forever with us. With gratitude and love, Khushi & Abhishek.',
  },

  // 3. Primary Wedding Venue
  venue: {
    name: 'Taj Fateh Prakash Palace',
    address: 'City Palace Complex, Lake Pichola, Udaipur, Rajasthan 313001',
    date: 'Saturday, 12 December 2026',
    time: 'Baraat at 6:30 PM · Pheras at 8:00 PM',
    note: 'Valet parking and heritage shuttle assistance available at the palace main gate.',
    googleMapsUrl: 'https://maps.google.com/?q=Taj+Fateh+Prakash+Palace+Udaipur',
  },

  // 4. Wedding Celebrations & Functions
  events: [
    {
      id: 'haldi',
      name: 'Haldi',
      date: '10 December 2026',
      time: '10:30 AM – 1:30 PM',
      venue: 'Surya Darshan Courtyard',
      description:
        'A sunlit morning of sacred turmeric, marigold petals, folk melodies, and joyful blessings.',
      attire: 'Shades of Ivory, Butter Yellow & Marigold',
      icon: 'sun',
      mapsUrl: 'https://maps.google.com/?q=Taj+Fateh+Prakash+Palace+Udaipur',
    },
    {
      id: 'mehendi',
      name: 'Mehendi',
      date: '10 December 2026',
      time: '4:00 PM – 7:30 PM',
      venue: 'Lotus Terrace Gardens',
      description:
        'Intricate henna artistry, acoustic dholak tunes, floral tea, and lakeside conversations.',
      attire: 'Muted Sage, Mint & Botanical Pastels',
      icon: 'leaf',
      mapsUrl: 'https://maps.google.com/?q=Taj+Fateh+Prakash+Palace+Udaipur',
    },
    {
      id: 'sangeet',
      name: 'Sangeet',
      date: '11 December 2026',
      time: '7:30 PM Onwards',
      venue: 'Darbar Hall & Amphitheatre',
      description:
        'An evening of music, choreographed family performances, starlit dining, and dancing.',
      attire: 'Champagne Gold, Silk & Evening Sparkle',
      icon: 'music',
      mapsUrl: 'https://maps.google.com/?q=Taj+Fateh+Prakash+Palace+Udaipur',
    },
    {
      id: 'wedding',
      name: 'Wedding',
      date: '12 December 2026',
      time: '6:30 PM Onwards',
      venue: 'Taj Fateh Prakash Palace',
      description:
        'Royal Baraat welcome followed by sacred Vedic vows under a floral lakeside mandap.',
      attire: 'Traditional Indian Heritage · Ivory, Gold & Crimson',
      icon: 'sparkles',
      mapsUrl: 'https://maps.google.com/?q=Taj+Fateh+Prakash+Palace+Udaipur',
    },
    {
      id: 'reception',
      name: 'Reception',
      date: '13 December 2026',
      time: '7:30 PM Onwards',
      venue: 'The Grand Jagmandir Pavilion',
      description:
        'A warm candlelit banquet to toast the newlyweds and share heartfelt blessings.',
      attire: 'Formal Indian or Black-Tie Elegance',
      icon: 'wine',
      mapsUrl: 'https://maps.google.com/?q=Jagmandir+Island+Palace+Udaipur',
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
