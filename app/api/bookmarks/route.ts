import { addBookmark, removeBookmark } from '@/service/user';
import { NextRequest, NextResponse } from 'next/server';
import withSessionUser from '@/util/session';

export async function PUT(req: NextRequest) {
    return withSessionUser(async(user)=>{
       const { id, bookmark } = await req.json();

    if (!id || bookmark == null) {
      return new Response('Bad Request', { status: 400 });
    }

    const request = bookmark ? addBookmark : removeBookmark;

    try {
       const result = await request(user.id, id);
        return NextResponse.json(result)
      } catch (error) {
        return new Response(JSON.stringify(error), { status: 500 });
      }
    })        
   
}
