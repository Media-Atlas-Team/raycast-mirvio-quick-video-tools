import { open, showHUD } from '@raycast/api';
import { MIRVIO_ORIGIN } from './lib/mirvio';

export default async function OpenFreeVideoAdAuditCommand() {
  const url = `${MIRVIO_ORIGIN}/tools/video-ad-audit`;
  await open(url);
  await showHUD('Opened Mirvio Free Video Ad Audit');
}
