import {CogIcon} from '@sanity/icons/Cog'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'brand',
      title: 'Site name',
      type: 'string',
      description: 'Shown in the header and in browser tabs, e.g. "Name Surname Color".',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'role', type: 'string', initialValue: 'Colorist'}),
    defineField({
      name: 'description',
      type: 'text',
      rows: 3,
      description: 'Intro on the home page, also used by search engines.',
      validation: (rule) => rule.max(200).warning('Search engines cut off longer descriptions.'),
    }),
    defineField({
      name: 'email',
      type: 'string',
      validation: (rule) => rule.email(),
    }),
    defineField({name: 'phone', type: 'string'}),
    defineField({name: 'location', type: 'string'}),
    defineField({
      name: 'socials',
      title: 'Social links',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'socialLink',
          type: 'object',
          fields: [
            defineField({
              name: 'label',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'url',
              title: 'URL',
              type: 'url',
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {select: {title: 'label', subtitle: 'url'}},
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Site settings'})},
})
