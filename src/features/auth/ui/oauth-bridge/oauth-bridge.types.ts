export type OauthBridgeProps = {
  /** Должен совпадать с android:host в AndroidManifest: 'ya-oauth', 'google-oauth' и т.д. */
  nativePath: string;
  code?: string;
};
