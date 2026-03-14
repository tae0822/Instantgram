import { follow, unfollow } from '@/service/user';
import { NextRequest, NextResponse } from 'next/server';
import withSessionUser from '@/util/session';

export async function PUT(req: NextRequest){

    return withSessionUser(async(user)=>{
         const { id: targetId, follow: isFollow } = await req.json();
        console.log('[targetId, isFollow from api/follow]', targetId, isFollow)
        if (!targetId || isFollow == null) {
        return new Response('Bad Request', { status: 400 });
        }

        const request = isFollow ? follow : unfollow;

       try {
         const result = await request(user.id, targetId);
         return NextResponse.json(result) as NextResponse
        } catch (error) {
         return new Response(JSON.stringify(error), { status: 500 });
        }
    }
)}
    