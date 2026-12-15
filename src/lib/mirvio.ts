export const MIRVIO_ORIGIN = 'https://mirvio.ai';

export interface MirvioToolEntry {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  category: 'Free Web Tool' | 'Hosted MCP';
  keywords: string[];
}

export interface SafeZoneSpec {
  id: string;
  platform: string;
  placement: string;
  aspectRatio: string;
  canvasWidth: number;
  canvasHeight: number;
  marginTopPx: number;
  marginBottomPx: number;
  marginLeftPx: number;
  marginRightPx: number;
  audioTargetLufs: string;
  maxFileNote: string;
  uiHazardNotes: string;
}

export interface SafeAreaRect {
  x: number;
  y: number;
  width: number;
  height: number;
  usableAreaPercent: number;
}

export const MIRVIO_VIDEO_TOOLS: MirvioToolEntry[] = [
  {
    id: 'video-ad-audit',
    title: 'Free Video Ad Audit',
    subtitle: 'Audio LUFS, 0-5s hook frames, bitrate, codec & placement spec check',
    url: `${MIRVIO_ORIGIN}/tools/video-ad-audit`,
    category: 'Free Web Tool',
    keywords: ['audit', 'lufs', 'hook', 'specs', 'audio'],
  },
  {
    id: 'video-masher',
    title: 'Video Masher',
    subtitle: 'Combine hooks, bodies, and CTAs into testable ad creative variations',
    url: `${MIRVIO_ORIGIN}/tools/video-masher`,
    category: 'Free Web Tool',
    keywords: ['mash', 'variations', 'hooks', 'vsl', 'creative'],
  },
  {
    id: 'script-diff',
    title: 'VSL & Ad Script Diff',
    subtitle: 'Compare script revisions, hook rewrites, and CTA changes line by line',
    url: `${MIRVIO_ORIGIN}/tools/script-diff`,
    category: 'Free Web Tool',
    keywords: ['script', 'diff', 'copy', 'vsl', 'hooks'],
  },
  {
    id: 'meta-ad-preview-and-safe-zone',
    title: 'Meta Ad Preview & Safe Zone',
    subtitle: 'Preview Meta Feed, Stories & Reels UI chrome and safe-zone overlays locally',
    url: `${MIRVIO_ORIGIN}/tools/meta-ad-preview-and-safe-zone`,
    category: 'Free Web Tool',
    keywords: ['meta', 'facebook', 'instagram', 'reels', 'preview', 'safe-zone'],
  },
  {
    id: 'social-to-native-ad-adapter',
    title: 'Social-to-Native Ad Adapter',
    subtitle: 'Adapt social creatives into NewsBreak, MSN, Yahoo, Taboola, Outbrain & MGID native specs',
    url: `${MIRVIO_ORIGIN}/tools/social-to-native-ad-adapter`,
    category: 'Free Web Tool',
    keywords: ['native', 'adapter', 'social', 'newsbreak', 'msn', 'yahoo', 'taboola'],
  },
  {
    id: 'ad-aspect-ratio-padder',
    title: 'Ad Aspect Ratio Padder',
    subtitle: 'Reframe 16:9 / 4:5 / 1:1 / 9:16 creatives with clean blur or crop padding',
    url: `${MIRVIO_ORIGIN}/tools/ad-aspect-ratio-padder`,
    category: 'Free Web Tool',
    keywords: ['aspect', 'ratio', 'reframe', 'pad', '9:16', '4:5'],
  },
  {
    id: 'hosted-mcp',
    title: 'Mirvio Hosted MCP Server (v1.2.0)',
    subtitle: '8 live MCP tools & 9 cloud video/audio operations at mirvio.ai/api/mcp',
    url: `${MIRVIO_ORIGIN}/mcp`,
    category: 'Hosted MCP',
    keywords: ['mcp', 'api', 'claude', 'cursor', 'automation'],
  },
];

