import { useMemo } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

import {
  createCourseAction,
  getAllCourseAction,
  getCourseByIdAction,
} from "@/actions/course.action";

export function useGetAllCourse({ params }) {
  const { data, isLoading, isPending, refetch } = useQuery({
    queryKey: ["getAllCourse", params],
    queryFn: () => getAllCourseAction({ params }),
    retry: false,
    staleTime: 300000,
    cacheTime: Infinity,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
    onError: (error) => {
      toast.error("Failed to load courses", {
        description: error.message ?? "Unexpected error occurred!",
      });
    },
  });

  const courses = useMemo(() => {
    return data?.code === 200 ? data?.data : [];
  }, [data]);

  const pagination = useMemo(() => {
    return data?.code === 200 && data.pagination ? data?.pagination : null;
  }, [data]);

  return {
    courses,
    pagination,
    isLoading,
    isPending,
    refetch,
  };
}

// ⬇ 2. GET COURSE BY ID
export function useGetCourseById({ courseId }) {
  const { data, isLoading, isPending, refetch } = useQuery({
    queryKey: ["getCourseById", courseId],
    queryFn: () => getCourseByIdAction({ id: courseId }),
    enabled: !!courseId,
    retry: false,
    staleTime: 300000,
    cacheTime: Infinity,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    onError: (error) => {
      toast.error("Failed to load course detail", {
        description: error.message ?? "Unexpected error occurred!",
      });
    },
  });

  const course = useMemo(() => {
    return data?.code === 200 ? data.data : null;
  }, [data]);

  return {
    course,
    isLoading,
    isPending,
    refetch,
  };
}

export function useCreateCourseMutation({ successAction }) {
  const createCourseMutation = useMutation({
    mutationFn: (data) => createCourseAction({ body: data.payload }),
    onSuccess: (data) => {
      if (data?.code === 201 || data?.code === 200) {
        successAction();
        return data;
      } else {
        toast.error("Course  failed to create!", {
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

  return { createCourseMutation };
}
