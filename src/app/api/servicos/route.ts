import { NextResponse } from 'next/server';
import { getServicos } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const rawTipo = searchParams.get('tipo_cliente')?.trim().toUpperCase();
    const tipoFilter = rawTipo === 'ALL' ? null : rawTipo && /^[A-Z]$/.test(rawTipo) ? rawTipo : 'A';
    const rows = await getServicos(tipoFilter);
    return NextResponse.json(
      rows.map((r) => ({
        gargalo: r.gargalo,
        justificativa: r.justificativa,
        pergunta: r.pergunta,
        pilar: r.pilar,
        tipo_cliente: r.tipo_cliente,
      }))
    );
  } catch (error) {
    console.error('Error fetching servicos:', (error as Error).message);
    return NextResponse.json({ error: 'Failed to fetch from Database' }, { status: 500 });
  }
}
