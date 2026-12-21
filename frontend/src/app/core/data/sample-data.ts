import {
  AboutPageData,
  HomePageData,
  RoomItem,
  RoomsPageHeaderData
} from '../models/hotel.model';

// Temporary preview data used only while environment.useSampleData is true.
// Once the Strapi CMS backend is running, set useSampleData to false in
// src/environments/environment.ts so all content loads directly from Strapi.

// export const SAMPLE_HOME_PAGE: HomePageData = {
//   headline: 'Calm Coastal Comfort in the Heart of the City',
//   subheadline:
//     'Discover bright blue-and-white guest rooms, warm hospitality, and effortless stay booking designed for both business travelers and families.',
//   coverImageUrl: 'images/hero-hotel.jpg',
//   coverImageAlt: 'AzureBay Hotel exterior and blue swimming pool at golden hour',
//   primaryButtonText: 'Explore Our Rooms',
//   primaryButtonLink: '/rooms',
//   overviewTitle: 'Welcome to AzureBay Hotel',
//   overviewDescription:
//     'AzureBay Hotel combines peaceful modern architecture with attentive service. Every room is prepared with crisp linens, bright natural light, and thoughtful comforts so you can rest easily after a day of travel or work.',
//   overviewNote:
//     'Whether you are planning a weekend getaway, a family holiday, or a short business visit, our team is ready to make your stay smooth from check-in to check-out.',
//   highlightsTitle: 'Why Guests Choose Us',
//   highlightsSubtitle:
//     'Simple, reliable hotel amenities designed to make every stay comfortable.',
//   highlights: [
//     {
//       id: 1,
//       iconUrl: '',
// iconAlt: 'Highlight icon',
//       title: 'High-Speed Wi-Fi',
//       description:
//         'Complimentary fiber internet across all guest rooms, lobby lounges, and meeting spaces.'
//     },
//     {
//       id: 2,
//       iconUrl: '',
// iconAlt: 'Highlight icon',
//       title: 'Outdoor Swimming Pool',
//       description:
//         'Relax by our temperature-controlled courtyard pool open daily from morning until sunset.'
//     },
//     {
//       id: 3,
//      iconUrl: '',
// iconAlt: 'Highlight icon',
//       title: 'Fresh Morning Breakfast',
//       description:
//         'Start your day with a rotating buffet of warm dishes, fresh fruit, bakery items, and coffee.'
//     },
//     {
//       id: 4,
//      iconUrl: '',
// iconAlt: 'Highlight icon',
//       title: '24-Hour Front Desk',
//       description:
//         'Our reception team is available day and night for check-in help, local tips, and airport transfers.'
//     }
//   ],
//   ctaTitle: 'Planning Your Next Stay?',
//   ctaDescription:
//     'Browse our available room categories or send us a quick booking inquiry and our team will respond promptly.',
//   ctaButtonText: 'Send an Inquiry'
// };


export const SAMPLE_HOME_PAGE: HomePageData = {
  headline: 'Calm Coastal Comfort in the Heart of the City',
  subheadline:
    'Discover bright blue-and-white guest rooms, warm hospitality, and effortless stay booking designed for both business travelers and families.',
  coverImageUrl: 'images/hero-hotel.jpg',
  coverImageAlt: 'AzureBay Hotel exterior and blue swimming pool at golden hour',
  primaryButtonText: 'Explore Our Rooms',
  primaryButtonLink: '/rooms',
  overviewTitle: 'Welcome to AzureBay Hotel',
  overviewDescription:
    'AzureBay Hotel combines peaceful modern architecture with attentive service. Every room is prepared with crisp linens, bright natural light, and thoughtful comforts so you can rest easily after a day of travel or work.',
  highlights: [
    {
      id: 1,
      iconUrl: '',
      iconAlt: 'Wi-Fi',
      title: 'High-Speed Wi-Fi',
      description: 'Complimentary fiber internet across all guest rooms, lobby lounges, and meeting spaces.'
    },
    {
      id: 2,
      iconUrl: '',
      iconAlt: 'Swimming pool',
      title: 'Outdoor Swimming Pool',
      description: 'Relax by our temperature-controlled courtyard pool open daily from morning until sunset.'
    },
    {
      id: 3,
      iconUrl: '',
      iconAlt: 'Breakfast',
      title: 'Fresh Morning Breakfast',
      description: 'Start your day with a rotating buffet of warm dishes, fresh fruit, bakery items, and coffee.'
    },
    {
      id: 4,
      iconUrl: '',
      iconAlt: 'Front desk',
      title: '24-Hour Front Desk',
      description: 'Our reception team is available day and night for check-in help, local tips, and airport transfers.'
    }
  ]
};


export const SAMPLE_ROOMS_PAGE_HEADER: RoomsPageHeaderData = {
  pageTitle: 'Our Rooms & Suites',
  pageSubtitle:
    'Browse our thoughtfully designed rooms. Filter by category or open room details to compare space, beds, and included amenities.'
};

export const SAMPLE_ROOMS: RoomItem[] = [
  {
    id: 1,
    title: 'Web Development',
    category: 'Development',
    summary: 'Custom websites and web applications for businesses.',
    description: 'We build responsive and user-friendly web solutions.',
    thumbnailUrl: '',
    thumbnailAlt: 'Web development'
  },
  {
    id: 2,
    title: 'Digital Marketing',
    category: 'Marketing',
    summary: 'Digital strategies to grow your online presence.',
    description: 'We help businesses reach and engage their target audience.',
    thumbnailUrl: '',
    thumbnailAlt: 'Digital marketing'
  },
  {
    id: 3,
    title: 'UI/UX Design',
    category: 'Design',
    summary: 'Intuitive and engaging digital experiences.',
    description: 'We design user-friendly interfaces for digital products.',
    thumbnailUrl: '',
    thumbnailAlt: 'UI UX design'
  }
];

export const SAMPLE_ABOUT_PAGE: AboutPageData = {
   title: 'About Us',
  description: 'We provide reliable digital solutions to help businesses grow.',
  companyImageUrl: '',
  companyImageAlt: 'Company image',
  mission: 'To deliver meaningful digital solutions.',
  vision: 'To empower businesses through technology.',
  milestones: []
};
