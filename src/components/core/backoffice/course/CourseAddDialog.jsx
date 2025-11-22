import BaseDialog from "@/components/_shared/BaseDialog";
import BaseForm from "@/components/_shared/BaseForm";
import { Button } from "@/components/ui/button";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useCreateCourseMutation } from "@/hooks/course.hook";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

export const addCategorySchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  code: z.string().min(1),
  content: z.string().min(1),
});

export default function CourseAddDialog({ data, onOpenChange, onSuccess }) {
  const { createCourseMutation } = useCreateCourseMutation({
    successAction: () => {
      onSuccess();
      addFormConfig.reset();
      onOpenChange();
    },
  });

  const addFormConfig = useForm({
    resolver: zodResolver(addCategorySchema),
    defaultValues: {
      title: "",
      description: "",
      code: "",
      content: "",
    },
  });

  const handleAddSubmit = async (data) => {
    await createCourseMutation.mutateAsync({
      payload: data,
    });
  };

  const handleClose = () => {
    if (!createCourseMutation.isPending && !createCourseMutation.isLoading) {
      addFormConfig.reset();
      onOpenChange();
    }
  };

  return (
    <BaseDialog
      dialogTitle="Add Category"
      dialogSubtitle="Please fill in the form below to add a new Category."
      open={data.status}
      onOpenChange={handleClose}
      contentWrapperClassName="space-y-3"
    >
      <BaseForm
        formConfig={addFormConfig}
        onSubmit={handleAddSubmit}
        className="flex flex-col gap-3"
      >
        <div>
          <FormField
            control={addFormConfig.control}
            name="code"
            render={({ field }) => (
              <FormItem className={"flex flex-col"}>
                <FormLabel>
                  <p className="text-foreground text-sm font-medium md:text-base">
                    Code
                  </p>
                </FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Enter code"
                    {...field}
                    disabled={createCourseMutation.isPending}
                    className={"text-sm"}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div>
          <FormField
            control={addFormConfig.control}
            name="title"
            render={({ field }) => (
              <FormItem className={"flex flex-col"}>
                <FormLabel>
                  <p className="text-foreground text-sm font-medium md:text-base">
                    Title
                  </p>
                </FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Enter Title"
                    {...field}
                    disabled={createCourseMutation.isPending}
                    className={"text-sm"}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div>
          <FormField
            control={addFormConfig.control}
            name="description"
            render={({ field }) => (
              <FormItem className={"flex flex-col"}>
                <FormLabel>
                  <p className="text-foreground text-sm font-medium md:text-base">
                    Description
                  </p>
                </FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Enter description"
                    {...field}
                    disabled={createCourseMutation.isPending}
                    className={"text-sm"}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div>
          <FormField
            control={addFormConfig.control}
            name="content"
            render={({ field }) => (
              <FormItem className={"flex flex-col"}>
                <FormLabel>
                  <p className="text-foreground text-sm font-medium md:text-base">
                    Content
                  </p>
                </FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Enter Content"
                    {...field}
                    disabled={createCourseMutation.isPending}
                    className={"text-sm"}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex w-full justify-end gap-3 md:mt-2">
          <Button
            variant="outline"
            onClick={handleClose}
            type="button"
            disabled={
              createCourseMutation.isPending || createCourseMutation.isLoading
            }
          >
            Cancel
          </Button>
          <Button
            variant="default"
            type="submit"
            disabled={
              createCourseMutation.isPending || createCourseMutation.isLoading
            }
          >
            {createCourseMutation.isPending ? "Loading..." : "Add"}
          </Button>
        </div>
      </BaseForm>
    </BaseDialog>
  );
}
