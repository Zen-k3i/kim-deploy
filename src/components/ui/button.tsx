import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        // 🔵 DEFAULT: blue gradient like button-87
        default: `
          relative overflow-hidden !text-white
          bg-gradient-to-r from-primary-500 via-[#33A1FF] to-primary-500
          bg-[length:200%_auto]
          shadow-[0_0_14px_-7px_#407BFF]
          hover:bg-[position:right_center]
          active:shadow-sm
          will-change-transform
        `,

        // 🩵 OUTLINE: transparent with gradient border fill on hover
        outline: `
          relative overflow-hidden
          border-2 border-primary-500
          !text-primary-500
          bg-transparent
          shadow-[0_0_10px_-7px_#407BFF]
          hover:!text-white
          hover:bg-gradient-to-r hover:from-primary-500 hover:via-[#33A1FF] hover:to-primary-500
          hover:bg-[length:200%_auto]
          hover:bg-[position:right_center]
          active:shadow-sm
          will-change-transform
        `,
        /* 🌈🪶 Default Float — gradient + float hover */
        "default-float": `
          relative overflow-hidden !text-white
          bg-gradient-to-r from-primary-500 via-[#33A1FF] to-primary-500
          bg-[length:200%_auto]
          shadow-[0_0_14px_-7px_#407BFF]
          hover:bg-[position:right_center]
          hover:-translate-y-[2px]
          hover:shadow-[0_6px_20px_-6px_#407BFF]
          active:translate-y-0 active:shadow-sm
          will-change-transform
        `,

        /* 🌈🪶 Outline Float — gradient + float hover */
        "outline-float": `
          relative overflow-hidden
          border-2 border-primary-500
          !text-primary-500
          bg-transparent
          shadow-[0_0_10px_-7px_#407BFF]
          hover:!text-white
          hover:bg-gradient-to-r hover:from-primary-500 hover:via-[#33A1FF] hover:to-primary-500
          hover:bg-[length:200%_auto]
          hover:bg-[position:right_center]
          hover:-translate-y-[2px]
          hover:shadow-[0_6px_20px_-6px_#407BFF]
          active:translate-y-0 active:shadow-sm
          will-change-transform
        `,

        // ✅ CANCEL — subtle gray with hover effect
        // className="flex-1 rounded-lg border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
        cancel: `
          relative overflow-hidden
          border-[1.5px] border-gray-300
          !text-gray-500
          bg-light-grey-100
          shadow-[0_0_10px_-7px_#9ca3af]
          transition-all duration-500 ease-in-out
          bg-[length:200%_auto]
          bg-gradient-to-r from-[#f9fafb] via-[#fcfcfd] to-[#f9fafb]
          hover:bg-[position:right_center]
          hover:!text-gray-500
          hover:border-gray-300
          hover:bg-gradient-to-r hover:from-gray-100/90 hover:via-gray-200/90 hover:to-gray-100/90
          hover:bg-[length:200%_auto]
          hover:bg-[position:right_center]
          will-change-transform
        `,

        destructive:
          "bg-red-600/90 !text-white hover:bg-red-700 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",

        secondary: `
          bg-secondary-800/90 !text-white font-semibold rounded-lg active:scale-95
        `,

        ghost:
          "text-foreground hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",

        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: `
          h-10 px-4
          text-btn-sm
          has-[>svg]:px-3
        `,
        sm: `
          h-8 px-3 gap-1.5 rounded-md
          text-btn-sm
          has-[>svg]:px-2.5
        `,
        lg: `
          h-12 px-6 rounded-lg
          text-btn-md
          has-[>svg]:px-5
        `,
        icon: "size-10",
        "icon-sm": "size-8",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  // Check if className contains a text color class for outline variant

  const hasTextColor =
    variant === "outline" && className && /\b(text-|!text-)/.test(className);

  const outlineDefaultTextColor =
    variant === "outline" && !hasTextColor ? "!text-primary-500" : "";

  return (
    <Comp
      data-slot="button"
      className={cn(
        buttonVariants({ variant, size }),
        outlineDefaultTextColor,
        className
      )}
      {...props}
    />
  );
}

// Backward-compatible alias for code that expects ButtonDefault
function ButtonDefault(
  props: React.ComponentProps<"button"> &
    VariantProps<typeof buttonVariants> & { asChild?: boolean }
) {
  return Button(props as any);
}

export { Button, buttonVariants, ButtonDefault };
