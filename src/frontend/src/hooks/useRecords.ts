import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { ContactInput, RecordInput, SpectacleRecord } from "../types";

const RECORDS_KEY = ["records"] as const;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getActor() {
  const { actor, isFetching } = useActor(
    createActor as Parameters<typeof useActor>[0],
  );
  return {
    actor: actor as {
      getRecords?: () => Promise<SpectacleRecord[]>;
      addRecord?: (i: RecordInput) => Promise<SpectacleRecord>;
      updateRecord?: (id: string, i: RecordInput) => Promise<SpectacleRecord>;
      deleteRecord?: (id: string) => Promise<boolean>;
      searchRecords?: (q: string) => Promise<SpectacleRecord[]>;
      submitContact?: (i: ContactInput) => Promise<boolean>;
    } | null,
    isFetching,
  };
}

export function useRecords() {
  const { actor, isFetching } = getActor();

  return useQuery<SpectacleRecord[]>({
    queryKey: RECORDS_KEY,
    queryFn: async () => {
      if (!actor?.getRecords) return [];
      return actor.getRecords();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useAddRecord() {
  const { actor } = getActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: RecordInput) => {
      if (!actor?.addRecord) throw new Error("Not connected");
      return actor.addRecord(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: RECORDS_KEY });
    },
  });
}

export function useUpdateRecord() {
  const { actor } = getActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, input }: { id: string; input: RecordInput }) => {
      if (!actor?.updateRecord) throw new Error("Not connected");
      return actor.updateRecord(id, input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: RECORDS_KEY });
    },
  });
}

export function useDeleteRecord() {
  const { actor } = getActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor?.deleteRecord) throw new Error("Not connected");
      return actor.deleteRecord(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: RECORDS_KEY });
    },
  });
}

export function useSearchRecords() {
  const { actor } = getActor();

  return useMutation({
    mutationFn: async (query: string) => {
      if (!actor?.searchRecords) return [] as SpectacleRecord[];
      return actor.searchRecords(query);
    },
  });
}

export function useSubmitContact() {
  const { actor } = getActor();

  return useMutation({
    mutationFn: async (input: ContactInput) => {
      if (!actor?.submitContact) throw new Error("Not connected");
      return actor.submitContact(input);
    },
  });
}
