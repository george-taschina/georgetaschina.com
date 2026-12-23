import type { DndPresetId } from './dnd-presets'

export type Locale = 'it' | 'en'

export interface LinkItem {
  label: string
  href: string
  external?: boolean
  rel?: string
}

export interface RoleItem {
  company: string
  title: string
  period: string
  detail?: string
}

export interface RepoItem {
  name: string
  description: string
  href: string
}

export interface WorkStory {
  id: 'chefhub' | 'tryhackme'
  title: string
  role?: string
  paragraphs: string[]
  bullets?: string[]
  image?: { src: string; alt: string; width: number; height: number }
  repos?: RepoItem[]
  links: LinkItem[]
}

export interface OffDutyItem {
  id: 'table' | 'food' | 'cat' | 'wow'
  title: string
  body: string
  link?: LinkItem
}

export interface PrincipleItem {
  title: string
  body: string
}

export interface SiteContent {
  metaTitle: string
  metaDescription: string
  nav: {
    work: string
    offDuty: string
    contact: string
    emailCta: string
    switchLabel: string
  }
  hero: {
    kicker: string
    title: string
    lead: string
    primaryCta: string
    secondaryCta: string
    photoAlt: string
    photoCaption: string
    igLinkLabel: string
    igUrl: string
  }
  dnd: {
    heading: string
    intro: string
    recordedNotice: string
    scoreLine: string
    presetLabels: Record<DndPresetId, string>
    questionLabel: string
    toolsLabel: string
    noToolsText: string
    answerLabel: string
    judgePrefix: string
    githubRowLinkLabel: string
    liveAppLabel: string
    sourceLabel: string
    allResultsLabel: string
  }
  work: {
    heading: string
    openSourceHeading: string
    stories: WorkStory[]
    experienceHeading: string
    roles: RoleItem[]
    linkedinLinkLabel: string
    linkedinUrl: string
  }
  offDuty: {
    heading: string
    items: OffDutyItem[]
  }
  principles: {
    heading: string
    items: PrincipleItem[]
  }
  contact: {
    heading: string
    doorATitle: string
    doorABody: string
    doorACta: string
    doorAMailto: string
    doorBTitle: string
    socialLinks: LinkItem[]
    locationLine: string
  }
  footer: {
    copyright: string
    xLink: LinkItem
    localeSwitchLabel: string
  }
}
