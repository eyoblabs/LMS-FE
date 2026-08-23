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

export const timeAgo = (date?: string | null): string => {
  if (!date) return '';
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (Number.isNaN(seconds) || seconds < 0) return '';
  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} day${days === 1 ? '' : 's'} ago`;
  return new Date(date).toLocaleDateString();
};
