import { Component } from '@angular/core';
import { AuthService } from '../../../core/services/auth/auth.service';
import { UserService } from '../../../core/services/user/user.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.scss',
})
export class UserList {
  users: any = [];
  constructor(private userService: UserService,
    private authService: AuthService,
    private router: Router
  ) { }
  ngOnInit(): void {
    this.getUser()
  }

  getUser() {
    this.userService.getUser().subscribe({
      next: (res: any) => {
        console.log(res)
        this.users = res.userDetails
      },
      error: (err) => {
        console.log(err)
      }
    })
  }
  editUser(user: any) {

  }
  deleteUser(user: any) {

  }
  updateUser(data: any) {

  }
  logout() {
    this.authService.logout()
    this.router.navigate(['/login'])
  }
}
