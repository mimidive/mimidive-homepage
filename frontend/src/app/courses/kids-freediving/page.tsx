import type { Metadata } from 'next';
import { CoursePageView } from '@/components/CoursePageView';
import { courseMetadata } from '@/lib/seo';

export const metadata: Metadata = courseMetadata('kids-freediving', '/courses/kids-freediving');

export default function KidsFreedivingPage() {
  return <CoursePageView slug="kids-freediving" />;
}
