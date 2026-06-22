<script setup lang="ts">
import { Rocket, Zap, ShieldCheck, Palette, BookOpen, Code } from "@lucide/vue"

const features = [
  {
    icon: Zap,
    title: "Fast by default",
    description: "Powered by Vite for instant startup and lightning-fast hot reloads.",
  },
  {
    icon: Palette,
    title: "Beautifully styled",
    description: "Tailwind CSS and a full set of accessible UI components out of the box.",
  },
  {
    icon: ShieldCheck,
    title: "Type safe",
    description: "End-to-end TypeScript with sensible defaults and strong tooling.",
  },
]
</script>

<template>
  <main class="min-h-screen bg-background text-foreground">
    <section class="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center">
      <div class="mb-6 flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <Rocket class="size-8" />
      </div>

      <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">
        Welcome to the Start
      </h1>
      <p class="mt-4 max-w-xl text-lg text-muted-foreground">
        A clean, professional Vue starter kit — everything you need to begin
        building something great.
      </p>

      <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button size="lg">
          <BookOpen />
          Get started
        </Button>
        <Button size="lg" variant="outline">
          <Code />
          Browse components
        </Button>
      </div>
    </section>

    <section class="mx-auto grid max-w-5xl gap-6 px-6 pb-24 sm:grid-cols-3">
      <Card v-for="feature in features" :key="feature.title">
        <CardHeader>
          <div class="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <component :is="feature.icon" class="size-5" />
          </div>
          <CardTitle>{{ feature.title }}</CardTitle>
          <CardDescription>{{ feature.description }}</CardDescription>
        </CardHeader>
      </Card>
    </section>
  </main>
</template>
