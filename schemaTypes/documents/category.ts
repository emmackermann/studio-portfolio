import {TagIcon} from '@sanity/icons/Tag'
import {defineField, defineType} from 'sanity'

export const category = defineType({
  name: 'category',
  type: 'document',
  icon: TagIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      description: 'Shown as a filter on the portfolio page, e.g. "Feature Films".',
      validation: (rule) => rule.required(),
    }),
  ],
})
