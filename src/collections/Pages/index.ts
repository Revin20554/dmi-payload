import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { Archive } from '../../blocks/ArchiveBlock/config'
import { CallToAction } from '../../blocks/CallToAction/config'
import { Content } from '../../blocks/Content/config'
import { FormBlock } from '../../blocks/Form/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'
import { hero } from '@/heros/config'
import { slugField } from 'payload'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  // This config controls what's populated by default when a page is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'pages'>
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'pages',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'pages',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [hero],
          label: 'Hero',
        },
        {
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: [CallToAction, Content, MediaBlock, Archive, FormBlock],
              required: true,
              admin: {
                initCollapsed: true,
              },
            },
          ],
          label: 'Content',
        },
        {
          label: 'Home Settings',
          admin: {
            condition: (data) => data?.slug === 'home',
          },
          fields: [
            {
              name: 'heroSlides',
              type: 'array',
              label: 'Hero Slides',
              fields: [
                { name: 'bgImage', type: 'upload', relationTo: 'media', required: true },
                { name: 'tagline', type: 'text' },
                { name: 'title', type: 'text', required: true },
                { name: 'subtitle', type: 'text' },
                { name: 'cta1Text', type: 'text' },
                { name: 'cta1Link', type: 'text' },
                { name: 'cta2Text', type: 'text' },
                { name: 'cta2Link', type: 'text' },
              ],
            },
            {
              name: 'stats',
              type: 'array',
              label: 'Stats Counter',
              fields: [
                { name: 'label', type: 'text', required: true },
                { name: 'value', type: 'text', required: true },
                { name: 'suffix', type: 'text' },
                { name: 'color', type: 'text', placeholder: 'from-blue-500 to-indigo-600' },
              ],
            },
            {
              name: 'whyChoose',
              type: 'array',
              label: 'Why Choose Us',
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'desc', type: 'textarea', required: true },
                { name: 'icon', type: 'text', placeholder: 'Shield, Target, etc.' },
              ],
            },
            {
              name: 'recruiters',
              type: 'array',
              label: 'Recruiters',
              fields: [{ name: 'name', type: 'text', required: true }],
            },
            {
              name: 'about',
              type: 'group',
              label: 'About Section (Home)',
              fields: [
                { name: 'title', type: 'text' },
                { name: 'subtitle', type: 'text' },
                { name: 'text1', type: 'textarea' },
                { name: 'text2', type: 'textarea' },
                { name: 'text3', type: 'textarea' },
                { name: 'foundedYear', type: 'text' },
                { name: 'campusLocation', type: 'text' },
              ],
            },
          ],
        },
        {
          label: 'About Settings',
          admin: {
            condition: (data) => data?.slug === 'about',
          },
          fields: [
            { name: 'bannerImage', type: 'upload', relationTo: 'media' },
            { name: 'bannerTitle', type: 'text' },
            { name: 'bannerSubtitle', type: 'textarea' },
            {
              name: 'foundation',
              type: 'group',
              fields: [
                { name: 'title', type: 'text' },
                { name: 'text1', type: 'textarea' },
                { name: 'text2', type: 'textarea' },
                { name: 'text3', type: 'textarea' },
              ],
            },
            {
              name: 'principalMessage',
              type: 'group',
              label: "Principal's Message",
              fields: [
                { name: 'quote1', type: 'textarea' },
                { name: 'quote2', type: 'textarea' },
                { name: 'name', type: 'text' },
                { name: 'title', type: 'text' },
                { name: 'photo', type: 'upload', relationTo: 'media' },
              ],
            },
            {
              name: 'vision',
              type: 'group',
              fields: [
                { name: 'visionTitle', type: 'text' },
                { name: 'visionText', type: 'textarea' },
                { name: 'missionTitle', type: 'text' },
                {
                  name: 'missionPoints',
                  type: 'array',
                  fields: [{ name: 'point', type: 'text' }],
                },
              ],
            },
            {
              name: 'values',
              type: 'array',
              fields: [
                { name: 'title', type: 'text' },
                { name: 'desc', type: 'textarea' },
                { name: 'icon', type: 'text' },
              ],
            },
            {
              name: 'timeline',
              type: 'array',
              fields: [
                { name: 'year', type: 'text' },
                { name: 'event', type: 'text' },
              ],
            },
          ],
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    slugField(),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [populatePublishedAt],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
