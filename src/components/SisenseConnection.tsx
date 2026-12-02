import type { ReactNode } from 'react';
import {
  type ConnectionInfo,
  SisenseConnection as SharedSisenseConnection,
} from '@/shared/bootstrap';
import { useExportStore } from '@/store/export-store';

/** The shared Sisense connection boundary, wired to this app's store. */
export function SisenseConnection({
  connection,
  children,
}: {
  connection: ConnectionInfo;
  children: ReactNode;
}) {
  const disconnect = useExportStore((s) => s.disconnect);
  return (
    <SharedSisenseConnection connection={connection} onDisconnect={disconnect}>
      {children}
    </SharedSisenseConnection>
  );
}
