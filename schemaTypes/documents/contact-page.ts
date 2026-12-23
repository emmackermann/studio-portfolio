import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {defineField, defineType} from 'sanity'

export const contactPage = defineType({
  name: 'contactPage',
  type: 'document',
  icon: EnvelopeIcon,
  fields: [
    defineField({
      name: 'text',
      type: 'text',
      rows: 4,
      description: 'Shown next to the form. Email, phone and location are in Site settings.',
    }),
  ],
  preview: {prepare: () => ({title: 'Contact page'})},
})
