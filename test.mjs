import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  MIRVIO_VIDEO_TOOLS,
  SAFE_ZONE_SPECS_2026_2027,
  computeSafeAreaRect,
  filterSafeZones,
  formatSafeZoneSummary,
} from './src/lib/mirvio.ts';

const pkg = JSON.parse(fs.readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

test('Raycast package.json has Media Atlas author, icon, and 3 required commands', () => {
  assert.equal(pkg.author, 'media-atlas');
  assert.equal(pkg.name, 'mirvio-quick-video-tools');
  assert.equal(pkg.commands.length, 3);
  assert.deepEqual(
    pkg.commands.map((c) => c.name),
    ['video-ad-audit', 'video-tools', 'safe-zone-reference'],
  );
  assert.ok(fs.existsSync(new URL('./assets/command-icon.png', import.meta.url)));
});

test('MIRVIO_VIDEO_TOOLS points exclusively to documented mirvio.ai public URLs', () => {
  const urls = MIRVIO_VIDEO_TOOLS.map((t) => t.url);
  assert.ok(urls.includes('https://mirvio.ai/tools/video-ad-audit'));
  assert.ok(urls.includes('https://mirvio.ai/tools/video-masher'));
  assert.ok(urls.includes('https://mirvio.ai/tools/script-diff'));
  assert.ok(urls.includes('https://mirvio.ai/tools/ad-aspect-ratio-padder'));
  assert.ok(urls.includes('https://mirvio.ai/mcp'));
  for (const url of urls) {
    assert.ok(url.startsWith('https://mirvio.ai/'));
  }
});

test('all 2026/2027 safe-zone specs produce valid positive safe-area boxes', () => {
  assert.ok(SAFE_ZONE_SPECS_2026_2027.length >= 7);
  for (const spec of SAFE_ZONE_SPECS_2026_2027) {
    const rect = computeSafeAreaRect(spec);
    assert.ok(rect.width > 0 && rect.width < spec.canvasWidth, `${spec.id} width invalid`);
    assert.ok(rect.height > 0 && rect.height < spec.canvasHeight, `${spec.id} height invalid`);
    assert.ok(rect.usableAreaPercent > 30 && rect.usableAreaPercent < 95);
    const summary = formatSafeZoneSummary(spec);
    assert.ok(summary.includes(spec.platform));
    assert.ok(summary.includes(spec.aspectRatio));
  }
});

test('filterSafeZones matches platform names and aspect ratios case-insensitively', () => {
  assert.equal(filterSafeZones('').length, SAFE_ZONE_SPECS_2026_2027.length);
  assert.ok(filterSafeZones('tiktok').some((s) => s.id === 'tiktok-9x16'));
  assert.ok(filterSafeZones('4:5').some((s) => s.id === 'meta-feed-4x5'));
  assert.ok(filterSafeZones('newsbreak').some((s) => s.id === 'newsbreak-16x9'));
  assert.equal(filterSafeZones('nonexistent-network-xyz').length, 0);
});
