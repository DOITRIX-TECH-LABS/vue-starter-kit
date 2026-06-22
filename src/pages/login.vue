<template>
  <div class="flex min-h-svh items-center justify-center bg-background">
    <div class="w-full max-w-sm rounded-lg border border-border p-6 shadow-sm">
      <h1 class="text-2xl font-semibold tracking-tight">Login</h1>
      <p class="text-muted-foreground text-sm mt-1">Enter your email below to login to your account.</p>
      <div class="mt-6 grid gap-4">
        <div class="grid gap-2">
          <label class="text-sm font-medium leading-none" for="email">Email</label>
          <input
            id="email"
            class="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
            type="email"
            placeholder="m@example.com"
            required
          >
        </div>
        <div class="grid gap-2">
          <label class="text-sm font-medium leading-none" for="password">Password</label>
          <input
            id="password"
            class="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
            type="password"
            required
          >
        </div>
      </div>
      <button
        class="mt-6 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-md bg-primary text-primary-foreground text-sm font-medium h-9 px-4 py-2 shadow-xs hover:bg-primary/90 transition-colors"
      >
        Sign in
      </button>
    </div>
  </div>
</template>
