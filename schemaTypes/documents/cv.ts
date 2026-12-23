import {CaseIcon} from '@sanity/icons/Case'
import {defineArrayMember, defineField, defineType} from 'sanity'

const yearRule = {min: 1950, max: 2100}

export const cv = defineType({
  name: 'cv',
  title: 'CV',
  type: 'document',
  icon: CaseIcon,
  fields: [
    defineField({
      name: 'sections',
      type: 'array',
      description:
        'Shown on the About page in this order. Drag to reorder. Sections without entries stay hidden.',
      of: [
        defineArrayMember({
          name: 'cvSection',
          title: 'Section',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              type: 'string',
              description: 'For example "Experience", "Education" or "Awards".',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'entries',
              type: 'array',
              of: [
                defineArrayMember({
                  name: 'cvEntry',
                  title: 'Entry',
                  type: 'object',
                  fields: [
                    defineField({
                      name: 'title',
                      type: 'string',
                      description: 'The position, degree or award.',
                      validation: (rule) => rule.required(),
                    }),
                    defineField({
                      name: 'organization',
                      type: 'string',
                      description: 'The company, school or festival.',
                    }),
                    defineField({name: 'location', type: 'string'}),
                    defineField({
                      name: 'startYear',
                      title: 'Year, or first year',
                      type: 'number',
                      validation: (rule) => rule.integer().min(yearRule.min).max(yearRule.max),
                    }),
                    defineField({
                      name: 'isOngoing',
                      title: 'Ongoing',
                      type: 'boolean',
                      description: 'Shows "present" instead of a last year.',
                      initialValue: false,
                    }),
                    defineField({
                      name: 'endYear',
                      title: 'Last year',
                      type: 'number',
                      description: 'Leave empty if it was a single year.',
                      hidden: ({parent}) => Boolean(parent?.isOngoing),
                      validation: (rule) =>
                        rule
                          .integer()
                          .min(yearRule.min)
                          .max(yearRule.max)
                          .custom((endYear, {parent}) => {
                            const {startYear, isOngoing} = parent as {
                              startYear?: number
                              isOngoing?: boolean
                            }
                            if (!endYear || isOngoing) return true
                            if (!startYear) return 'Add the first year as well.'
                            return endYear >= startYear || 'Must not be before the first year.'
                          }),
                    }),
                    defineField({name: 'description', type: 'text', rows: 3}),
                  ],
                  preview: {
                    select: {
                      title: 'title',
                      organization: 'organization',
                      startYear: 'startYear',
                      endYear: 'endYear',
                      isOngoing: 'isOngoing',
                    },
                    prepare: ({title, organization, startYear, endYear, isOngoing}) => ({
                      title,
                      subtitle: [
                        [startYear, isOngoing ? 'present' : endYear].filter(Boolean).join('–'),
                        organization,
                      ]
                        .filter(Boolean)
                        .join(', '),
                    }),
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: {title: 'title', entries: 'entries'},
            prepare: ({title, entries}) => {
              const count = Object.keys(entries ?? {}).length
              return {title, subtitle: count === 1 ? '1 entry' : `${count} entries`}
            },
          },
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'CV'})},
})
