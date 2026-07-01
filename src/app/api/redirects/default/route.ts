import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'redirects.json');

interface DataStore {
  redirects: Array<{
    slug: string;
    targetUrl: string;
    delay: number;
    instant: boolean;
    createdAt: string;
  }>;
  defaultUrl?: string;
  defaultDelay?: number;
  defaultInstant?: boolean;
}

function readData(): DataStore {
  try {
    const data = fs.readFileSync(dataFilePath, 'utf-8');
    return JSON.parse(data);
  } catch {
    return { redirects: [] };
  }
}

function writeData(data: DataStore): void {
  fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2));
}

export async function GET() {
  const data = readData();
  return NextResponse.json({
    defaultUrl: data.defaultUrl || process.env.DEFAULT_REDIRECT_URL || '',
    defaultDelay: data.defaultDelay ?? parseInt(process.env.DEFAULT_REDIRECT_DELAY || '5'),
    defaultInstant: data.defaultInstant ?? process.env.DEFAULT_REDIRECT_INSTANT === 'true',
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { defaultUrl, defaultDelay, defaultInstant } = body;

    if (!defaultUrl) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    const data = readData();
    data.defaultUrl = defaultUrl;
    data.defaultDelay = defaultDelay !== undefined ? defaultDelay : 5;
    data.defaultInstant = defaultInstant !== undefined ? defaultInstant : false;
    writeData(data);

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
