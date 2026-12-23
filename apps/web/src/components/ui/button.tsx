import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Editor buttons: radius 6, mono label, height 44 (48 on phones, where they
 * also share the row). Primary is the amber accent; outline is a hairline.
 */
const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-md border font-mono font-medium whitespace-nowrap transition-[background-color,border-color,color,filter] duration-200 disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary: "border-accent bg-accent text-on-accent hover:text-on-accent hover:brightness-110",
        outline: "border-line text-ink hover:border-muted hover:text-ink",
        accent: "border-accent bg-accent text-on-accent hover:text-on-accent hover:brightness-110",
      },
      size: {
        default: "h-11 px-[18px] text-[13.5px] max-md:h-12 max-md:flex-auto max-md:justify-center",
        lg: "h-12 px-6 text-[14px]",
        block: "h-12 w-full justify-center text-[14px]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { Button, buttonVariants };
