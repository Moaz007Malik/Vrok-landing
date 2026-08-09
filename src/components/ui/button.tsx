import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[0.85rem] text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-signal)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-canvas)] disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'bg-[color:var(--color-signal)] text-[#041416] hover:brightness-110',
        secondary:
          'border border-[rgba(255,232,214,0.16)] bg-white/8 text-[color:var(--color-ink)] shadow-[inset_0_1px_0_rgba(255,248,240,0.1)] backdrop-blur-md hover:bg-white/12',
        outline:
          'border border-[rgba(255,232,214,0.16)] bg-transparent text-[color:var(--color-ink)] hover:bg-white/6',
        ghost: 'text-[color:var(--color-ink-muted)] hover:bg-white/8 hover:text-[color:var(--color-ink)]',
        destructive: 'bg-red-500/15 text-red-300 border border-red-400/30 hover:bg-red-500/25',
        link: 'text-[color:var(--color-signal)] underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-8 rounded-[0.75rem] px-3 text-xs',
        lg: 'h-11 rounded-[0.85rem] px-6',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = 'Button';

export { buttonVariants };
