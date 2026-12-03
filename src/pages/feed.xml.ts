import type { APIRoute } from 'astro';
import { siteFeed, feedHeaders } from '../lib/feeds';

export const GET: APIRoute = async () => new Response(await siteFeed(), { headers: feedHeaders });
