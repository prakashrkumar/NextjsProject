import { SessionProvider } from 'next-auth/react'
import React from 'react'
'use client'
function ClientProvider({childeren}:{childeren:React.ReactNode}) {
  return (
    <div>
      <SessionProvider>
        {childeren}
      </SessionProvider>
    </div>
  )
}

export default ClientProvider
