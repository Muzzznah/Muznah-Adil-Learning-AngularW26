import { Component, signal } from '@angular/core';
import {RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {Car} from './Shared/Module/car';
import {JsonPipe, NgForOf} from '@angular/common';
import {CarList} from './car-list/car-list';
import {MatToolbar} from '@angular/material/toolbar';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgForOf, JsonPipe, CarList, RouterLink, RouterLinkActive, MatToolbar, MatButton],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title= 'Car Management System';
  /* OLD from lecture 2
    user1 : User = {id: 1, firstName: "Matt", lastName: "Haug", department: "Programming", isAdmin: false};
    user2 : User = {id: 2, firstName: "Darren", lastName: "Takakki", department: "Web Dev", isAdmin: true};
    //Can declare values either way
    userList: User[] = //any[] would have worked as well
      [this.user1,this.user2,
      {id: 3, firstName: "John", lastName: "Doe", department: "Programming", isAdmin: false},
        {id: 4, firstName: "Jane", lastName: "Doe", department: "Programming", isAdmin:true}
      ]
  //Function that gets called from our onclick. Takes in an
    //arguement ofa variable called user, which is type User and returns void
    toggleAdminStatus(user: User): void {
      user.isAdmin = !user.isAdmin;
    }

  */



}
