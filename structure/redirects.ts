import {StructureBuilder} from 'sanity/structure'

export const redirects = (S: StructureBuilder) =>
  S.documentTypeListItem('redirect').title('Redirects')
