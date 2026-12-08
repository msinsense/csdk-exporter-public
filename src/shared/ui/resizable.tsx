import { cn } from 'cn';
import { GripVertical } from 'lucide-react';
import * as ResizablePrimitive from 'react-resizable-panels';

function ResizablePanelGroup({ className, ...props }: ResizablePrimitive.GroupProps) {
  return (
    <ResizablePrimitive.Group
      data-slot="resizable-panel-group"
      className={cn('flex h-full w-full', className)}
      {...props}
    />
  );
}

function ResizablePanel(props: ResizablePrimitive.PanelProps) {
  return <ResizablePrimitive.Panel data-slot="resizable-panel" {...props} />;
}

function ResizableHandle({
  withHandle,
  className,
  ...props
}: ResizablePrimitive.SeparatorProps & { withHandle?: boolean }) {
  return (
    <ResizablePrimitive.Separator
      data-slot="resizable-handle"
      className={cn(
        'group/handle relative flex w-4 shrink-0 items-center justify-center outline-none',
        className,
      )}
      {...props}
    >
      <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-transparent transition-colors group-hover/handle:bg-border group-focus-visible/handle:bg-ring" />
      {withHandle && (
        <div className="z-10 flex h-6 w-3 items-center justify-center rounded-sm border bg-background text-muted-foreground transition-colors group-hover/handle:text-foreground group-focus-visible/handle:border-ring">
          <GripVertical className="size-2.5" aria-hidden="true" />
        </div>
      )}
    </ResizablePrimitive.Separator>
  );
}

export { useDefaultLayout } from 'react-resizable-panels';
export { ResizableHandle, ResizablePanel, ResizablePanelGroup };
