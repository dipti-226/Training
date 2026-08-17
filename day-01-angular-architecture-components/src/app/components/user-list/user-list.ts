import { Component, Input } from '@angular/core';
import { HighlightDirective } from '../../directives/highlight';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

@Component({
  selector: 'app-user-list',
  imports: [HighlightDirective],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserListComponent {
  @Input() users: User[] = [];
}