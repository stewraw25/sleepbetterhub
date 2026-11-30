import { ImageResponse } from 'next/og';
import type { NextRequest } from 'next/server';

export const runtime = 'edge';

const WIDTH = 1200;
const HEIGHT = 630;

function cleanTitle(raw: string | null): string {
  const title = (raw || 'SleepBetterHub').replace(/\s+/g, ' ').trim();
  if (title.length <= 110) return title;
  const cut = title.slice(0, 109);
  const space = cut.lastIndexOf(' ');
  return `${(space > 40 ? cut.slice(0, space) : cut).trim()}…`;
}

export async function GET(request: NextRequest) {
  const title = cleanTitle(request.nextUrl.searchParams.get('title'));
  const long = title.length > 70;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#16343c',
          color: '#f4f7f7',
          padding: '64px 80px',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 28,
            letterSpacing: -0.4,
            color: '#8fd0d6',
            fontWeight: 600,
          }}
        >
          SleepBetterHub
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: long ? 44 : 58,
            fontWeight: 600,
            lineHeight: 1.2,
            maxWidth: 1040,
            letterSpacing: -1,
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 22,
            color: '#c5d4d6',
          }}
        >
          UK sleep product notes, not a wear test
        </div>
      </div>
    ),
    {
      width: WIDTH,
      height: HEIGHT,
      headers: {
        'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
      },
    },
  );
}
