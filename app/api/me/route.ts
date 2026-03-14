import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';
import { getUserByUsername } from '@/service/user';
import withSessionUser from '@/util/session';

export async function GET() {
    return withSessionUser(async(user)=>{
        return getUserByUsername(user.username)
        .then((data) => NextResponse.json(data))
    })

 
}