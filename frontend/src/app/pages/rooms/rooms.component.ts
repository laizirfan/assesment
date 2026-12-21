import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RoomItem, RoomsPageHeaderData } from '../../core/models/hotel.model';
import { HotelApiService } from '../../core/services/hotel-api.service';
import { StateBoxComponent } from '../../shared/state-box/state-box.component';

// Rooms catalog page that loads the CMS header and list of hotel rooms.
@Component({
  selector: 'app-rooms',
  imports: [RouterLink, StateBoxComponent],
  templateUrl: './rooms.component.html',
  styleUrl: './rooms.component.css'
})
export class RoomsComponent implements OnInit {
  // CMS-managed page header text.
  pageHeader: RoomsPageHeaderData = {
    pageTitle: 'Our Rooms & Suites',
    pageSubtitle: 'Browse available rooms and suites.'
  };

  // Full room list returned from the API and the filtered list shown on screen.
  allRooms: RoomItem[] = [];
  filteredRooms: RoomItem[] = [];

  // Category filter buttons built dynamically from the loaded rooms.
  categories: string[] = ['All'];
  selectedCategory = 'All';

  // Stores the ID of the room whose details panel is currently expanded.
  expandedRoomId: number | null = null;

  // Controls Loading and Error screen states.
  isLoading = false;
  errorMessage = '';

  constructor(
    private hotelApi: HotelApiService,
    private changeDetector: ChangeDetectorRef
  ) {}

  // Runs once when the Rooms page opens.
  ngOnInit(): void {
    this.loadPageData();
  }

  // Loads both the page header text and the list of rooms from the API service.
  loadPageData(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.changeDetector.detectChanges();

    this.hotelApi.getRoomsPageHeader().subscribe({
      next: (headerData) => {
        this.pageHeader = headerData;
        this.changeDetector.detectChanges();
      },
      error: (err: Error) => {
        // Keep the default header text if only the header call fails.
        console.error(err.message);
      }
    });

    this.hotelApi.getRooms().subscribe({
      next: (rooms) => {
        this.allRooms = rooms;
        this.buildCategoryList(rooms);
        this.filterByCategory('All');
        this.isLoading = false;
        this.changeDetector.detectChanges();
      },
      error: (err: Error) => {
        this.allRooms = [];
        this.filteredRooms = [];
        this.isLoading = false;
        this.errorMessage = err.message || 'Unable to load rooms.';
        this.changeDetector.detectChanges();
      }
    });
  }

  // Creates a clean list of unique category names for the filter buttons.
  buildCategoryList(rooms: RoomItem[]): void {
    const uniqueCategories: string[] = ['All'];

    for (let i = 0; i < rooms.length; i++) {
      const currentCategory = rooms[i].category;
      if (currentCategory && !uniqueCategories.includes(currentCategory)) {
        uniqueCategories.push(currentCategory);
      }
    }

    this.categories = uniqueCategories;
  }

  // Filters the displayed room cards based on the selected category button.
  filterByCategory(category: string): void {
    this.selectedCategory = category;
    this.expandedRoomId = null;

    if (category === 'All') {
      this.filteredRooms = this.allRooms;
    } else {
      const matchingRooms: RoomItem[] = [];

      for (let i = 0; i < this.allRooms.length; i++) {
        if (this.allRooms[i].category === category) {
          matchingRooms.push(this.allRooms[i]);
        }
      }

      this.filteredRooms = matchingRooms;
    }
  }

  // Opens or closes the expandable details panel for one room card.
  toggleRoomDetails(roomId: number): void {
    if (this.expandedRoomId === roomId) {
      this.expandedRoomId = null;
    } else {
      this.expandedRoomId = roomId;
    }
  }

  // Checks if a specific room card's details panel is currently open.
  isRoomExpanded(roomId: number): boolean {
    if (this.expandedRoomId === roomId) {
      return true;
    } else {
      return false;
    }
  }
}
