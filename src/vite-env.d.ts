/// <reference types="vite/client" />
import 'react';

declare module 'react' {
  interface CSSProperties {
    '--d'?: string;
  }
}

interface ImportMetaEnv {
  readonly VITE_APP_EMAIL_JS_PUBLIC_KEY?: string;
  readonly VITE_APP_EMAIL_JS_SERVICE_ID?: string;
  readonly VITE_APP_EMAIL_JS_TEMPLATE_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
