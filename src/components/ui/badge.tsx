import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '../../lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium transition-colors backdrop-blur-sm',
  {
    variants: {
      variant: {
        default: 'border-[color:var(--color-signal)]/30 bg-[color:var(--color-signal)]/15 text-[color:var(--color-signal)]',
        secondary: 'border-[rgba(255,232,214,0.14)] bg-white/8 text-[color:var(--color-ink-muted)]',
        success: 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300',
        warning: 'border-amber-500/30 bg-amber-500/15 text-amber-200',
        destructive: 'border-red-500/30 bg-red-500/15 text-red-300',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

export function Badge({
  className,
  variant,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof badgeVariants>) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
