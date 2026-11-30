import { NextResponse } from 'next/server';
import { getSiteUrl } from '@/lib/site';

const CRON_SECRET = process.env.CRON_SECRET;
const INDEXNOW_KEY = 'dd8b3d7c0b16f48912a960da4da3f0af';
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';

function isAuthorized(request: Request) {
  const authHeader = request.headers.get('authorization');
  const secretParam = new URL(request.url).searchParams.get('secret');
  return (
    !CRON_SECRET ||
    authHeader === `Bearer ${CRON_SECRET}` ||
    secretParam === CRON_SECRET
  );
}

async function sitemapUrls(site: string): Promise<string[]> {
  const res = await fetch(`${site}/sitemap.xml`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const site = getSiteUrl().replace(/\/$/, '');
  const host = new URL(site).host;
  const keyLocation = `${site}/${INDEXNOW_KEY}.txt`;

  try {
    const keyCheck = await fetch(keyLocation, { cache: 'no-store' });
    const keyBody = (await keyCheck.text()).trim();
    if (!keyCheck.ok || keyBody !== INDEXNOW_KEY) {
      return NextResponse.json(
        { error: `IndexNow key file is not live at ${keyLocation}` },
        { status: 503 },
      );
    }

    const urlList = await sitemapUrls(site);
    const res = await fetch(INDEXNOW_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host,
        key: INDEXNOW_KEY,
        keyLocation,
        urlList,
      }),
    });

    const payload = {
      ok: res.status < 300,
      status: res.status,
      statusText: res.statusText,
      urlCount: urlList.length,
    };

    if (!payload.ok) {
      return NextResponse.json(payload, { status: 502 });
    }
    return NextResponse.json(payload);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'IndexNow ping failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
