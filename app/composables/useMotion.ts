import { site } from '~/data/site'

/** 每一頁的 SEO metadata */
export function usePageSeo(opts: { title: string; description: string; image?: string; path?: string }) {
  const route = useRoute()
  const url = site.url + (opts.path ?? route.path)
  const image = site.url + (opts.image ?? '/og.png')
  useSeoMeta({
    title: opts.title,
    description: opts.description,
    ogTitle: `${opts.title} — ${site.brand}`,
    ogDescription: opts.description,
    ogType: 'website',
    ogUrl: url,
    ogImage: image,
    twitterCard: 'summary_large_image'
  })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}
