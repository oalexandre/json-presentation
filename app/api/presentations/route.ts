import { NextResponse } from 'next/server';
import { readdir, readFile } from 'fs/promises';
import { join } from 'path';

// Usar Node.js runtime para ter acesso ao sistema de arquivos
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic'; // Sempre buscar dados atualizados

export async function GET() {
  try {
    const dataDir = join(process.cwd(), 'public', 'data');
    const files = await readdir(dataDir);

    const jsonFiles = files.filter(file => file.endsWith('.json'));

    const presentations = await Promise.all(
      jsonFiles.map(async (file) => {
        const filePath = join(dataDir, file);
        const content = await readFile(filePath, 'utf-8');
        const data = JSON.parse(content);

        return {
          filename: file,
          name: data.presentation.name || data.presentation.title,
          date: data.presentation.date || null,
          location: data.presentation.location || null,
          title: data.presentation.title,
        };
      })
    );

    // Ordenar por data (mais recente primeiro)
    presentations.sort((a, b) => {
      if (!a.date && !b.date) return 0;
      if (!a.date) return 1;
      if (!b.date) return -1;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

    // Adicionar cache headers (revalidar a cada 5 minutos)
    return NextResponse.json(presentations, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    });
  } catch (error) {
    console.error('Error reading presentations:', error);
    return NextResponse.json(
      { error: 'Failed to load presentations', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
