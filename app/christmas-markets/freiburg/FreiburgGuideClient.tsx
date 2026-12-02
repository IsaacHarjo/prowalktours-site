"use client";

import dynamic from 'next/dynamic';
import { freiburgVisitorMap } from '../../../lib/christmas/freiburg-map';

const VisitorRouteMap = dynamic(() => import('../../../components/guides/VisitorRouteMap'), {
  ssr: false,
  loading: () => <div role="status" className="flex h-[480px] items-center justify-center rounded-2xl bg-[#edf1ed]">Loading my Freiburg walking map…</div>,
});

export default function FreiburgMap() {
  return <VisitorRouteMap data={freiburgVisitorMap} />;
}
