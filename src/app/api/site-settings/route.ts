import { NextResponse } from 'next/server';
import { getPublicSiteSettings } from '@/lib/db/site-settings';

export const dynamic = 'force-dynamic';

export async function GET() {
  const settings = await getPublicSiteSettings();

  return NextResponse.json(
    { success: true, settings },
    { headers: { 'Cache-Control': 'no-store, max-age=0' } }
  );
}
