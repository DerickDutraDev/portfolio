import gsap from 'gsap'

export function animateHeroEntry(heroEl: HTMLElement | null) {
  if (!heroEl) return

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

  tl.from(heroEl.querySelector('.hero-name'), { opacity: 0, y: 40, duration: 0.8 })
    .from(heroEl.querySelector('.hero-divider'), { scaleX: 0, duration: 0.6, transformOrigin: 'left' }, '-=0.4')
    .from(heroEl.querySelector('.hero-flap'), { opacity: 0, y: 20, duration: 0.6 }, '-=0.3')
    .from(heroEl.querySelector('.hero-subtitle'), { opacity: 0, y: 20, duration: 0.6 }, '-=0.3')
    .from(heroEl.querySelectorAll('.hero-socials > a'), { opacity: 0, y: 15, duration: 0.4, stagger: 0.1 }, '-=0.3')
    .from(heroEl.querySelector('.hero-portrait'), { opacity: 0, scale: 0.9, duration: 0.8 }, '-=0.6')

  return tl
}

export function animatePortraitFloat(portraitEl: HTMLElement | null) {
  if (!portraitEl) return
  gsap.to(portraitEl, {
    y: -8,
    repeat: -1,
    yoyo: true,
    duration: 2,
    ease: 'sine.inOut',
  })
}

export function animatePortraitParallax(portraitEl: HTMLElement | null, mouseX: number, mouseY: number) {
  if (!portraitEl) return
  const strength = 15
  gsap.to(portraitEl, {
    x: mouseX * strength,
    y: mouseY * strength - 8,
    duration: 0.8,
    ease: 'power2.out',
  })
}
