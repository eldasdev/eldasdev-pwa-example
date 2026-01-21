import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    // Get the current content
    const currentContent = await prisma.content.findUnique({
      where: { id },
      select: { featured: true }
    });

    if (!currentContent) {
      return NextResponse.json(
        { error: 'Content not found' },
        { status: 404 }
      );
    }

    // Toggle the featured status
    const updatedContent = await prisma.content.update({
      where: { id },
      data: { featured: !currentContent.featured },
      select: { id: true, featured: true }
    });

    return NextResponse.json({
      success: true,
      featured: updatedContent.featured,
      message: updatedContent.featured ? 'Content marked as featured' : 'Content removed from featured'
    });

  } catch (error) {
    console.error('Failed to toggle featured status:', error);
    return NextResponse.json(
      { error: 'Failed to toggle featured status' },
      { status: 500 }
    );
  }
}