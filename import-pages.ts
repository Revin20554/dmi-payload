import { getPayload } from 'payload'
import config from './src/payload.config'
import fs from 'fs'
import path from 'path'
import slugify from 'slugify'

// Path to the scraped JSON data
const DATA_PATH = 'e:/DMIEC/web/dmi-crawler/output/dmiengg_data.json'

// Helper function to generate a slug from the URL
const generateSlug = (url: string) => {
  try {
    const urlObj = new URL(url)
    // Return 'home' for the root URL, otherwise use the pathname without trailing/leading slashes
    let slug = urlObj.pathname.replace(/^\/|\/$/g, '')
    if (slug === '') {
      // Check if it's the home page or a specific page ID
      const pageId = urlObj.searchParams.get('page_id')
      if (pageId) {
        slug = `page-${pageId}`
      } else {
        slug = 'home'
      }
    } else {
       // use slugify to sanitize the URL
       slug = slugify(slug, { lower: true, strict: true })
    }
    return slug
  } catch (e) {
    console.error(`Invalid URL: ${url}`)
    return null
  }
}

// Convert plain text to Lexical format
const convertTextToLexical = (text: string) => {
  return {
    root: {
      type: 'root',
      format: '' as const,
      indent: 0,
      version: 1,
      direction: 'ltr' as const,
      children: [
        {
          type: 'paragraph',
          format: '' as const,
          indent: 0,
          version: 1,
          direction: 'ltr' as const,
          children: [
            {
              detail: 0,
              format: 0,
              mode: 'normal',
              style: '',
              text: text,
              type: 'text',
              version: 1,
            },
          ],
        },
      ],
    },
  }
}

const importPages = async () => {
  try {
    // 1. Initialize Payload
    const payload = await getPayload({ config })
    console.log('Payload initialized successfully.')

    // 2. Read the JSON data
    if (!fs.existsSync(DATA_PATH)) {
      console.error(`Data file not found at: ${DATA_PATH}`)
      process.exit(1)
    }

    const fileContent = fs.readFileSync(DATA_PATH, 'utf-8')
    const pagesData = JSON.parse(fileContent)

    console.log(`Found ${pagesData.length} pages to import.`)

    // 3. Iterate and import
    let importedCount = 0
    let skippedCount = 0
    let errorCount = 0

    for (const page of pagesData) {
      if (!page.url || !page.title || !page.text) {
        console.warn(`Skipping invalid page data: ${page.url || 'Unknown URL'}`)
        skippedCount++
        continue
      }

      const slug = generateSlug(page.url)

      if (!slug) {
        skippedCount++
        continue
      }

      try {
        // Check if page already exists
        const existingPages = await payload.find({
          collection: 'pages',
          where: {
            slug: {
              equals: slug,
            },
          },
        })

        if (existingPages.totalDocs > 0) {
          console.log(`Skipping existing page: ${slug}`)
          skippedCount++
          continue
        }

        // Create the page
        await payload.create({
          collection: 'pages',
          draft: false,
          context: {
            disableRevalidate: true,
          },
          data: {
            title: page.title.replace('- DMI Engineering College', '').trim() || 'Untitled',
            slug: slug,
            hero: {
              type: 'none',
            },
            layout: [
              {
                blockType: 'content',
                columns: [
                  {
                    size: 'full',
                    richText: convertTextToLexical(page.text),
                    enableLink: false,
                  },
                ],
              },
            ],
            meta: {
              title: page.title,
              description: page.text.substring(0, 160), // First 160 chars for SEO description
            },
          },
        })

        console.log(`Imported: ${slug}`)
        importedCount++
      } catch (err) {
        console.error(`Error importing page ${slug}:`, err)
        errorCount++
      }
    }

    console.log('\n--- Import Summary ---')
    console.log(`Total processed: ${pagesData.length}`)
    console.log(`Successfully imported: ${importedCount}`)
    console.log(`Skipped (existing/invalid): ${skippedCount}`)
    console.log(`Errors: ${errorCount}`)
    console.log('----------------------\n')

    process.exit(0)
  } catch (error) {
    console.error('Fatal error during import:', error)
    process.exit(1)
  }
}

importPages()
