import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Registers GSAP plugins once on the client before components mount.
 */
export default defineNuxtPlugin(() => {
  gsap.registerPlugin(ScrollTrigger);
});
