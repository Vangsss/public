import { Toast } from '@base-ui/react/toast';
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from 'lucide-react';
import type * as React from 'react';
import { cn } from '@/kit/cn';
import { buttonClass } from './button';
import { Spinner } from './spinner';

export type ToastStatus = 'ok' | 'warn' | 'bad' | 'info' | 'loading';

/** Always add toasts through this: `toastManager.add({ title, description, data: { status: 'error' } })`. */
export const toastManager = Toast.createToastManager();

const ALIAS: Record<string, ToastStatus> = { ok: 'ok', success: 'ok', warn: 'warn', warning: 'warn', bad: 'bad', error: 'bad', info: 'info', loading: 'loading' };
function statusOf(t: { type?: string; data?: unknown }): ToastStatus | undefined {
  const d = t.data as { status?: string } | undefined;
  return ALIAS[d?.status ?? t.type ?? ''];
}

// An action (Undo) is good for one use and only while it is the newest thing that happened: the toast closes when its
// action is pressed, and every toast that carries an action closes as soon as another toast arrives (the state has moved
// on, so an old Undo could revert the wrong thing).
const withAction = new Set<string>();
const addToast = toastManager.add.bind(toastManager);
const closeToast = toastManager.close.bind(toastManager);
export function dismissActionToasts() {
  for (const id of [...withAction]) closeToast(id);
  withAction.clear();
}
toastManager.add = ((options: Parameters<typeof addToast>[0]) => {
  dismissActionToasts();
  const id = addToast(options);
  if (options.actionProps) withAction.add(id);
  return id;
}) as typeof toastManager.add;
toastManager.close = ((id?: string) => {
  if (id) withAction.delete(id); else withAction.clear();
  return closeToast(id as string);
}) as typeof toastManager.close;

/** Shorthand: `toast({ title: 'Saved to library', status: 'ok' })`. */
export function toast(opts: { title: string; description?: string; status?: ToastStatus | 'success' | 'error' | 'warning'; timeout?: number; action?: { label: string; onClick: () => void } }) {
  return toastManager.add({
    title: opts.title,
    description: opts.description,
    type: opts.status,
    timeout: opts.timeout,
    actionProps: opts.action ? { children: opts.action.label, onClick: opts.action.onClick } : undefined,
  });
}

function StatusIcon({ status }: { status?: ToastStatus }) {
  if (status === 'ok') return <CircleCheck className="size-4 text-ok" />;
  if (status === 'bad') return <CircleAlert className="size-4 text-bad" />;
  if (status === 'warn') return <TriangleAlert className="size-4 text-warn" />;
  if (status === 'info') return <Info className="size-4 text-accent" />;
  if (status === 'loading') return <Spinner size={14} className="m-px text-sub" />;
  return null;
}

// At the foot of the workspace, 12px inside the first pane and 20px up: never over the sidebar's engine block or the profile
// row. `--cx-sidebar-w` (index.css) is the sidebar's width, 232 open and 52 closed, so the stack follows it. Bottom centre
// covered the composer and quick pills in Create, the zoom controls in a design and the floating selection bar; bottom right
// is where a pane's primary button sits. Menus, popovers and selects (z 65) open above a toast; a toast stays above a dialog (z 50).
function Toasts() {
  const { toasts } = Toast.useToastManager();
  return (
    <Toast.Portal>
      <Toast.Viewport data-slot="toast-viewport" className="fixed bottom-5 left-[calc(var(--cx-sidebar-w)+12px)] z-[60] w-[340px] max-w-[calc(100vw-var(--cx-sidebar-w)-32px)] outline-none">
        {toasts.map((t) => {
          const status = statusOf(t);
          // a toast about something goes to it on a click anywhere but its buttons (founder 2026-11-16: "on click of the
          // notification you'd go straight to it"); the toast closes as it opens
          const open = (t.data as { open?: () => void } | undefined)?.open;
          const go = open ? (e: React.MouseEvent) => { if ((e.target as HTMLElement).closest('button, a')) return; open(); toastManager.close(t.id); } : undefined;
          return (
            <Toast.Root key={t.id} toast={t} swipeDirection={['down']} data-slot="toast" onClick={go} title={open ? 'Open' : undefined}
              className={cn('cx-toast rounded-pane glass text-ink', open && 'cursor-pointer')}>
              <Toast.Content className="cx-toast-content flex items-start gap-2.5 py-3 pr-2 pl-3.5">
                {status && <span className="flex h-[18px] shrink-0 items-center"><StatusIcon status={status} /></span>}
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <Toast.Title className="text-body font-medium text-ink [overflow-wrap:anywhere]" />
                  {/* the description is what a person copies (an error, a path): it can be selected */}
                  <Toast.Description data-selectable className="text-small text-sub [overflow-wrap:anywhere]" />
                </div>
                {/* the action sits on the title's line, so a toast with Undo is one row tall */}
                {t.actionProps && (
                  <Toast.Action
                    className={cn(buttonClass({ variant: 'minimal', size: 'xs' }), '-my-[3px] shrink-0')}
                    // Base UI runs the toast's own action handler as well; this one only retires the toast so the action cannot be used twice
                    onClick={() => toastManager.close(t.id)}
                  />
                )}
                <Toast.Close aria-label="Dismiss" className={cn(buttonClass({ variant: 'ghost', size: 'xs', icon: true }), '-my-[3px] shrink-0')}>
                  <X />
                </Toast.Close>
              </Toast.Content>
            </Toast.Root>
          );
        })}
      </Toast.Viewport>
    </Toast.Portal>
  );
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  return (
    <Toast.Provider toastManager={toastManager} limit={4} timeout={4500}>
      {children}
      <Toasts />
    </Toast.Provider>
  );
}
/** Kept for coss parity; anchored toasts are not used in Cortex. */
export function AnchoredToastProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
