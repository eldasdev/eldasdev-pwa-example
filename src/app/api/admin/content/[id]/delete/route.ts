import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// No need for a separate RouteParams interface anymore — we can inline it

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }  // ← this is the key change
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Await the params Promise here
    const { id } = await params;   // ← or: const resolved = await params; const id = resolved.id;

    // Check if content exists
    const content = await prisma.content.findUnique({
      where: { id }
    });

    if (!content) {
      return NextResponse.json(
        { error: 'Content not found' },
        { status: 404 }
      );
    }

    // Delete content (cascade will handle relationships)
    await prisma.content.delete({
      where: { id }
    });

    return NextResponse.json({
      success: true,
      message: 'Content deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting content:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
