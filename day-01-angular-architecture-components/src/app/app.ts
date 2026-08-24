import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header';
import { UserFormComponent } from './components/user-form/user-form';
import { UserListComponent } from './components/user-list/user-list';
import { TaskComponent } from './task/task';
interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

@Component({
  selector: 'app-root',
  imports: [
    HeaderComponent,
    UserFormComponent,
    UserListComponent,
    TaskComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  users: User[] = [
    {
      id: 1,
      name: 'Dipti',
      email: 'dipti@gmail.com',
      role: 'Developer'
    },
    {
      id: 2,
      name: 'Sonu',
      email: 'sonu@gmail.com',
      role: 'Designer'
    }
  ];

  addUser(user: Omit<User, 'id'>): void {
  const newUser: User = {
    id: this.users.length + 1,
    ...user
  };

  this.users = [...this.users, newUser];
}
}