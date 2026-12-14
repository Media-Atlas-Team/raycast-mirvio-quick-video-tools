import { Action, ActionPanel, Icon, List } from '@raycast/api';
import { MIRVIO_VIDEO_TOOLS } from './lib/mirvio';

export default function VideoToolsCommand() {
  return (
    <List searchBarPlaceholder="Filter Mirvio video tools (audit, masher, script diff, padder, MCP)...">
      {MIRVIO_VIDEO_TOOLS.map((tool) => (
        <List.Item
          key={tool.id}
          icon={tool.category === 'Hosted MCP' ? Icon.Terminal : Icon.Video}
          title={tool.title}
          subtitle={tool.subtitle}
          keywords={tool.keywords}
          accessories={[{ tag: tool.category }]}
          actions={
            <ActionPanel>
              <Action.OpenInBrowser title={`Open ${tool.title}`} url={tool.url} />
              <Action.CopyToClipboard title="Copy Tool URL" content={tool.url} />
            </ActionPanel>
          }
        />
      ))}
    </List>
  );
}
