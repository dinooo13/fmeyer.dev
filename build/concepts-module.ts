import { resolve } from 'node:path'
import { defineNuxtModule, extendPages } from 'nuxt/kit'

// Folder under app/concepts/ and the prefix of the files in it.
const conceptFiles = { review: 'Review', pipework: 'Pipework', keynote: 'Keynote' }

// Redesign concepts, served under /concepts/ for comparison. nuxt.config.ts only
// registers this module for `nuxt dev` and for preview builds, so production
// has no concept routes, chunks, styles or fonts. To retire the concepts, delete
// this file, `app/concepts/`, and their references in nuxt.config.ts,
// eslint.config.mjs and main.css.
export default defineNuxtModule({
  meta: { name: 'concepts' },
  setup(_options, nuxt) {
    const root = resolve(nuxt.options.srcDir, 'concepts')

    // @nuxt/fonts bundles 400 to 700 as a rule. Darker Grotesque is set in 900,
    // and Barlow is listed so its weights stay explicit.
    const options = nuxt.options as typeof nuxt.options & {
      fonts?: { families?: { name: string, weights: number[] }[] }
    }
    options.fonts = {
      ...options.fonts,
      families: [
        ...(options.fonts?.families ?? []),
        { name: 'Barlow', weights: [400, 500, 600, 700] },
        { name: 'Darker Grotesque', weights: [900] }
      ]
    }

    // Font URLs in inlined styles ignore the app base URL, so on a preview under
    // /pr-<n>/ they 404. Load the concepts' styles from linked files instead.
    nuxt.options.features.inlineStyles = id => Boolean(id?.includes('.vue')) && !id!.includes('/concepts/')

    // Each concept brings its own header and footer.
    nuxt.hook('app:resolve', (app) => {
      for (const [slug, prefix] of Object.entries(conceptFiles)) {
        const name = `concept-${slug}`
        app.layouts[name] = { name, file: resolve(root, slug, `${prefix}Layout.vue`) }
      }
    })

    extendPages((pages) => {
      pages.push({
        name: 'concepts',
        path: '/concepts',
        file: resolve(root, 'ConceptOverview.vue'),
        meta: { layout: false }
      })

      for (const [slug, prefix] of Object.entries(conceptFiles)) {
        const meta = { layout: `concept-${slug}` }
        pages.push(
          { name: `concepts-${slug}`, path: `/concepts/${slug}`, file: resolve(root, slug, `${prefix}Home.vue`), meta },
          { name: `concepts-${slug}-entry`, path: `/concepts/${slug}/:kind(labs|speaking)/:slug`, file: resolve(root, slug, `${prefix}Entry.vue`), meta }
        )
      }
    })

    // Nothing on the live pages links here, so the crawler needs a start.
    const prerender = nuxt.options.nitro.prerender ??= {}
    prerender.routes = [...(prerender.routes ?? []), '/concepts/']
  }
})
