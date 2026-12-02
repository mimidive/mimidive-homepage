'use client';

import { useState } from 'react';
import { ProgramsSubnav } from '@/components/programs/ProgramsSubnav';
import { programNavIdForCourse } from '@/lib/content';

export function CourseProgramsChrome({ slug }: { slug: string }) {
  const activeId = programNavIdForCourse(slug);
  const [navHeight, setNavHeight] = useState(64);

  return (
    <>
      <div aria-hidden style={{ height: navHeight }} />
      <ProgramsSubnav
        activeId={activeId}
        onMetrics={({ navHeight: nextHeight }) => {
          if (nextHeight > 0) setNavHeight(nextHeight);
        }}
      />
    </>
  );
}
