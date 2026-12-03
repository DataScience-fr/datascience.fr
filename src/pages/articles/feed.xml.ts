import type { APIRoute } from 'astro';
import { sectionFeed, feedHeaders } from '../../lib/feeds';

export const GET: APIRoute = async () => new Response(await sectionFeed('articles'), { headers: feedHeaders });
