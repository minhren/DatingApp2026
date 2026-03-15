import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { lastValueFrom } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private http = inject(HttpClient);
  protected readonly title = signal('client');
  protected members = signal<any>([]);

  async ngOnInit(): Promise<void> {
    //订阅方式
    // this.http.get('https://localhost:5001/api/members').subscribe({
    //   next: (response) => {
    //     console.log(response);
    //     this.members.set(response);
    //   },
    //   error: (error) => {
    //     console.error('Error fetching members:', error);
    //   },
    //   complete: () => {
    //     console.log('Finished fetching members');
    //   },
    // });
    this.members.set(await this.getMembers());
  }
  //Promise方式
  async getMembers() {
    try {
      return lastValueFrom(this.http.get('https://localhost:5001/api/members'));
    } catch (error) {
      console.error('Unexpected error:', error);
      throw error;
    }
  }
}
