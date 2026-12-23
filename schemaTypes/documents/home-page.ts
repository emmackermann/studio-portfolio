import {HomeIcon} from '@sanity/icons/Home'
import {defineField, defineType} from 'sanity'

export const homePage = defineType({
  name: 'homePage',
  type: 'document',
  icon: HomeIcon,
  fields: [
    defineField({
      name: 'headline',
      type: 'string',
      description: 'The large title over the photo. The text below it is in Site settings.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroImage',
      title: 'Photo',
      type: 'image',
      description: 'Fills the whole screen. Use a landscape image at least 2400 pixels wide.',
      options: {hotspot: true},
    }),
    defineField({
      name: 'introTitle',
      title: 'Title below the projects',
      type: 'string',
    }),
    defineField({
      name: 'introText',
      title: 'Text below the projects',
      type: 'text',
      rows: 5,
      description: 'Leave an empty line to start a new paragraph.',
    }),
  ],
  preview: {prepare: () => ({title: 'Home page'})},
})
