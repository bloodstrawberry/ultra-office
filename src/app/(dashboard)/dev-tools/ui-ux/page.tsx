import type { Metadata } from 'next';
import { CONFIG } from 'src/global-config';
import { DevToolsUiUxView } from 'src/sections/dev-tools/view';

export const metadata: Metadata = { title: `UI/UX | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <DevToolsUiUxView />;
}