// Offline 2026/2027 Paid Social & Native Video Ad Safe-Zone Lookup Table
export const SAFE_ZONE_SPECS_2026_2027: SafeZoneSpec[] = [
  {
    id: 'tiktok-9x16',
    platform: 'TikTok',
    placement: 'In-Feed Ads (9:16)',
    aspectRatio: '9:16',
    canvasWidth: 1080,
    canvasHeight: 1920,
    marginTopPx: 150,
    marginBottomPx: 420,
    marginLeftPx: 44,
    marginRightPx: 140,
    audioTargetLufs: '-14 LUFS (±1 dB), -1 dBTP',
    maxFileNote: 'MP4/MOV H.264, up to 500 MB',
    uiHazardNotes: 'Right rail icons (140 px) + lower caption, CTA button, and Shop anchor bar (420 px).',
  },
  {
    id: 'instagram-reels-9x16',
    platform: 'Instagram Reels',
    placement: 'Reels Ads (9:16)',
    aspectRatio: '9:16',
    canvasWidth: 1080,
    canvasHeight: 1920,
    marginTopPx: 220,
    marginBottomPx: 440,
    marginLeftPx: 44,
    marginRightPx: 120,
    audioTargetLufs: '-14 LUFS, -1 dBTP',
    maxFileNote: 'MP4/MOV H.264, 30 fps+, up to 4 GB',
    uiHazardNotes: 'Top Reels header (220 px), right engagement stack (120 px), bottom handle + Sponsored CTA (440 px).',
  },
  {
    id: 'youtube-shorts-9x16',
    platform: 'YouTube Shorts',
    placement: 'Shorts Ads (9:16)',
    aspectRatio: '9:16',
    canvasWidth: 1080,
    canvasHeight: 1920,
    marginTopPx: 140,
    marginBottomPx: 380,
    marginLeftPx: 48,
    marginRightPx: 144,
    audioTargetLufs: '-14 LUFS integrated',
    maxFileNote: 'MP4 H.264/AAC, 1080x1920',
    uiHazardNotes: 'Right action buttons (144 px) + bottom channel pill, ad badge, and install/shop CTA (380 px).',
  },
  {
    id: 'meta-feed-4x5',
    platform: 'Meta Feed',
    placement: 'FB & IG Feed Video (4:5)',
    aspectRatio: '4:5',
    canvasWidth: 1080,
    canvasHeight: 1350,
    marginTopPx: 60,
    marginBottomPx: 90,
    marginLeftPx: 48,
    marginRightPx: 48,
    audioTargetLufs: '-14 LUFS, -1 dBTP',
    maxFileNote: 'MP4/MOV H.264, up to 4 GB',
    uiHazardNotes: 'Keep captions inside bottom 90 px to avoid audio mute toggle and progress scrubber overlap.',
  },
  {
    id: 'meta-stories-9x16',
    platform: 'Meta Stories',
    placement: 'FB & IG Stories (9:16)',
    aspectRatio: '9:16',
    canvasWidth: 1080,
    canvasHeight: 1920,
    marginTopPx: 250,
    marginBottomPx: 360,
    marginLeftPx: 48,
    marginRightPx: 48,
    audioTargetLufs: '-14 LUFS, -1 dBTP',
    maxFileNote: 'MP4/MOV H.264, 1080x1920',
    uiHazardNotes: 'Top progress bars + advertiser header (250 px) and bottom swipe-up / CTA pill (360 px).',
  },
  {
    id: 'newsbreak-16x9',
    platform: 'NewsBreak',
    placement: 'Native Feed Video (16:9)',
    aspectRatio: '16:9',
    canvasWidth: 1920,
    canvasHeight: 1080,
    marginTopPx: 64,
    marginBottomPx: 120,
    marginLeftPx: 72,
    marginRightPx: 72,
    audioTargetLufs: '-16 to -14 LUFS',
    maxFileNote: 'MP4 H.264/AAC, <= 500 MB',
    uiHazardNotes: 'Leave 120 px bottom clearance for video scrubber, mute toggle, and sponsored badge.',
  },
  {
    id: 'youtube-instream-16x9',
    platform: 'YouTube In-Stream',
    placement: 'Skippable / VSL Pre-Roll (16:9)',
    aspectRatio: '16:9',
    canvasWidth: 1920,
    canvasHeight: 1080,
    marginTopPx: 72,
    marginBottomPx: 168,
    marginLeftPx: 80,
    marginRightPx: 260,
    audioTargetLufs: '-14 LUFS integrated',
    maxFileNote: 'MP4 H.264/AAC, 1920x1080',
    uiHazardNotes: 'Bottom-right Skip Ad button (260 px width x 168 px height) and lower-left CTA companion card.',
  },
];

export function computeSafeAreaRect(spec: SafeZoneSpec): SafeAreaRect {
  const width = spec.canvasWidth - spec.marginLeftPx - spec.marginRightPx;
  const height = spec.canvasHeight - spec.marginTopPx - spec.marginBottomPx;
  if (width <= 0 || height <= 0) {
    throw new Error(`Invalid safe-zone margins for ${spec.id}: resulting safe area is non-positive.`);
  }
  const usableAreaPercent = Number(
    (((width * height) / (spec.canvasWidth * spec.canvasHeight)) * 100).toFixed(1),
  );
  return {
    x: spec.marginLeftPx,
    y: spec.marginTopPx,
    width,
    height,
    usableAreaPercent,
  };
}

export function formatSafeZoneSummary(spec: SafeZoneSpec): string {
  const rect = computeSafeAreaRect(spec);
  return [
    `${spec.platform} — ${spec.placement} (${spec.aspectRatio})`,
    `Canvas: ${spec.canvasWidth}x${spec.canvasHeight}px`,
    `Safe Area: ${rect.width}x${rect.height}px at (${rect.x}, ${rect.y}) [${rect.usableAreaPercent}% usable]`,
    `Margins (T/R/B/L): ${spec.marginTopPx} / ${spec.marginRightPx} / ${spec.marginBottomPx} / ${spec.marginLeftPx} px`,
    `Audio Target: ${spec.audioTargetLufs}`,
    `Specs: ${spec.maxFileNote}`,
    `Hazard Notes: ${spec.uiHazardNotes}`,
  ].join('\n');
}

export function filterSafeZones(query: string): SafeZoneSpec[] {
  const needle = (query ?? '').trim().toLowerCase();
  if (!needle) return SAFE_ZONE_SPECS_2026_2027;
  return SAFE_ZONE_SPECS_2026_2027.filter((s) =>
    `${s.platform} ${s.placement} ${s.aspectRatio} ${s.uiHazardNotes}`.toLowerCase().includes(needle),
  );
}
