export const SITE = {
  name: 'Derick Dutra',
  initials: 'DD',
  title: 'Fullstack Developer',
  email: 'derickdev2005@gmail.com',
} as const

export const SOCIAL = {
  github: {
    url: 'https://github.com/DerickDutraDev',
    label: 'GitHub',
  },
  linkedin: {
    url: 'https://www.linkedin.com/in/derick-dutra/',
    label: 'LinkedIn',
  },
  instagram: {
    url: 'https://www.instagram.com/derickdutra_/',
    label: 'Instagram',
  },
} as const

export const SOCIAL_LINKS = [SOCIAL.github, SOCIAL.linkedin, SOCIAL.instagram] as const
