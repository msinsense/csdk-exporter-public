import { type ConnectionDeepLink, readConnectionDeepLink, readParam } from '@/shared/bootstrap';

export { isValidUrl, stripTokenFromUrl } from '@/shared/bootstrap';

export interface DeepLink extends ConnectionDeepLink {
  widgetId?: string;
  /** Opened by the Sisense plugin from its own folder: connect to this
   * origin with the user's Sisense session. */
  embedded?: boolean;
  /** Connect with the Sisense session of the page that opened the app. */
  useSession?: boolean;
}

/**
 * Reads a deep link like
 * `/?url=https://my.sisense.com&dashboardId=abc&widgetId=xyz#token=...`.
 * The connection part is shared (see readConnectionDeepLink in src/shared/bootstrap).
 */
export function readDeepLink(location: Pick<Location, 'search' | 'hash'>): DeepLink {
  const { query, ...link } = readConnectionDeepLink(location);
  return {
    ...link,
    widgetId: readParam(query, 'widgetId'),
    embedded: query.get('embedded') === '1',
  };
}
