'use client'

import { ClientSafeProvider, signIn } from "next-auth/react"
import ColorButton from "./ui/ColorButton";


type Props ={
    providers : Record<string, ClientSafeProvider> | null
    callbackUrl: string
}

function Signin({providers, callbackUrl}: Props) {
    if (!providers) return null;
    console.log('[porvides from Signin]', providers)
  return (
      <section className='flex justify-center mt-24'>
        {Object.values(providers).map((provider) => (
            <ColorButton
            key={provider.id}
            text={`Sign In with ${provider.name}`}
            onClick={() => signIn(provider.id, {callbackUrl: '/'})}
            size='big'
            />
        ))}
     </section>
  )
}

export default Signin