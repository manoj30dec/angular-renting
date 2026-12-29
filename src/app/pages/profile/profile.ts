import { Component, inject, OnInit, signal } from '@angular/core';
// import { HttpService } from '../../services/http.service';
import { AuthServices } from '../../services/auth.service';
interface LoggedInUser {
  user: {
    id: number;
    name: string;
    email: string;
  };
}
@Component({
  selector: 'profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile implements OnInit {
  private authService = inject(AuthServices);
  // private profileEndPoint = 'https://api.escuelajs.co/api/v1/auth/profile'
  public userProfile: LoggedInUser = {
    user: {
      id: 0,
      name: '',
      email: '',
    },
  };
  ngOnInit() {
    // this.http.get<UserProfile>(this.profileEndPoint).subscribe({
    //   next: (res) => this.userProfile.set(res),
    //   error: (err) => console.error(err),
    // });
    this.userProfile = this.authService.userInfo;
  }
}
