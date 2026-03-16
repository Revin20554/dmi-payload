import { getPayload } from 'payload'
import configPromise from '@payload-config'
import AboutPageContent from '@/components/layout/AboutPageContent'
import { cache } from 'react'

const queryAboutData = cache(async () => {
  const payload = await getPayload({ config: configPromise })
  const result = await payload.find({
    collection: 'pages',
    limit: 1,
    where: {
      slug: {
        equals: 'about',
      },
    },
  })
  return result.docs?.[0] || null
})

export default async function AboutPage() {
  const aboutData = await queryAboutData()
  return <AboutPageContent cmsData={aboutData} />
}

export async function generateMetadata() {
  const aboutData = await queryAboutData()
  return {
    title: aboutData?.title || 'About Us | DMI Engineering College',
  }
}
