import { searchUsers } from '@/service/user';
import { NextRequest, NextResponse } from 'next/server';

type Context = {
  params: { keyword: string };
};
export async function GET(_: NextRequest, context: Context) {
    const params = await context.params;
    const keyword = params.keyword;
    
  return searchUsers(keyword) //
    .then((data) => NextResponse.json(data));
}
