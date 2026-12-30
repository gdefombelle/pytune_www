import icon from '$lib/favicon.ico?inline';
import type { RequestHandler } from './$types';

// adapter-node serves static .ico files without a Content-Type.
const bytes = Uint8Array.from(atob(icon.split(',')[1]), c => c.charCodeAt(0));
export const GET: RequestHandler = () => new Response(bytes, {
  headers: { 'content-type': 'image/x-icon' }
});
