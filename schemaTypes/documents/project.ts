import {PlayIcon} from '@sanity/icons/Play'
import {defineArrayMember, defineField, defineType} from 'sanity'

const altField = defineField({
  name: 'alt',
  title: 'Alternative text',
  type: 'string',
  description: 'Describes the image for screen readers and search engines.',
})

export const project = defineType({
  name: 'project',
  type: 'document',
  icon: PlayIcon,
  groups: [{name: 'details', default: true}, {name: 'images'}],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      group: 'details',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'details',
      description: 'The last part of the project’s web address.',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'categories',
      type: 'array',
      group: 'details',
      of: [defineArrayMember({type: 'reference', to: [{type: 'category'}]})],
      validation: (rule) => rule.required().min(1).unique(),
    }),
    defineField({
      name: 'year',
      type: 'number',
      group: 'details',
      validation: (rule) => rule.required().integer().min(1950).max(2100),
    }),
    defineField({
      name: 'projectType',
      type: 'string',
      group: 'details',
      description: 'For example "Feature film" or "Music video".',
    }),
    defineField({
      name: 'role',
      type: 'string',
      group: 'details',
      initialValue: 'Colorist',
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 5,
      group: 'details',
    }),
    defineField({
      name: 'link',
      title: 'External link',
      type: 'object',
      group: 'details',
      description: 'Optional, for example the IMDb page or the video.',
      options: {columns: 2},
      fields: [
        defineField({name: 'label', type: 'string'}),
        defineField({name: 'url', title: 'URL', type: 'url'}),
      ],
    }),
    defineField({
      name: 'order',
      type: 'number',
      group: 'details',
      description:
        'Lower numbers come first. The first six projects also appear on the home page. Projects without a number go last, newest first.',
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover image (graded)',
      type: 'image',
      group: 'images',
      description: 'Used in the portfolio grid and as the "after" frame on the project page.',
      options: {hotspot: true},
      fields: [altField],
      validation: (rule) => rule.required().assetRequired(),
    }),
    defineField({
      name: 'ungradedImage',
      title: 'Cover image (ungraded)',
      type: 'image',
      group: 'images',
      description:
        'The same frame before grading, for the before/after slider. Without it, the slider shows a simulated flat look.',
      options: {hotspot: true},
    }),
    defineField({
      name: 'stills',
      title: 'More stills',
      type: 'array',
      group: 'images',
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [altField],
        }),
      ],
      options: {layout: 'grid'},
    }),
  ],
  orderings: [
    {
      title: 'Website order',
      name: 'websiteOrder',
      by: [
        {field: 'order', direction: 'asc'},
        {field: 'year', direction: 'desc'},
      ],
    },
  ],
  preview: {
    select: {title: 'title', year: 'year', type: 'projectType', media: 'coverImage'},
    prepare: ({title, year, type, media}) => ({
      title,
      subtitle: [type, year].filter(Boolean).join(', '),
      media,
    }),
  },
})
