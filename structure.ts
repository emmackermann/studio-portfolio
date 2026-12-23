import {CaseIcon} from '@sanity/icons/Case'
import {CogIcon} from '@sanity/icons/Cog'
import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {HomeIcon} from '@sanity/icons/Home'
import {UserIcon} from '@sanity/icons/User'
import {WrenchIcon} from '@sanity/icons/Wrench'
import type {ComponentType} from 'react'
import type {StructureBuilder, StructureResolver} from 'sanity/structure'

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
      singleton(S, 'homePage', 'Home page', HomeIcon),
      singleton(S, 'aboutPage', 'About page', UserIcon),
      singleton(S, 'cv', 'CV', CaseIcon),
      singleton(S, 'servicesPage', 'Services page', WrenchIcon),
      singleton(S, 'contactPage', 'Contact page', EnvelopeIcon),
      S.divider(),
      singleton(S, 'siteSettings', 'Site settings', CogIcon),
    ])

/** Opens the one document of its type directly, instead of a list. */
function singleton(S: StructureBuilder, type: string, title: string, icon: ComponentType) {
  return S.listItem()
    .title(title)
    .id(type)
    .icon(icon)
    .child(S.document().schemaType(type).documentId(type).title(title))
}
