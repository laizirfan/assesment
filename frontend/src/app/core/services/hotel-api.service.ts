import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, delay, map, of, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  AboutPageData,
  HomePageData,
  InquiryPayload,
  InquiryResponse,
  RoomItem,
  RoomsPageHeaderData,
  StrapiAboutPageRaw,
  StrapiCollectionResponse,
  StrapiHomePageRaw,
  StrapiRoomRaw,
  StrapiSingleResponse
} from '../models/hotel.model';
import {
  SAMPLE_ABOUT_PAGE,
  SAMPLE_HOME_PAGE,
  SAMPLE_ROOMS,
  SAMPLE_ROOMS_PAGE_HEADER
} from '../data/sample-data';

// This service handles all communication between Angular and the Strapi CMS backend.
// Every page calls this service instead of making HTTP calls directly inside components.
@Injectable({
  providedIn: 'root'
})
export class HotelApiService {
  // Base API URL read from the environment file (never hardcoded here).
  private apiBaseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Converts a Strapi image path (like "/uploads/room.jpg") into a full URL.
  // If the path is empty, returns an empty string.
  private buildImageUrl(imagePath: string | undefined): string {
    if (!imagePath) {
      return '';
    }

    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      return imagePath;
    } else if (imagePath.startsWith('/')) {
      return this.apiBaseUrl + imagePath;
    } else {
      return this.apiBaseUrl + '/' + imagePath;
    }
  }

  // Fetches the Home page content from Strapi Single Type: /api/home-page.
  getHomePage(): Observable<HomePageData> {
    if (environment.useSampleData) {
      // Short delay lets developers see the loading spinner working cleanly.
      return of(SAMPLE_HOME_PAGE).pipe(delay(250));
    }

    const url = this.apiBaseUrl + '/api/home-page?populate=*';

    return this.http.get<StrapiSingleResponse<StrapiHomePageRaw>>(url).pipe(
      map((response) => {
        if (!response.data) {
          throw new Error('Home page content is empty in Strapi.');
        }

        const raw = response.data;
        // const formatted: HomePageData = {
        //   headline: raw.headline,
        //   subheadline: raw.subheadline,
        //   coverImageUrl: this.buildImageUrl(raw.coverImage?.url),
        //   coverImageAlt: raw.coverImage?.alternativeText || 'Hotel cover image',
        //   primaryButtonText: raw.primaryButtonText,
        //   primaryButtonLink: raw.primaryButtonLink,
        //   overviewTitle: raw.overviewTitle,
        //   overviewDescription: raw.overviewDescription,
        //   overviewNote: raw.overviewNote,
        //   highlightsTitle: raw.highlightsTitle,
        //   highlightsSubtitle: raw.highlightsSubtitle,
        //   highlights: raw.highlights || [],
        //   ctaTitle: raw.ctaTitle,
        //   ctaDescription: raw.ctaDescription,
        //   ctaButtonText: raw.ctaButtonText
        // };
const formatted: HomePageData = {
  headline: raw.headline,
  subheadline: raw.subheadline,
  coverImageUrl: this.buildImageUrl(raw.coverImage?.url),
  coverImageAlt: raw.coverImage?.alternativeText || 'Hotel cover image',
  primaryButtonText: raw.primaryActionText,
  primaryButtonLink: raw.primaryActionLink,
  overviewTitle: raw.introTitle,
  overviewDescription: raw.introDescription,
  highlights: (raw.highlights || []).map((item) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    iconUrl: this.buildImageUrl(item.icon?.url),
    iconAlt: item.icon?.alternativeText || item.title
  }))
};
        return formatted;
      }),
      catchError((error) => {
        console.error('Failed to load home page from Strapi:', error);
        return throwError(() => new Error('Unable to load the home page right now. Please make sure the CMS server is running.'));
      })
    );
  }

  // Fetches the Rooms page header from Strapi Single Type: /api/rooms-page.
  getRoomsPageHeader(): Observable<RoomsPageHeaderData> {
    if (environment.useSampleData) {
      return of(SAMPLE_ROOMS_PAGE_HEADER).pipe(delay(200));
    }

    const url = this.apiBaseUrl + '/api/rooms-page';

    return this.http.get<StrapiSingleResponse<RoomsPageHeaderData>>(url).pipe(
      map((response) => {
        if (!response.data) {
          return {
            pageTitle: 'Our Rooms & Suites',
            pageSubtitle: 'Explore available rooms managed in Strapi CMS.'
          };
        }
        return response.data;
      }),
      catchError((error) => {
        console.error('Failed to load rooms page header:', error);
        return throwError(() => new Error('Unable to load the rooms header right now.'));
      })
    );
  }

  // Fetches the full list of rooms from Strapi Collection Type: /api/rooms.
 getRooms(): Observable<RoomItem[]> {
  if (environment.useSampleData) {
    return of(SAMPLE_ROOMS).pipe(delay(300));
  }

  const url = this.apiBaseUrl + '/api/service-items?populate=*';

  return this.http.get<StrapiCollectionResponse<StrapiRoomRaw>>(url).pipe(
    map((response) =>
      (response.data || []).map((item) => ({
        id: item.id,
        title: item.title,
        category: item.category,
        summary: item.summary,
        description: item.summary,
        thumbnailUrl: this.buildImageUrl(item.thumbnail?.url),
        thumbnailAlt: item.thumbnail?.alternativeText || item.title
      }))
    ),
    catchError((error) => {
      console.error('Failed to load services from Strapi:', error);
      return throwError(() => new Error('Unable to load services right now.'));
    })
  );
}

  // Fetches About & Contact page content from Strapi Single Type: /api/about-page.
  getAboutPage(): Observable<AboutPageData> {
    if (environment.useSampleData) {
      return of(SAMPLE_ABOUT_PAGE).pipe(delay(250));
    }

    const url = this.apiBaseUrl + '/api/about-page?populate=*';

    return this.http.get<StrapiSingleResponse<StrapiAboutPageRaw>>(url).pipe(
      map((response) => {
        if (!response.data) {
          throw new Error('About page content is empty in Strapi.');
        }

        const raw = response.data;
        const formatted: AboutPageData = {
          pageTitle: raw.pageTitle,
          pageSubtitle: raw.pageSubtitle,
          storyTitle: raw.storyTitle,
          storyParagraphOne: raw.storyParagraphOne,
          storyParagraphTwo: raw.storyParagraphTwo,
          lobbyImageUrl: this.buildImageUrl(raw.lobbyImage?.url),
          lobbyImageAlt: raw.lobbyImage?.alternativeText || 'Hotel lobby',
          address: raw.address,
          phone: raw.phone,
          email: raw.email,
          checkInOutHours: raw.checkInOutHours,
          milestonesTitle: raw.milestonesTitle,
          milestones: raw.milestones || [],
          teamTitle: raw.teamTitle,
          teamSubtitle: raw.teamSubtitle,
          teamMembers: raw.teamMembers || []
        };

        return formatted;
      }),
      catchError((error) => {
        console.error('Failed to load about page from Strapi:', error);
        return throwError(() => new Error('Unable to load the about page right now. Please make sure the CMS server is running.'));
      })
    );
  }

  // Submits a guest contact or booking inquiry to Strapi via HTTP POST.
  submitInquiry(payload: InquiryPayload): Observable<InquiryResponse> {
    if (environment.useSampleData) {
      // Preview mode simulation when Strapi is not yet connected.
      const previewResult: InquiryResponse = {
        id: Date.now(),
        message: 'Inquiry received in preview mode. Connect Strapi to save entries to the database.'
      };
      return of(previewResult).pipe(delay(500));
    }

    const url = this.apiBaseUrl + '/api/inquiries';
    // Strapi expects POST bodies wrapped inside a "data" object.
    const requestBody = { data: payload };

    return this.http.post<StrapiSingleResponse<{ id: number }>>(url, requestBody).pipe(
      map((response) => {
        return {
          id: response.data?.id || 0,
          message: 'Your inquiry has been submitted successfully. Our team will contact you shortly.'
        };
      }),
      catchError((error) => {
        console.error('Failed to submit inquiry to Strapi:', error);
        return throwError(() => new Error('Could not send your inquiry right now. Please try again later.'));
      })
    );
  }
}


