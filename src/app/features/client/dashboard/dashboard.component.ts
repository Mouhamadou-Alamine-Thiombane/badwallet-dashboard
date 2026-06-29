import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BalanceStore, TransactionsStore, UserStore } from '../../../core/state';
import { XofPipe, DateFormatPipe, TransactionTypePipe } from '../../../shared/pipes';
import { LoaderComponent } from '../../../shared/components';
import { IncomeExpenseChartComponent } from './charts/income-expense-chart.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    XofPipe,
    DateFormatPipe,
    TransactionTypePipe,
    LoaderComponent,
    IncomeExpenseChartComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: [ './dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  readonly balanceStore = inject(BalanceStore);
  readonly transactionsStore = inject(TransactionsStore);
  private readonly userStore = inject(UserStore);

  readonly phone = computed(() => this.userStore.user()?.phone ?? '');
  readonly recentTransactions = computed(() => this.transactionsStore.transactions().slice(0, 5));

  ngOnInit(): void {
    if (this.phone()) {
      this.balanceStore.refresh(this.phone());
      this.transactionsStore.loadTransactions(this.phone());
    }
  }
}
