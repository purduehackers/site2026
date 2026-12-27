import type { APIRoute } from 'astro';

// Early newsletters linked to /sponsor. Point readers to the current contact
// and donation options until a dedicated sponsorship page is available.
export const prerender = false;
export const GET: APIRoute = ({ redirect }) => redirect('/#friends', 302);
