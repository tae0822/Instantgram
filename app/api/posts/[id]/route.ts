// import { withSessionUser } from '@/util/session';
// import { getPost } from '@/service/posts';
import { NextRequest, NextResponse } from 'next/server';
import { getPost } from '@/service/posts';
type Context = {
  params: Promise<{ id: string }>;
};

export async function GET(_: NextRequest, context: Context) {
    const params = await context.params;
    const id = params.id;

    return getPost(id)
      .then((data) => NextResponse.json(data))
}
