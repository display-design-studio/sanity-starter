import {StructureBuilder} from 'sanity/structure'
import {home} from './home'
import {pages} from './pages'
import {redirects} from './redirects'
import {siteNavigation} from './siteNavigation'

export const structure = (S: StructureBuilder) =>
  S.list()
    .title('Content')
    .items([siteNavigation(S), S.divider(), home(S), pages(S), S.divider(), redirects(S)])
