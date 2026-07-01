import { NextRequest, NextResponse } from 'next/server';
import { getRedirects, saveRedirect, deleteRedirect } from '@/lib/redirects';

export async function GET() {
  const redirects = getRedirects();
  return NextResponse.json(redirects);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { slug, targetUrl, delay, instant } = body;

    if (!slug || !targetUrl) {
      return NextResponse.json(
        { error: 'Slug và URL đích là bắt buộc' },
        { status: 400 }
      );
    }

    if (!/^[a-z0-9-]+$/.test(slug)) {
      return NextResponse.json(
        { error: 'Slug chỉ được chứa chữ thường, số và dấu gạch ngang' },
        { status: 400 }
      );
    }

    const result = saveRedirect(slug, {
      targetUrl,
      delay: instant ? 0 : (delay || 5),
      instant: instant || false,
    });

    if (result) {
      return NextResponse.json(result);
    } else {
      return NextResponse.json(
        { error: 'Có lỗi khi lưu chuyển hướng' },
        { status: 500 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { error: 'Có lỗi xảy ra' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get('slug');

  if (!slug) {
    return NextResponse.json(
      { error: 'Slug là bắt buộc' },
      { status: 400 }
    );
  }

  const success = deleteRedirect(slug);

  if (success) {
    return NextResponse.json({ success: true });
  } else {
    return NextResponse.json(
      { error: 'Có lỗi khi xóa chuyển hướng' },
      { status: 500 }
    );
  }
}
