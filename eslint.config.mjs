// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt().prepend({
  ignores: ['app/components/OgImage/**']
}).append({
  // Concept routes only exist in dev and preview builds, so the route list the
  // link checker reads does not include them.
  files: ['app/concepts/**'],
  rules: {
    'link-checker/valid-route': 'off',
    'link-checker/valid-sitemap-link': 'off'
  }
})
