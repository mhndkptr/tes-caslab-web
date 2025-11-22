import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo } from "react";
import { toast } from "sonner";
import {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} from "@/actions/category.action";

export function useGetAllCategory({ params }) {
  const { data, isLoading, isPending, refetch } = useQuery({
    queryKey: ["getCategories", params],
    queryFn: () => getAllCategories({ params }),
    retry: false,
    staleTime: 300000, // 5 menit
    cacheTime: Infinity, // Cache tidak akan dihapus
    refetchOnMount: false, // Tidak refetch saat komponen di-mount ulang
    refetchOnWindowFocus: false, // Tidak refetch saat fokus kembali ke tab
    onError: (error) => {
      toast.error("Something went wrong!", {
        description: error.message
          ? error.message
          : "Unexpected error occurred!",
      });
    },
  });
  const categories = useMemo(() => {
    return data?.code === 200 ? data.data : [];
  }, [data]);
  const pagination = useMemo(() => {
    return data?.code === 200 ? data.pagination : null;
  }, [data]);
  return {
    categories,
    pagination,
    isLoading,
    isPending,
    refetch,
  };
}

export function useAddCategoryMutation({ successAction }) {
  const queryClient = useQueryClient();
  const addCategoryMutation = useMutation({
    mutationFn: (data) => createCategory({ body: data.payload }),
    onSuccess: (data) => {
      if (data?.code === 201) {
        successAction();
        toast.success(data?.message);
        queryClient.invalidateQueries({
          queryKey: ["getAllCategories"],
        });
      } else {
        toast.error(" Category failed to create!", {
          description: data?.message
            ? data.message
            : "Unexpected error occurred",
        });
      }
    },
    onError: (error) => {
      toast.error("Something went wrong!", {
        description: error.message
          ? error.message
          : "Unexpected error occurred",
      });
    },
  });
  return { addCategoryMutation };
}

export function useEditCategoryMutation({ successAction }) {
  const queryClient = useQueryClient();
  const editCategoryMutation = useMutation({
    mutationFn: (data) =>
      updateCategory({
        body: data.payload,
        id: data.categoryId,
      }),
    onSuccess: (data) => {
      if (data?.code === 200) {
        successAction();
        toast.success(data?.message);
        queryClient.invalidateQueries({
          queryKey: ["getAllCategories"],
        });
      } else {
        toast.error(" Category failed to update!", {
          description: data?.message
            ? data.message
            : "Unexpected error occurred",
        });
      }
    },
    onError: (error) => {
      toast.error("Something went wrong!", {
        description: error.message
          ? error.message
          : "Unexpected error occurred",
      });
    },
  });
  return { editCategoryMutation };
}

export function useDeleteCategoryMutation({ successAction }) {
  const queryClient = useQueryClient();
  const deleteCategoryMutation = useMutation({
    mutationFn: ({ categoryId }) => deleteCategory({ id: categoryId }),
    onSuccess: (data) => {
      if (data?.code === 200) {
        successAction();
        toast.success(data?.message);
        queryClient.invalidateQueries({
          queryKey: ["getAllCategories"],
        });
      } else {
        toast.error("Category failed to delete!", {
          description: data?.message
            ? data.message
            : "Unexpected error occurred",
        });
      }
    },
    onError: (error) => {
      toast.error("Something went wrong!", {
        description: error.message
          ? error.message
          : "Unexpected error occurred",
      });
    },
  });
  return { deleteCategoryMutation };
}
