import { isFullLengthWalk, type VerifiedFeedWalk } from "./latestWalk";

// Verified public releases saved separately from the master tour exports.
// Keep them eligible when YouTube's feed or watch-page metadata is unavailable.
export function validatePublicUploads(value: unknown, now = Date.now()): VerifiedFeedWalk[] {
  if (!Array.isArray(value)) throw new Error("Public upload archive must be an array");
  const seen = new Set<string>();
  for (const walk of value) {
    if (!walk || typeof walk !== "object"
      || typeof walk.youtubeUrl !== "string" || !/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/.test(walk.youtubeUrl)
      || typeof walk.siteTitle !== "string" || !walk.siteTitle.trim()
      || /#shorts?\b|\b(?:trailer|teaser)\b/i.test(walk.siteTitle)
      || typeof walk.shortDescription !== "string"
      || typeof walk.durationSeconds !== "number" || !isFullLengthWalk(walk.durationSeconds)
      || typeof walk.publishedAt !== "string" || !Number.isFinite(Date.parse(walk.publishedAt)) || Date.parse(walk.publishedAt) > now
      || walk.thumbnail !== `https://i.ytimg.com/vi/${new URL(walk.youtubeUrl).searchParams.get("v")}/hqdefault.jpg`
      || seen.has(walk.youtubeUrl)) throw new Error("Invalid or duplicate entry in public upload archive");
    seen.add(walk.youtubeUrl);
  }
  return value as VerifiedFeedWalk[];
}
