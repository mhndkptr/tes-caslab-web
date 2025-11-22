import { useMemo } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

import { getAllTpModul } from "@/actions/tp-modul.action";
import { createTpModul } from "@/actions/tp-modul.action";

export function useGetAllTpModul({ params }) {
  const { data, isLoading, isPending, refetch } = useQuery({
    queryKey: ["getAllTpModul", params],
    queryFn: () => getAllTpModul({ params }),
    retry: false,
    staleTime: 300000,
    cacheTime: Infinity,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
    onError: (error) => {
      toast.error("Failed to load tp moduls", {
        description: error.message ?? "Unexpected error occurred!",
      });
    },
  });

  const tpModuls = useMemo(() => {
    return data?.code === 200 ? data?.data : [];
  }, [data]);

  const pagination = useMemo(() => {
    return data?.code === 200 && data.pagination ? data?.pagination : null;
  }, [data]);

  return {
    tpModuls,
    pagination,
    isLoading,
    isPending,
    refetch,
  };
}

export function useCreateTpModulMutation({ successAction }) {
  const createTpModulMutation = useMutation({
    mutationFn: (data) => createTpModul({ body: data.payload }),
    onSuccess: (data) => {
      if (data?.code === 201 || data?.code === 200) {
        successAction();
        return data;
      } else {
        toast.error("Modul  failed to create!", {
          description: data?.message
            ? data.message
            : "Unexpected error occurred",
        });
      }
    },
    onError: (error) => {
      toast.error("Something went wrong!", {
        description: error?.message
          ? error.message
          : "Unexpected error occurred",
      });
    },
  });

  return { createTpModulMutation };
}
