
import { Component, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student.service';
import { NotificationService } from '../../services/notification.service';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-pay-installment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pay-installment.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PayInstallmentComponent {
  studentService = inject(StudentService);
  notificationService = inject(NotificationService);

  searchTerm = signal('');
  selectedStudent = signal<Student | null>(null);

  filteredStudents = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const students = this.studentService.students();
    if (!term) return students;
    return students.filter(s =>
      s.name.toLowerCase().includes(term)
    );
  });

  selectStudent(student: Student) {
    // Create a deep copy for editing
    this.selectedStudent.set(JSON.parse(JSON.stringify(student)));
    this.searchTerm.set('');
  }

  updateInstallment(monthIndex: number, event: Event) {
    const newAmount = Number((event.target as HTMLInputElement).value);
    this.selectedStudent.update(student => {
      if (student) {
        const newStudent = { ...student };
        const newInstallments = [...newStudent.installments];
        const oldAmount = newInstallments[monthIndex].amount;

        newInstallments[monthIndex] = {
            ...newInstallments[monthIndex],
            amount: newAmount,
            // Set date if payment is new and positive, clear if zeroed
            paymentDate: newAmount > 0 && oldAmount === 0 
                ? new Date().toISOString().split('T')[0] 
                : (newAmount === 0 ? null : newInstallments[monthIndex].paymentDate)
        };
        newStudent.installments = newInstallments;
        return newStudent;
      }
      return null;
    });
  }
  
  addInstallment() {
    this.selectedStudent.update(student => {
        if (student) {
            return {
                ...student,
                installments: [...student.installments, { amount: 0, paymentDate: null }]
            };
        }
        return null;
    });
  }

  savePayments() {
    const student = this.selectedStudent();
    if (student) {
      this.studentService.updateStudent(student);
      this.notificationService.show(`تم تحديث أقساط الطالب ${student.name}`);
      this.selectedStudent.set(null);
    }
  }
  
  cancel() {
      this.selectedStudent.set(null);
  }

  totalPaid = computed(() => {
    const student = this.selectedStudent();
    return student ? this.studentService.calculateTotalPaid(student) : 0;
  });

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('ar-IQ', { style: 'currency', currency: 'IQD', minimumFractionDigits: 0 }).format(amount);
  }
}
