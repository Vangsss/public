import { Field as FieldPrimitive } from '@base-ui/react/field';
import { cn } from '@/kit/cn';

export function Field({ className, ...props }: FieldPrimitive.Root.Props) {
  return <FieldPrimitive.Root data-slot="field" className={cn('flex min-w-0 flex-col gap-1.5', className)} {...props} />;
}
export function FieldLabel({ className, ...props }: FieldPrimitive.Label.Props) {
  return <FieldPrimitive.Label data-slot="field-label" className={cn('text-small font-medium text-ink', className)} {...props} />;
}
export function FieldDescription({ className, ...props }: FieldPrimitive.Description.Props) {
  return <FieldPrimitive.Description data-slot="field-description" className={cn('text-small text-muted', className)} {...props} />;
}
export function FieldError({ className, ...props }: FieldPrimitive.Error.Props) {
  return <FieldPrimitive.Error data-slot="field-error" className={cn('text-small text-bad', className)} {...props} />;
}
export const FieldControl = FieldPrimitive.Control;
