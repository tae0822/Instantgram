// import { withSessionUser } from '@/util/session';
// import { getPost } from '@/service/posts';
import { NextRequest, NextResponse } from 'next/server';
import { authOptions } from '../../auth/[...nextauth]/route';
import { getServerSession } from 'next-auth';
import { getPost } from '@/service/posts';
type Context = {
  params: { id: string };
};

export async function GET(_: NextRequest, context: Context) {
    const params = await context.params;
    const id = params.id;

    return getPost(id)
      .then((data) => NextResponse.json(data))
}
