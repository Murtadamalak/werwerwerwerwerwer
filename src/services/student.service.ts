
import { Injectable, signal, computed, effect } from '@angular/core';
import { Student } from '../models/student.model';

const STORAGE_KEY = 'student_installments_data_v1';

const initialStudents: Student[] = [
  {
    id: 1,
    name: 'أحمد علي',
    class: 'الصف الخامس',
    guardianPhone: '07701234567',
    totalFee: 700000,
    notes: 'طالب متفوق',
    photoUrl: 'https://picsum.photos/seed/ahmed/200/200',
    installments: [
      { amount: 100000, paymentDate: '2025-09-05' },
      { amount: 100000, paymentDate: '2025-10-02' },
      { amount: 50000, paymentDate: '2025-11-10' },
      { amount: 50000, paymentDate: '2025-11-10' },
      { amount: 0, paymentDate: null },
      { amount: 0, paymentDate: null },
      { amount: 0, paymentDate: null },
      { amount: 0, paymentDate: null },
    ],
  },
  {
    id: 2,
    name: 'فاطمة الزهراء',
    class: 'الصف السادس',
    guardianPhone: '07809876543',
    totalFee: 850000,
    notes: '',
    photoUrl: 'https://picsum.photos/seed/fatima/200/200',
    installments: [
      { amount: 150000, paymentDate: '2025-09-08' },
      { amount: 150000, paymentDate: '2025-10-06' },
      { amount: 0, paymentDate: null },
      { amount: 0, paymentDate: null },
      { amount: 0, paymentDate: null },
      { amount: 0, paymentDate: null },
      { amount: 0, paymentDate: null },
    ],
  },
];

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private studentsState = signal<Student[]>(this.loadFromStorage());
  students = this.studentsState.asReadonly();

  dashboardStats = computed(() => {
    const students = this.students();
    const totalIncome = students.reduce((total, student) => total + this.calculateTotalPaid(student), 0);
    const totalExpected = students.reduce((total, student) => total + student.totalFee, 0);
    const totalRemaining = totalExpected - totalIncome;
    const studentCount = students.length;

    const monthlyIncome = new Map<string, number>();
    students.forEach(student => {
        student.installments.forEach(inst => {
            if (inst.paymentDate && inst.amount > 0) {
                const monthKey = inst.paymentDate.substring(0, 7); // "YYYY-MM"
                const currentMonthTotal = monthlyIncome.get(monthKey) || 0;
                monthlyIncome.set(monthKey, currentMonthTotal + inst.amount);
            }
        });
    });
    
    const monthlyIncomeArray = Array.from(monthlyIncome.entries())
        .map(([key, amount]) => ({ month: key, amount }))
        .sort((a, b) => b.month.localeCompare(a.month));

    return {
        totalIncome,
        totalExpected,
        totalRemaining,
        studentCount,
        monthlyIncome: monthlyIncomeArray
    };
  });

  constructor() {
    effect(() => {
      const currentStudents = this.studentsState();
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(currentStudents));
      } catch (e) {
        console.error('Error saving to localStorage:', e);
      }
    });
  }

  private loadFromStorage(): Student[] {
    try {
      const savedData = localStorage.getItem(STORAGE_KEY);
      if (savedData) {
        return JSON.parse(savedData);
      }
    } catch (e) {
      console.error('Error loading from localStorage:', e);
    }
    return initialStudents;
  }

  getStudentById(id: number) {
    return computed(() => this.students().find((s) => s.id === id));
  }

  addStudent(studentData: Omit<Student, 'id' | 'installments'>) {
    const installments = Array.from({ length: 7 }, () => ({
      amount: 0,
      paymentDate: null as string | null
    }));

    const newStudent: Student = {
      ...studentData,
      id: Date.now(),
      installments: installments,
    };
    this.studentsState.update((students) => [...students, newStudent]);
  }

  updateStudent(updatedStudent: Student) {
    this.studentsState.update((students) =>
      students.map((s) => (s.id === updatedStudent.id ? updatedStudent : s))
    );
  }

  deleteStudent(id: number) {
    this.studentsState.update((students) => students.filter((s) => s.id !== id));
  }

  calculateTotalPaid(student: Student): number {
    return student.installments.reduce((sum, i) => sum + i.amount, 0);
  }
}
