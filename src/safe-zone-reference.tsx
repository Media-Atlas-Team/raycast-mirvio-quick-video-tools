import { Action, ActionPanel, Icon, List } from '@raycast/api';
import { useState } from 'react';
import {
  computeSafeAreaRect,
  filterSafeZones,
  formatSafeZoneSummary,
  MIRVIO_ORIGIN,
} from './lib/mirvio';

export default function SafeZoneReferenceCommand() {
  const [searchText, setSearchText] = useState('');
  const specs = filterSafeZones(searchText);

  return (
    <List
      isShowingDetail
      searchText={searchText}
      onSearchTextChange={setSearchText}
      searchBarPlaceholder="Filter 2026/2027 safe zones (TikTok, Reels, Shorts, Meta 4:5, NewsBreak)..."
    >
      {specs.map((spec) => {
        const rect = computeSafeAreaRect(spec);
        const markdown = [
          `# ${spec.platform} — ${spec.placement}`,
          '',
          `- **Canvas:** \`${spec.canvasWidth} × ${spec.canvasHeight} px\` (${spec.aspectRatio})`,
          `- **Safe Text/CTA Box:** \`${rect.width} × ${rect.height} px\` starting at \`(${rect.x}, ${rect.y})\` (**${rect.usableAreaPercent}%** usable area)`,
          `- **Keep-Out Margins:** Top \`${spec.marginTopPx}px\` • Right \`${spec.marginRightPx}px\` • Bottom \`${spec.marginBottomPx}px\` • Left \`${spec.marginLeftPx}px\``,
          `- **Audio Loudness Target:** ${spec.audioTargetLufs}`,
          `- **Container Spec:** ${spec.maxFileNote}`,
          '',
          `> ${spec.uiHazardNotes}`,
        ].join('\n');

        return (
          <List.Item
            key={spec.id}
            icon={Icon.Ruler}
            title={spec.platform}
            subtitle={spec.aspectRatio}
            detail={<List.Item.Detail markdown={markdown} />}
            actions={
              <ActionPanel>
                <Action.CopyToClipboard
                  title="Copy Safe-Zone Dimensions"
                  content={formatSafeZoneSummary(spec)}
                />
                <Action.OpenInBrowser
                  title="Open Aspect Ratio Padder"
                  url={`${MIRVIO_ORIGIN}/tools/ad-aspect-ratio-padder`}
                />
                <Action.OpenInBrowser
                  title="Open Free Video Ad Audit"
                  url={`${MIRVIO_ORIGIN}/tools/video-ad-audit`}
                />
              </ActionPanel>
            }
          />
        );
      })}
    </List>
  );
}
