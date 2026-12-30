import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * Tracks which section id is at a band in the upper part of the viewport. High
 * enough that a short section still counts when its title is at the top.
 */
export function useActiveSection(ids: string[]) {
  const active = ref<string | null>(null)
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) active.value = entry.target.id
        }
      },
      { rootMargin: '-25% 0px -70% 0px' }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer?.observe(el)
    })
  })

  onBeforeUnmount(() => observer?.disconnect())

  return active
}
