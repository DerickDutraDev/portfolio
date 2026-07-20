import gsap from 'gsap'

export function animateButtonHover(buttonEl: SVGElement | null) {
  if (!buttonEl) return
  gsap.to(buttonEl, {
    scale: 1.15,
    filter: 'drop-shadow(0 0 8px rgba(99, 210, 255, 0.6))',
    duration: 0.3,
    ease: 'power2.out',
    transformOrigin: 'center center',
  })
}

export function animateButtonLeave(buttonEl: SVGElement | null) {
  if (!buttonEl) return
  gsap.to(buttonEl, {
    scale: 1,
    filter: 'drop-shadow(0 0 0px rgba(99, 210, 255, 0))',
    duration: 0.4,
    ease: 'power2.inOut',
  })
}

export function animateButtonClick(buttonEl: SVGElement | null) {
  if (!buttonEl) return
  const tl = gsap.timeline()
  tl.to(buttonEl, {
    scale: 0.9,
    duration: 0.1,
    ease: 'power2.in',
  })
  tl.to(buttonEl, {
    scale: 1.15,
    filter: 'drop-shadow(0 0 12px rgba(99, 210, 255, 0.8))',
    duration: 0.3,
    ease: 'power2.out',
  })
  return tl
}
