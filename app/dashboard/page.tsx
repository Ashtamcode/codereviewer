import React, { Suspense } from 'react'
import { requireAuth } from '@/module/auth/utils/auth-utls'

// The session is read per request, so it has to sit inside <Suspense> (cacheComponents)
const MainContent = async () => {
  await requireAuth()

  return (
    <div>MainPage</div>
  )
}

const MainPage = () => {
  return (
    <Suspense fallback={null}>
      <MainContent />
    </Suspense>
  )
}

export default MainPage
