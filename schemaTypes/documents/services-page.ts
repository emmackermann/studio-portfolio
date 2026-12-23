import {WrenchIcon} from '@sanity/icons/Wrench'
import {defineArrayMember, defineField, defineType} from 'sanity'

const titleField = defineField({
  name: 'title',
  type: 'string',
  validation: (rule) => rule.required(),
})
const descriptionField = defineField({name: 'description', type: 'text', rows: 3})

export const servicesPage = defineType({
  name: 'servicesPage',
  type: 'document',
  icon: WrenchIcon,
  fields: [
    defineField({
      name: 'services',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'service',
          type: 'object',
          fields: [titleField, descriptionField],
          preview: {select: {title: 'title', subtitle: 'description'}},
        }),
      ],
    }),
    defineField({
      name: 'workflow',
      type: 'array',
      description: 'The steps of a project, numbered in this order.',
      of: [
        defineArrayMember({
          name: 'workflowStep',
          title: 'Step',
          type: 'object',
          fields: [titleField, descriptionField],
          preview: {select: {title: 'title', subtitle: 'description'}},
        }),
      ],
    }),
    defineField({
      name: 'closingTitle',
      type: 'string',
      description: 'Shown above the "Request a quote" button.',
    }),
  ],
  preview: {prepare: () => ({title: 'Services page'})},
})
