import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { getUploadDirectory } from '@/lib/upload-storage';

type Params = { params: Promise<{ folder: string; filename: string }> };

const contentTypes: Record<string, string> = {
  '.gif': 'image/gif',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

export const dynamic = 'force-dynamic';

export async function GET(_request: Request, { params }: Params) {
  const { folder, filename } = await params;
  if (!/^[a-z0-9-]+$/i.test(folder) || !/^[a-z0-9][a-z0-9._-]*\.(gif|jpe?g|png|webp)$/i.test(filename)) {
    return NextResponse.json({ error: 'Imagen no encontrada' }, { status: 404 });
  }

  const contentType = contentTypes[path.extname(filename).toLowerCase()];
  if (!contentType) {
    return NextResponse.json({ error: 'Imagen no encontrada' }, { status: 404 });
  }

  let image: Buffer;
  try {
    image = await readFile(path.join(getUploadDirectory(folder), filename));
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'ENOENT') {
      return NextResponse.json({ error: 'Imagen no encontrada' }, { status: 404 });
    }
    throw error;
  }

  return new NextResponse(new Uint8Array(image), {
    headers: {
      'Cache-Control': 'public, max-age=3600',
      'Content-Type': contentType,
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
