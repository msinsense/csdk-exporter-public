export interface ConnectionInfo {
  url: string;
  token: string;
  /** Use the Sisense session of the page that opened the app instead of a token. */
  useSession?: boolean;
}
