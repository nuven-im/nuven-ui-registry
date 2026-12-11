import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility function for merging and combining CSS class names with Tailwind CSS
 *
 * @description
 * A powerful utility function that combines the functionality of `clsx` and `tailwind-merge`
 * to provide intelligent CSS class name handling. This function is essential for component
 * libraries and design systems where class name conflicts and conditional styling are common.
 *
 * @rationale
 * - `clsx`: Handles conditional class names and various input formats
 * - `tailwind-merge`: Resolves Tailwind CSS class conflicts intelligently
 * - Combined: Provides the best of both worlds for robust class name management
 *
 * @functionality
 * 1. Processes conditional class names using clsx
 * 2. Resolves Tailwind CSS class conflicts using twMerge
 * 3. Returns optimized, conflict-free class string
 *
 * @param {...ClassValue[]} inputs - Variable number of class value inputs
 *   Accepts multiple formats:
 *   - Strings: "text-red-500 bg-blue-100"
 *   - Objects: { "text-red-500": isError, "text-green-500": isSuccess }
 *   - Arrays: ["text-base", condition && "text-lg"]
 *   - Mixed: Any combination of the above
 *
 * @returns {string} Optimized CSS class string with resolved conflicts
 *
 * @example
 * ```typescript
 * // Basic usage
 * cn("text-red-500", "bg-blue-100")
 * // Returns: "text-red-500 bg-blue-100"
 *
 * // Conditional classes
 * cn("text-base", isLarge && "text-lg", isError && "text-red-500")
 * // Returns: "text-base text-lg text-red-500" (if both conditions are true)
 *
 * // Conflict resolution
 * cn("text-red-500", "text-blue-500")
 * // Returns: "text-blue-500" (last wins, conflict resolved)
 *
 * // Object syntax
 * cn({
 *   "text-red-500": hasError,
 *   "text-green-500": isSuccess,
 *   "font-bold": isImportant
 * })
 *
 * // Component usage
 * function Button({ className, variant, size, ...props }) {
 *   return (
 *     <button
 *       className={cn(
 *         "inline-flex items-center justify-center rounded-md",
 *         "font-medium transition-colors focus-visible:outline-none",
 *         {
 *           "bg-primary text-primary-foreground": variant === "default",
 *           "bg-destructive text-destructive-foreground": variant === "destructive",
 *           "h-10 px-4 py-2": size === "default",
 *           "h-9 px-3": size === "sm",
 *         },
 *         className
 *       )}
 *       {...props}
 *     />
 *   );
 * }
 * ```
 *
 * @performance
 * - Lightweight utility with minimal overhead
 * - Efficient class deduplication and conflict resolution
 * - No runtime CSS parsing, only string manipulation
 * - Optimized for component re-rendering scenarios
 *
 * @design_system_benefits
 * - Consistent class name handling across components
 * - Predictable conflict resolution for design tokens
 * - Seamless integration with component variant systems
 * - Enhanced developer experience with TypeScript support
 *
 * @best_practices
 * - Always place user-provided className last for proper overrides
 * - Use object syntax for complex conditional logic
 * - Combine with component variants for scalable design systems
 * - Consider memoization for frequently called scenarios
 *
 * @dependencies
 * - clsx: ^2.0.0+ for conditional class handling
 * - tailwind-merge: ^2.0.0+ for Tailwind conflict resolution
 *
 * @author Enterprise Development Team
 * @since 1.0.0
 * @version 1.0.0
 * @category Utility Functions
 * @tags css, tailwind, clsx, styling, design-system
 */
export function cn(...inputs: ClassValue[]): string {
  // Combine clsx for conditional handling and twMerge for conflict resolution
  return twMerge(clsx(inputs));
}
