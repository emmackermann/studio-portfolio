import {CaseIcon} from '@sanity/icons/Case'
import {CogIcon} from '@sanity/icons/Cog'
import type {StructureResolver} from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Portfolio')
    .items([
      S.documentTypeListItem('project')
        .title('Projects')
        .child(
          // Same order as on the website.
          S.documentTypeList('project')
            .title('Projects')
            .defaultOrdering([
              {field: 'order', direction: 'asc'},
              {field: 'year', direction: 'desc'},
            ]),
        ),
      S.documentTypeListItem('category').title('Categories'),
      S.divider(),
      // There is only ever one of each of these, so open them directly.
      S.listItem()
        .title('CV')
        .id('cv')
        .icon(CaseIcon)
        .child(S.document().schemaType('cv').documentId('cv')),
      S.listItem()
        .title('Site settings')
        .id('siteSettings')
        .icon(CogIcon)
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
    ])
