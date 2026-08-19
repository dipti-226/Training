import { Component, Input, OnInit, inject } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { HighlightDirective } from '../../directives/highlight';
import { CapitalizePipe } from '../../pipes/capitalize-pipe';
import { UserService, ApiUser } from '../../services/user';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

@Component({
  selector: 'app-user-list',
  imports: [
    NgIf,
    NgFor,
    HighlightDirective,
    CapitalizePipe
  ],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserListComponent implements OnInit {

  @Input() users: User[] = [];

  apiUsers: ApiUser[] = [];

  isLoading = false;

  apiError = '';

  private readonly userService = inject(UserService);

  ngOnInit(): void {
    this.loadApiUsers();
  }

  loadApiUsers(): void {
    this.isLoading = true;
    this.apiError = '';

    this.userService.getUsers().subscribe({
      next: (users) => {
        this.apiUsers = users;
        this.isLoading = false;
      },

      error: (error) => {
        console.error('Failed to fetch users:', error);

        this.apiError = 'Unable to load users from the API. Please try again.';
        this.isLoading = false;
      }
    });
  }
}