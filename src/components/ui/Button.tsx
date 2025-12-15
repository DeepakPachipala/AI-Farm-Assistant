import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary: 'bg-primary text-white hover:bg-green-500 shadow-sm',
  secondary: 'bg-secondary text-white hover:bg-blue-500 shadow-sm',
  outline: 'border border-gray-300 bg-white text-text hover:bg-gray-50',
  ghost: 'text-text hover:bg-gray-100',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', loading, disabled, children, ...props }, ref) => {
    const isDisabled = disabled || loading;
    return (
      <button
        ref={ref}
        className={twMerge(
          'inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
          variantClasses[variant],
          className,
        )}
        disabled={isDisabled}
        {...props}
      >
        {loading ? 'Working...' : children}
      </button>
    );
  },
);

Button.displayName = 'Button';

