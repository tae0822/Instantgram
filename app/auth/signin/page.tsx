import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import Signin from '@/components/Signin';
import { getServerSession } from 'next-auth'
import { getProviders } from 'next-auth/react'
import { redirect } from 'next/navigation';
import React from 'react'

type Props ={
    searchParams :{
        callbackUrl: string
    }
}


async function signInPage({searchParams}: Props) {
    const searchParam = await searchParams
    const callbackUrl = searchParam.callbackUrl ?? '/';
    console.log('[callbackUrl from signinPage]', callbackUrl)

    const session =  await getServerSession(authOptions);
    if(session){
        return redirect('/');
    }

    const providers = await getProviders()

  return (
    <Signin providers={providers} callbackUrl={callbackUrl}/>
  )
}

export default signInPage