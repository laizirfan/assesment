import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RoomItem } from '../../core/models/hotel.model';
import { HotelApiService } from '../../core/services/hotel-api.service';
import { StateBoxComponent } from '../../shared/state-box/state-box.component';

@Component({
  selector: 'app-rooms',
  imports: [RouterLink, StateBoxComponent],
  templateUrl: './rooms.component.html',
  styleUrl: './rooms.component.css'
})
export class RoomsComponent implements OnInit {
  pageHeader = {
    pageTitle: 'Our Services',
    pageSubtitle: 'Explore the services we offer.'
  };

  allRooms: RoomItem[] = [];
  filteredRooms: RoomItem[] = [];
  categories: string[] = ['All'];
  selectedCategory = 'All';
  expandedRoomId: number | null = null;
  isLoading = false;
  errorMessage = '';

  constructor(
    private hotelApi: HotelApiService,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadPageData();
  }

  loadPageData(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.hotelApi.getRooms().subscribe({
      next: (services) => {
        this.allRooms = services;
        this.buildCategoryList(services);
        this.filterByCategory('All');
        this.isLoading = false;
        this.changeDetector.detectChanges();
      },
      error: (err: Error) => {
        this.allRooms = [];
        this.filteredRooms = [];
        this.isLoading = false;
        this.errorMessage = err.message || 'Unable to load services.';
        this.changeDetector.detectChanges();
      }
    });
  }

  buildCategoryList(services: RoomItem[]): void {
    this.categories = ['All'];

    for (const service of services) {
      if (service.category && !this.categories.includes(service.category)) {
        this.categories.push(service.category);
      }
    }
  }

  filterByCategory(category: string): void {
    this.selectedCategory = category;
    this.expandedRoomId = null;

    this.filteredRooms = category === 'All'
      ? this.allRooms
      : this.allRooms.filter(item => item.category === category);
  }

  toggleRoomDetails(id: number): void {
    this.expandedRoomId = this.expandedRoomId === id ? null : id;
  }

  isRoomExpanded(id: number): boolean {
    return this.expandedRoomId === id;
  }
}