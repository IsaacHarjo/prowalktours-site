"use client";

import { useState } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { copenhagenGuide as guide, copenhagenVisitorMap } from '../../../lib/christmas/copenhagen';

const VisitorRouteMap = dynamic(() => import('../../../components/guides/VisitorRouteMap'), {
  ssr: false,
  loading: () => <div role="status" className="flex h-[480px] items-center justify-center rounded-2xl bg-[#edf1ed]">Loading my Copenhagen walking map…</div>,
});

export function CopenhagenMap() {
  return <VisitorRouteMap data={copenhagenVisitorMap} />;
}

export function CopenhagenVideo({ timeOfDay }: { timeOfDay: 'daytime' | 'evening' }) {
  const [open, setOpen] = useState(false);
  const video = guide[timeOfDay];
  return <div className="overflow-hidden rounded-2xl border border-[#dce1d6] bg-[#25382f]">
    {open ? <iframe src={`https://www.youtube.com/embed/${video.youtubeId}?rel=0`} title={video.label}
      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="aspect-video w-full border-0" />
      : <button type="button" onClick={() => setOpen(true)} aria-label={`Open my Copenhagen ${timeOfDay} walk player`}
        className="group relative block aspect-video w-full focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-[#dcbf7c]">
        <Image src={video.thumbnail.src} alt={video.thumbnail.alt} fill sizes="(min-width: 1024px) 650px, 100vw" className="object-cover" />
        <span className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/25">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white bg-[#25382f]/90 text-white">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor"><path d="m8 5 11 7-11 7V5Z" /></svg>
          </span>
        </span>
        <span className="absolute bottom-4 right-4 rounded-lg bg-black/85 px-4 py-2 text-sm font-semibold text-white">Open {timeOfDay} walk</span>
      </button>}
  </div>;
}
