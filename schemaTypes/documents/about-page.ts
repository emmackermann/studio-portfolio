import {UserIcon} from '@sanity/icons/User'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const aboutPage = defineType({
  name: 'aboutPage',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({
      name: 'portrait',
      type: 'image',
      description: 'Shown upright and in black and white.',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
          description: 'Describes the image for screen readers and search engines.',
        }),
      ],
    }),
    defineField({
      name: 'text',
      type: 'text',
      rows: 14,
      description: 'Leave an empty line to start a new paragraph.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tools',
      type: 'array',
      description: 'Software and services, for example "DaVinci Resolve Studio".',
      of: [defineArrayMember({type: 'string'})],
      validation: (rule) => rule.unique(),
    }),
  ],
  preview: {prepare: () => ({title: 'About page'})},
})
