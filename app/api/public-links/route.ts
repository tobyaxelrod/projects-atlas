import {env} from 'cloudflare:workers';
import {publicLinks} from '../../../lib/model';
export const dynamic='force-dynamic';
// Still behind the Atlas owner-private platform boundary.
export async function GET(){try{const row=await env.DB!.prepare('SELECT payload FROM atlas_state WHERE id=?').bind('atlas').first() as {payload:string}|null;return Response.json({links:publicLinks(row?JSON.parse(row.payload).projects:[])},{headers:{'Cache-Control':'no-store'}});}catch{return Response.json({error:'Links unavailable'},{status:503,headers:{'Cache-Control':'no-store'}});}}
