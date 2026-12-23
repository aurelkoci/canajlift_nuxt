<template>
    <NuxtLoadingIndicator></NuxtLoadingIndicator>
   <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
<script lang="ts" setup>
useSiteSchema()
const siteUrl = 'https://canajlift.al'
const ogImageUrl = `${siteUrl}/images/og-canajlift.jpg`

useSeoMeta({
  ogImage: ogImageUrl,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Canaj Lift — Drejt lart. Me qartësi në çdo detaj.',
  twitterCard: 'summary_large_image',
  twitterImage: ogImageUrl,
})
</script>