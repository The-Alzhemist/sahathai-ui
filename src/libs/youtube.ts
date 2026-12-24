const YOUTUBE_URL =
  /^https?:\/\/(?:(?:www|m)\.)?(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#\s]*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})(?:[?&#/]|$)/

// Returns the video id of any usual YouTube link (watch, youtu.be, shorts,
// live, embed), or null when the link is not a YouTube video.
export function getYoutubeVideoId(url?: string | null): string | null {
  return url?.trim().match(YOUTUBE_URL)?.[1] ?? null
}
