export interface StrapiMedia {
  id: number;
  url: string;
  alternativeText?: string;
}

export interface StrapiSingleResponse<T> {
  data: T | null;
}

export interface StrapiCollectionResponse<T> {
  data: T[];
}

export interface HighlightItem {
  id: number;
  title: string;
  description: string;
  iconUrl: string;
  iconAlt: string;
}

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

export interface MilestoneItem {
  id: number;
  year: string;
  title: string;
  description: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
}

export interface AboutPageData {
  title: string;
  description: string;
  companyImageUrl: string;
  companyImageAlt: string;
  mission: string;
  vision: string;
  milestones: MilestoneItem[];
}

export interface StrapiAboutPageRaw {
  id: number;
  title: string;
  description: string;
  companyImage?: StrapiMedia | null;
  mission: string;
  vision: string;
  milestones?: MilestoneItem[];
}

export interface InquiryPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface InquiryResponse {
  id: number;
  message: string;
}
