import { cva } from 'class-variance-authority';

export const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center not-disabled:hover:opacity-85 not-disabled:active:opacity-85 rounded-lg bg-clip-padding font-semibold whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-35 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground',
        white: 'bg-background text-foreground',
        black: 'bg-black text-background',
        outline:
          'border-2 border-border text-background aria-expanded:bg-muted aria-expanded:text-foreground',
        'primary-outline':
          'border-primary border-2 text-primary aria-expanded:bg-muted aria-expanded:text-foreground',
        ghost:
          'bg-none text-primary font-normal rounded-none [text-decoration-skip-ink:auto] underline-offset-3 rounded-full',
        destructive:
          'bg-destructive text-background focus-visible:border-destructive/40 focus-visible:ring-destructive/20',
        'white-primary':
          'hover:opacity-100 active:bg-primary active:text-background shadow-sm bg-background hover:bg-primary text-primary hover:text-background rounded-full border-none',
      },
      size: {
        default:
          'h-12.5 gap-1.5 px-4 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: 'h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
        link: 'text-sm',
        icon: 'size-7',
        'icon-xs':
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        'icon-sm':
          'size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg',
        'icon-lg': 'size-10',
        'icon-xl': 'size-20.5 rounded-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);
