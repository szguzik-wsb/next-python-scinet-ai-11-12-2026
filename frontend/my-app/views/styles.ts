const buttonBase =
  "flex h-12 w-full items-center justify-center rounded-full px-5 transition-colors md:w-[158px]";

export const styles = {
  body: "min-h-full flex flex-col",
  header:
    "w-full border-b border-black/[.08] bg-white dark:border-white/[.145] dark:bg-black",
  nav: "mx-auto flex w-full max-w-3xl items-center justify-center gap-8 px-16 py-5 font-sans text-base font-medium sm:justify-start",
  navLink:
    "text-zinc-600 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50",
  page: "flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black",
  main: "flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start",
  logo: "dark:invert h-5 w-[100px]",
  content: "flex flex-col items-center gap-6 text-center sm:items-start sm:text-left",
  heading:
    "max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50",
  text: "max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400",
  emphasis: "font-medium text-zinc-950 dark:text-zinc-50",
  code: "rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/[.08]",
  actions: "flex flex-col gap-4 text-base font-medium sm:flex-row",
  actionIcon: "dark:invert h-[14px] w-4",
  button: {
    primary: `${buttonBase} gap-2 bg-foreground text-background hover:bg-[#383838] dark:hover:bg-[#ccc]`,
    secondary: `${buttonBase} border border-solid border-black/[.08] hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a]`,
  },
} as const;
