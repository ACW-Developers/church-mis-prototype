import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import {
  addRecord,
  createEmptyChurchStore,
  deleteRecord as removeRecord,
  updateRecord as applyRecordUpdate,
  type ChurchRecord,
  type ChurchStore,
  type RecordModule,
} from "@/lib/church-data";

type ChurchStoreContextValue = {
  store: ChurchStore;
  createRecord: (module: RecordModule, fields: Record<string, string>) => void;
  updateRecord: (module: RecordModule, id: string, fields: Record<string, string>) => void;
  deleteRecord: (module: RecordModule, id: string) => void;
};

const ChurchStoreContext = createContext<ChurchStoreContextValue | null>(null);

export function ChurchStoreProvider({ children }: { children: ReactNode }) {
  const [store, setStore] = useState(createEmptyChurchStore);

  const createRecord = useCallback((module: RecordModule, fields: Record<string, string>) => {
    const record: ChurchRecord = {
      id: globalThis.crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      fields,
    };
    setStore((current) => addRecord(current, module, record));
  }, []);

  const updateRecord = useCallback(
    (module: RecordModule, id: string, fields: Record<string, string>) => {
      setStore((current) => applyRecordUpdate(current, module, id, fields));
    },
    [],
  );

  const deleteRecord = useCallback((module: RecordModule, id: string) => {
    setStore((current) => removeRecord(current, module, id));
  }, []);

  const value = useMemo(
    () => ({ store, createRecord, updateRecord, deleteRecord }),
    [store, createRecord, updateRecord, deleteRecord],
  );

  return <ChurchStoreContext.Provider value={value}>{children}</ChurchStoreContext.Provider>;
}

export function useChurchStore() {
  const context = useContext(ChurchStoreContext);
  if (!context) {
    throw new Error("useChurchStore must be used within a ChurchStoreProvider");
  }
  return context;
}
