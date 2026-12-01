import type { Metadata } from 'next';
import { CoursePageView } from '@/components/CoursePageView';
import { courseMetadata } from '@/lib/seo';

export const metadata: Metadata = courseMetadata('adaptive-freediving', '/courses/adaptive-freediving');

export default function AdaptiveFreedivingPage() {
  return <CoursePageView slug="adaptive-freediving" />;
}
