import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex h-11 items-center justify-center rounded-full px-5 text-sm font-bold",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "border border-border bg-card text-foreground",
        ghost: "text-primary",
      },
    },
    defaultVariants: { variant: "default" },
  },
);
