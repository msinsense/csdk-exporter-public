import { ConnectionForm as SharedConnectionForm } from '@/shared/bootstrap';
import { useExportStore } from '@/store/export-store';

/** The shared connection form, wired to this app's store. */
export function ConnectionForm() {
  const connect = useExportStore((s) => s.connect);
  const prefill = useExportStore((s) => s.connectionPrefill);
  return <SharedConnectionForm prefill={prefill} onConnect={connect} />;
}
