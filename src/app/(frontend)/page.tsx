import { getPayload } from 'payload'
import configPromise from '@payload-config'
import HeroSection from '@/components/ui/HeroSection'
import HomeLayout from '@/components/layout/HomeLayout'
import { cache } from 'react'

const queryHomeData = cache(async () => {
  const payload = await getPayload({ config: configPromise })
  const result = await payload.find({
    collection: 'pages',
    limit: 1,
    where: {
      slug: {
        equals: 'home',
      },
    },
  })
  return result.docs?.[0] || null
})

export default async function HomePage() {
  const homeData = await queryHomeData()
  return (
    <>
      <HeroSection cmsSlides={(homeData as any)?.heroSlides} />
      <HomeLayout cmsData={homeData} />
    </>
  )
}

export async function generateMetadata() {
  const homeData = await queryHomeData()
  const title = !homeData || homeData.title === 'Untitled' 
    ? 'DMI Engineering College' 
    : homeData.title

  return {
    title: title,
    description: (homeData as any)?.meta?.description || 'DMI Engineering College — Empowering rural engineers through technology and discipline.',
  }
}
