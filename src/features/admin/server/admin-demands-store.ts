import type {
  AdminDemand,
  AdminDemandStatus,
} from "@/features/admin/admin-demand.types";
import {
  removeDemand,
  updateDemandStatus,
} from "@/features/admin/lib/admin-demand-mutations";
import { mockDemands } from "@/features/admin/mock-demands";

const globalForAdminDemands = globalThis as typeof globalThis & {
  __adminDemandsStore?: AdminDemand[];
};

function getAdminDemandsStore(): AdminDemand[] {
  if (!globalForAdminDemands.__adminDemandsStore) {
    globalForAdminDemands.__adminDemandsStore = mockDemands.map((demand) => ({
      ...demand,
    }));
  }

  return globalForAdminDemands.__adminDemandsStore;
}

export function listAdminDemands(): AdminDemand[] {
  return getAdminDemandsStore().map((demand) => ({ ...demand }));
}

export function updateAdminDemandStatus(
  demandId: string,
  status: AdminDemandStatus,
): AdminDemand | null {
  const store = getAdminDemandsStore();
  const exists = store.some((demand) => demand.id === demandId);

  if (!exists) {
    return null;
  }

  const nextStore = updateDemandStatus(store, demandId, status);
  globalForAdminDemands.__adminDemandsStore = nextStore;

  const updatedDemand = nextStore.find((demand) => demand.id === demandId);
  return updatedDemand ? { ...updatedDemand } : null;
}

export function deleteAdminDemand(demandId: string): boolean {
  const store = getAdminDemandsStore();
  const nextStore = removeDemand(store, demandId);

  if (nextStore.length === store.length) {
    return false;
  }

  globalForAdminDemands.__adminDemandsStore = nextStore;
  return true;
}
