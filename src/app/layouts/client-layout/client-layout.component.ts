import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BalanceStore, UserStore } from '../../core/state';
import { ClientHeaderComponent } from './header/client-header.component';
import { ClientSidebarComponent } from './sidebar/client-sidebar.component';

@Component({
  selector: 'app-client-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, ClientHeaderComponent, ClientSidebarComponent],
  templateUrl: './client-layout.component.html',
  styleUrls: [ './client-layout.component.css'],
})
export class ClientLayoutComponent implements OnInit {
  private readonly userStore = inject(UserStore);
  private readonly balanceStore = inject(BalanceStore);

  ngOnInit(): void {
    const phone = this.userStore.user()?.phone;
    if (phone) {
      this.balanceStore.refresh(phone);
    }
  }
}
