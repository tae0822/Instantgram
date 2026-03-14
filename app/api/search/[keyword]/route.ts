import { searchUsers } from '@/service/user';
import { NextRequest, NextResponse } from 'next/server';

type Context = {
  params: Promise<{ keyword: string }>;
};
export async function GET(_: NextRequest, context: Context) {
    const params = await context.params;
    const keyword = params.keyword;
    
  return searchUsers(keyword) //
    .then((data) => NextResponse.json(data));
}
