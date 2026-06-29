import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnChanges,
  OnDestroy,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { Transaction } from '../../../../core/models';

Chart.register(...registerables);

const INCOME_TYPES = new Set(['DEPOSIT', 'TRANSFER_IN']);
const EXPENSE_TYPES = new Set(['WITHDRAW', 'TRANSFER_OUT', 'BILL_PAYMENT']);

/**
 * Graphique simple Revenus vs Dépenses calculé à partir de l'historique des
 * transactions du client (Chart.js, bar chart).
 */
@Component({
  selector: 'app-income-expense-chart',
  standalone: true,
  imports: [CommonModule],
  template: `<canvas #canvas height="220"></canvas>`,
})
export class IncomeExpenseChartComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() transactions: Transaction[] = [];

  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  private chart: Chart | null = null;

  ngAfterViewInit(): void {
    this.render();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['transactions'] && this.canvasRef) {
      this.render();
    }
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }

  private render(): void {
    const { income, expense } = this.summarize(this.transactions);

    if (this.chart) {
      this.chart.data.datasets[0].data = [income, expense];
      this.chart.update();
      return;
    }

    this.chart = new Chart(this.canvasRef.nativeElement, {
      type: 'bar',
      data: {
        labels: ['Revenus', 'Dépenses'],
        datasets: [
          {
            label: 'Montant (XOF)',
            data: [income, expense],
            backgroundColor: ['#1aa260', '#e0392c'],
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true } },
      },
    });
  }

  private summarize(transactions: Transaction[]): { income: number; expense: number } {
    return transactions.reduce(
      (acc, tx) => {
        if (INCOME_TYPES.has(tx.type)) acc.income += tx.amount;
        if (EXPENSE_TYPES.has(tx.type)) acc.expense += tx.amount;
        return acc;
      },
      { income: 0, expense: 0 }
    );
  }
}
