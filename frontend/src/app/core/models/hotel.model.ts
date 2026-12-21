// These interfaces describe the exact shape of data used across the hotel app
// and returned by the Strapi REST API.

// Basic Strapi media object for images uploaded in Strapi Media Library.
export interface StrapiMedia {
  id: number;
  url: string;
  alternativeText?: string;
}

// Generic wrapper for a Strapi Single Type API response.
export interface StrapiSingleResponse<T> {
  data: T | null;
}

// Generic wrapper for a Strapi Collection Type API response.
export interface StrapiCollectionResponse<T> {
  data: T[];
}

///started
// A single highlight card shown on the Home page (repeatable Strapi component).
// export interface HighlightItem {
//   id: number;
//   iconClass: string;
//   title: string;
//   description: string;
// }

// // Data for the Home page (Strapi Single Type: home-page).
// export interface HomePageData {
//   headline: string;
//   subheadline: string;
//   coverImageUrl: string;
//   coverImageAlt: string;
//   primaryButtonText: string;
//   primaryButtonLink: string;
//   overviewTitle: string;
//   overviewDescription: string;
//   overviewNote: string;
//   highlightsTitle: string;
//   highlightsSubtitle: string;
//   highlights: HighlightItem[];
//   ctaTitle: string;
//   ctaDescription: string;
//   ctaButtonText: string;
// }

// // Raw shape returned by Strapi for the home-page Single Type.
// export interface StrapiHomePageRaw {
//   id: number;
//   headline: string;
//   subheadline: string;
//   coverImage?: StrapiMedia | null;
//   primaryButtonText: string;
//   primaryButtonLink: string;
//   overviewTitle: string;
//   overviewDescription: string;
//   overviewNote: string;
//   highlightsTitle: string;
//   highlightsSubtitle: string;
//   highlights?: HighlightItem[];
//   ctaTitle: string;
//   ctaDescription: string;
//   ctaButtonText: string;
// }

////here

//new here


 // A single highlight card shown on the Home page.
export interface HighlightItem {
  id: number;
  title: string;
  description: string;
  iconUrl: string;
  iconAlt: string;
}

// Data used by the Home page.
export interface HomePageData {
  headline: string;
  subheadline: string;
  coverImageUrl: string;
  coverImageAlt: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  overviewTitle: string;
  overviewDescription: string;
  highlights: HighlightItem[];
}

// Raw shape returned by Strapi.
export interface StrapiHomePageRaw {
  id: number;
  headline: string;
  subheadline: string;
  coverImage?: StrapiMedia | null;
  primaryActionText: string;
  primaryActionLink: string;
  introTitle: string;
  introDescription: string;
  highlights?: {
    id: number;
    title: string;
    description: string;
    icon?: StrapiMedia | null;
  }[];
}


//new here

// Header text for the Rooms / Catalog page (Strapi Single Type: rooms-page).
export interface RoomsPageHeaderData {
  pageTitle: string;
  pageSubtitle: string;
}

export interface RoomItem {
  id: number;
  title: string;
  category: string;
  summary: string;
  description: string;
  thumbnailUrl: string;
  thumbnailAlt: string;
}

export interface StrapiRoomRaw {
  id: number;
  title: string;
  category: string;
  summary: string;
  thumbnail?: StrapiMedia | null;
}

// A milestone entry shown on the About page (repeatable Strapi component).
export interface MilestoneItem {
  id: number;
  year: string;
  title: string;
  description: string;
}

// A team member entry shown on the About page (repeatable Strapi component).
export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
}

// Data for the About and Contact page (Strapi Single Type: about-page).
export interface AboutPageData {
  pageTitle: string;
  pageSubtitle: string;
  storyTitle: string;
  storyParagraphOne: string;
  storyParagraphTwo: string;
  lobbyImageUrl: string;
  lobbyImageAlt: string;
  address: string;
  phone: string;
  email: string;
  checkInOutHours: string;
  milestonesTitle: string;
  milestones: MilestoneItem[];
  teamTitle: string;
  teamSubtitle: string;
  teamMembers: TeamMember[];
}

// Raw shape returned by Strapi for the about-page Single Type.
export interface StrapiAboutPageRaw {
  id: number;
  pageTitle: string;
  pageSubtitle: string;
  storyTitle: string;
  storyParagraphOne: string;
  storyParagraphTwo: string;
  lobbyImage?: StrapiMedia | null;
  address: string;
  phone: string;
  email: string;
  checkInOutHours: string;
  milestonesTitle: string;
  milestones?: MilestoneItem[];
  teamTitle: string;
  teamSubtitle: string;
  teamMembers?: TeamMember[];
}

// Payload sent via HTTP POST to Strapi Collection Type: inquiry.
export interface InquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  roomType: string;
  checkInDate: string;
  checkOutDate: string;
  guests: number;
  message: string;
}

// Response returned after submitting an inquiry to Strapi.
export interface InquiryResponse {
  id: number;
  message: string;
}
