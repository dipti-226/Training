import { Component, Input } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { HighlightDirective } from '../../directives/highlight';
import { CapitalizePipe } from '../../pipes/capitalize-pipe';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

@Component({
  selector: 'app-user-list',
  imports: [ NgIf,NgFor,HighlightDirective,CapitalizePipe],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserListComponent {
  @Input() users: User[] = [];
}