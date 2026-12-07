/** The hero background, generated in the widths the hero's srcset and the head preload share. */
import { getImage } from 'astro:assets'
import banner from '../assets/images/FiQCI-banner-1920.webp'

export const heroBanner = () => getImage({ src: banner, widths: [640, 1024, 1280, 1920], sizes: '100vw' })
