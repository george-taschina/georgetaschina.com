<script setup lang="ts">
useSeoMeta({
  title: 'George Cosmin Taschina — Senior AI & Software Engineer | Production AI Agents, RAG & MCP',
  ogTitle: 'George Cosmin Taschina — Senior AI & Software Engineer | Production AI Agents, RAG & MCP',
  description:
    'Senior Software Engineer (AI Enablement & Growth) at TryHackMe. 8 years building distributed systems, autonomous MCP/LLM agents, evaluated RAG architectures, and high-conversion B2B platforms. Fixed-scope 4-week AI sprints & advisory (Piedmont, Italy & Remote EU/UK/US).',
  ogDescription:
    'Senior Software Engineer (AI Enablement & Growth) at TryHackMe. 8 years building distributed systems, autonomous MCP/LLM agents, evaluated RAG architectures, and high-conversion B2B platforms.',
  ogImage: 'https://georgetaschina.com/main_title.webp',
  twitterCard: 'summary_large_image',
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'George Cosmin Taschina',
        url: 'https://georgetaschina.com',
        email: 'mailto:g.taschina@georgetaschina.com',
        telephone: '+39 366 105 6834',
        jobTitle: 'Senior Software Engineer — AI Enablement & Growth',
        worksFor: {
          '@type': 'Organization',
          name: 'TryHackMe',
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Alessandria',
          addressRegion: 'Piedmont',
          addressCountry: 'IT',
        },
        sameAs: [
          'https://www.linkedin.com/in/george-taschina/',
          'https://github.com/george-taschina',
        ],
        knowsAbout: [
          'Production AI Agents',
          'Retrieval-Augmented Generation (RAG)',
          'Model Context Protocol (MCP)',
          'PydanticAI',
          'LLM Evaluation & Observability',
          'TypeScript',
          'NestJS',
          'Python',
          'Kubernetes',
          'Google Cloud Platform',
          'Conversion Rate Optimization',
        ],
      }),
    },
  ],
})
</script>

<template>
  <div>
    <SectionsHeroSection />
    <SectionsServicesSection />
    <SectionsAboutSection />
    <SectionsExperienceSection />
    <SectionsProjectsSection />
    <SectionsContactSection />
  </div>
</template>
