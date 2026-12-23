import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: '0l8ma75p',
    dataset: 'production'
  },
  deployment: {
    // The published Studio: https://portfolio-0l8ma75p.sanity.studio
    appId: 'vnxcdte231ma7vbwjo86cjw0',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  },
  // Types for the queries in the website, which lives next to this folder.
  typegen: {
    enabled: true,
    path: '../my-portfolio/src/**/*.{ts,tsx}',
    schema: 'schema.json',
    generates: '../my-portfolio/src/sanity/types.ts',
    overloadClientMethods: true,
  },
})
