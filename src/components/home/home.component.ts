
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
    features = [
    {
      title: 'لوحة التحكم والتقارير',
      description: 'نظرة شاملة على الإيرادات والمبالغ المتبقية والتقارير الشهرية.',
      link: '/dashboard',
      icon: 'chart-pie'
    },
    {
      title: 'عرض جميع الطلاب',
      description: 'تصفح قائمة كاملة ببيانات الطلاب والأقساط المسددة.',
      link: '/students',
      icon: 'users'
    },
    {
      title: 'إضافة طالب جديد',
      description: 'إدخال بيانات طالب جديد في النظام بسهولة وسرعة.',
      link: '/student/add',
      icon: 'user-plus'
    },
    {
      title: 'تسديد الأقساط',
      description: 'بحث عن طالب وتسجيل دفعة قسط جديدة.',
      link: '/pay',
      icon: 'currency-dollar'
    }
  ];

  getIcon(icon: string): string {
    const icons: {[key: string]: string} = {
        'users': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-12 h-12 mx-auto mb-4 text-sky-500"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-2.253-9.527 9.527 0 0 0-4.121-2.253M15 19.128v-3.863m0 3.863A9.337 9.337 0 0 1 12 21a9.337 9.337 0 0 1-3-5.872m3 5.872a9.337 9.337 0 0 0-3-5.872m-3 5.872a9.337 9.337 0 0 0-3-5.872m12-3.863v-3.862m0 3.862a9.337 9.337 0 0 1 3 5.872m-3-5.872a9.337 9.337 0 0 1-3-5.872m-3-5.872v-3.862m3 3.862a9.337 9.337 0 0 0-3-5.872M12 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm12 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>`,
        'user-plus': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-12 h-12 mx-auto mb-4 text-sky-500"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM3 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 9.374 21c-2.331 0-4.512-.645-6.374-1.766Z" /></svg>`,
        'currency-dollar': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-12 h-12 mx-auto mb-4 text-sky-500"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.825-1.106-2.156 0-2.981.554-.413 1.282-.659 2.003-.659c.725 0 1.45.22 2.003.659 1.106.825 1.106 2.156 0 2.981C13.536 11.219 12.768 11 12 11c-.725 0-1.45.22-2.003.659Z" /></svg>`,
        'chart-pie': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-12 h-12 mx-auto mb-4 text-sky-500"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z" /><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z" /></svg>`
    };
    return icons[icon] || '';
  }
}
