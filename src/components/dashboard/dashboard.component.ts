
import { Component, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student.service';
import { RouterLink } from '@angular/router';

interface MonthlyPayment {
  studentName: string;
  studentClass: string;
  studentId: number;
  amount: number;
  paymentDate: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {
  private studentService = inject(StudentService);
  stats = this.studentService.dashboardStats;

  // Tabs state
  activeTab = signal<'overview' | 'reports'>('overview');

  // Reports State
  selectedMonth = signal<string>(this.getCurrentMonthString());

  paymentsForSelectedMonth = computed(() => {
    const month = this.selectedMonth();
    if (!month) return [];

    const payments: MonthlyPayment[] = [];
    this.studentService.students().forEach(student => {
      student.installments.forEach(inst => {
        if (inst.paymentDate && inst.paymentDate.startsWith(month)) {
          payments.push({
            studentName: student.name,
            studentClass: student.class,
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

  // Month Navigation Logic
  changeMonth(offset: number) {
    const [year, month] = this.selectedMonth().split('-').map(Number);
    // Create date object (Months are 0-indexed in JS, so month - 1)
    // We set day to 1 to avoid issues with different month lengths
    const date = new Date(year, month - 1 + offset, 1);
    
    const newYear = date.getFullYear();
    const newMonth = (date.getMonth() + 1).toString().padStart(2, '0');
    this.selectedMonth.set(`${newYear}-${newMonth}`);
  }
  
  formattedSelectedMonth = computed(() => {
      const [year, month] = this.selectedMonth().split('-');
      const date = new Date(Number(year), Number(month) - 1);
      // Using 'en-US' to match the style in the image "January 2021", 
      // but keeping it 'ar-IQ' is better for an Arabic app. 
      // Let's use English for the "creative" look requested, or Arabic if preferred. 
      // Given the rest of the app is Arabic, I will use Arabic but with the English numeral style if needed.
      return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }); 
  });

  setTab(tab: 'overview' | 'reports') {
      this.activeTab.set(tab);
  }

  printReport() {
      window.print();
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

  formatMonth(monthKey: string): string {
    const [year, month] = monthKey.split('-');
    const date = new Date(Number(year), Number(month) - 1);
    return date.toLocaleString('ar-IQ', { month: 'long', year: 'numeric' });
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('ar-IQ', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}
