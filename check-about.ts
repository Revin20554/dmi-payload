import { getPayload } from 'payload'
import configPromise from './src/payload.config'

async function checkAboutPage() {
  const payload = await getPayload({ config: configPromise })
  const result = await payload.find({
    collection: 'pages',
    where: {
      slug: {
        equals: 'about',
      },
    },
  })
  console.log(JSON.stringify(result.docs, null, 2))
  process.exit(0)
}

checkAboutPage()
