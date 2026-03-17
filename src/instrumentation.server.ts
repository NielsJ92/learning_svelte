import * as Sentry from '@sentry/sveltekit';

Sentry.init({
  dsn: 'https://60d2e4956eaf5cd187b3d978dfacd68f@o4511038206050304.ingest.de.sentry.io/4511038211752016',

  tracesSampleRate: 1.0,

  // Enable logs to be sent to Sentry
  enableLogs: true,

  // uncomment the line below to enable Spotlight (https://spotlightjs.com)
  // spotlight: import.meta.env.DEV,
});