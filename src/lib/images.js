/** Image presets: the widths and sizes each kind of site image is generated in. */
import { getImage } from 'astro:assets'
import banner from '../assets/images/FiQCI-banner-1920.webp'

export const cardImageWidths = [400, 560, 800, 1120]
export const cardImageSizes = '(min-width: 1920px) 560px, (min-width: 640px) 400px, 100vw'

const responsive = async (src, widths, sizes) => {
  const image = await getImage({ src, widths, sizes })
  return { src: image.src, srcSet: image.srcSet.attribute, sizes }
}

export const heroBanner = () => getImage({ src: banner, widths: [640, 1024, 1280, 1536, 1920], sizes: '100vw' })

export const cardImage = src => responsive(src, cardImageWidths, cardImageSizes)

export const resourceImage = src => responsive(src, [320, 420, 640, 840], '(min-width: 640px) 420px, 100vw')

// One 1200×630 JPEG: the size and format every link-preview crawler accepts
export const socialImage = src => getImage({ src, width: 1200, height: 630, fit: 'cover', format: 'jpg', layout: 'none' })
