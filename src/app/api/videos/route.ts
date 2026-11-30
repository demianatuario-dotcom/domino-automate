import { NextResponse } from 'next/server';
import { getVideos } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const rawTipo = searchParams.get('tipo_cliente')?.trim().toUpperCase();
    const tipoFilter = rawTipo === 'ALL' ? null : rawTipo && /^[A-Z]$/.test(rawTipo) ? rawTipo : null;
    const rows = await getVideos(tipoFilter);
    return NextResponse.json(
      rows.map((r) => ({
        id: r.id,
        link: r.link,
        tipo_cliente: r.tipo_cliente,
      }))
    );
  } catch (error) {
    console.error('Error fetching videos:', (error as Error).message);
    return NextResponse.json({ error: 'Failed to fetch videos from Database' }, { status: 500 });
  }
}
