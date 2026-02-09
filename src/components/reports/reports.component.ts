
import { Component, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student.service';
import { RouterLink } from '@angular/router';

interface MonthlyPayment {
  studentName: string;
  studentId: number;
  amount: number;
  paymentDate: string;
}

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportsComponent {
  private studentService = inject(StudentService);
  private students = this.studentService.students;

  selectedMonth = signal<string>(this.getCurrentMonthString());

  paymentsForSelectedMonth = computed(() => {
    const month = this.selectedMonth();
    if (!month) return [];

    const payments: MonthlyPayment[] = [];
    this.students().forEach(student => {
      student.installments.forEach(inst => {
        if (inst.paymentDate && inst.paymentDate.startsWith(month)) {
          payments.push({
            studentName: student.name,
            studentId: student.id,
            amount: inst.amount,
            paymentDate: inst.paymentDate
          });
        }
      });
    });
    return payments.sort((a, b) => new Date(b.paymentDate).getTime() - new Date(a.paymentDate).getTime());
  });

  monthlySummary = computed(() => {
    const payments = this.paymentsForSelectedMonth();
    const total = payments.reduce((sum, p) => sum + p.amount, 0);
    const count = payments.length;
    return { total, count };
  });

  onMonthChange(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.selectedMonth.set(value);
  }

  private getCurrentMonthString(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    return `${year}-${month}`;
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('ar-IQ', { style: 'currency', currency: 'IQD', minimumFractionDigits: 0 }).format(amount);
  }

   formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('ar-IQ', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}
