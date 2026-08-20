import { Course, LiveClass, Student } from '@/types/teacher'
/**
 * Utility functions for Teacher Portal
 */

export const filterCoursesByStatus = (courses: Course[], status: Course['status']) => {
  return courses.filter(course => course.status === status);
};

export const calculateAverageProgress = (students: Student[]) => {
  if (students.length === 0) return 0;
  const totalProgress = students.reduce((acc, student) => acc + student.progress, 0);
  return Math.round(totalProgress / students.length);
};

export const sortLiveClassesByDate = (classes: LiveClass[]) => {
  return [...classes].sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());
};

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-ET', { style: 'currency', currency: 'ETB' }).format(amount);
};
