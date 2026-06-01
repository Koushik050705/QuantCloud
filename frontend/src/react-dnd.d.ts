declare module 'react-dnd' {
  import * as React from 'react';
  
  export type DragSourceMonitor = any;
  export type DropTargetMonitor = any;
  export type ConnectDragSource = (el: HTMLElement | null) => void;
  export type ConnectDropTarget = (el: HTMLElement | null) => void;

  export function useDrag(spec: any): [any, any];
  export function useDrop(spec: any): [any, any];
  export function DndProvider(props: any): JSX.Element;
}
