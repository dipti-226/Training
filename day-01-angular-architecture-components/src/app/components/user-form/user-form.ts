import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface User {
  name: string;
  email: string;
  role: string;
}

@Component({
  selector: 'app-user-form',
  imports: [FormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css'
})
export class UserFormComponent {
  name = '';
  email = '';
  role = '';

  @Output() userCreated = new EventEmitter<User>();

  submitForm(): void {
    const user: User = {
      name: this.name,
      email: this.email,
      role: this.role
    };

    this.userCreated.emit(user);

    this.name = '';
    this.email = '';
    this.role = '';
  }
}