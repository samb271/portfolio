<script setup lang="ts">
import { site, work, publications, involvement, play, posts } from '@/content'
import HeroShell from '@/components/HeroShell.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import EntryExplorer from '@/components/EntryExplorer.vue'
import PublicationList from '@/components/PublicationList.vue'
import PlayList from '@/components/PlayList.vue'
import BlogExplorer from '@/components/BlogExplorer.vue'
import TaskBar from '@/components/TaskBar.vue'

const s = site.sections
</script>

<template>
  <main class="mx-auto max-w-6xl px-5 md:px-10">
    <HeroShell />

    <!-- Negative scroll margins cancel each section's top padding plus the 1.5rem
         gap in scroll-padding-top, so jumps put the title right under the header. -->
    <section id="work" class="scroll-mt-[-5.5rem] pt-16">
      <SectionHeading :title="s.work.title" :intro="s.work.intro" />
      <EntryExplorer dir="work" :entries="work" />
    </section>

    <section id="research" class="scroll-mt-[-9.5rem] pt-32">
      <SectionHeading :title="s.research.title" :intro="s.research.intro" />
      <PublicationList :publications="publications" />
    </section>

    <section id="involvement" class="scroll-mt-[-9.5rem] pt-32">
      <SectionHeading :title="s.involvement.title" :intro="s.involvement.intro" />
      <EntryExplorer dir="involvement" :entries="involvement" />
    </section>

    <section id="play" class="scroll-mt-[-9.5rem] pt-32">
      <SectionHeading :title="s.play.title" :intro="s.play.intro" />
      <PlayList :hobbies="play" />
    </section>

    <!-- Min height: as the last section, it needs enough room below its title
         (together with the footer) for the page to scroll the title to the top. -->
    <section id="blog" class="min-h-[calc(100vh-14rem)] scroll-mt-[-9.5rem] pt-32">
      <SectionHeading :title="s.blog.title" :intro="s.blog.intro" />
      <BlogExplorer :posts="posts" />
    </section>
  </main>

  <TaskBar />
</template>
