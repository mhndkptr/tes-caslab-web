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
import { useEditCategoryMutation } from "@/hooks/category.hook";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

export const editCategorySchema = z.object({
  name: z
    .string({
      required_error: "Title is required.",
      invalid_type_error: "Title must be a string.",
    })
    .min(2, { message: "Title must be at least 2 characters long." })
    .max(100, { message: "Title cannot exceed 100 characters." }),
});

export default function CategoryEditDialog({ data, onOpenChange, onSuccess }) {
  const { editCategoryMutation } = useEditCategoryMutation({
    successAction: () => {
      onSuccess();
      editFormConfig.reset();
      onOpenChange();
    },
  });

  const editFormConfig = useForm({
    resolver: zodResolver(editCategorySchema),
    defaultValues: {
      name: "",
    },
  });

  const handleEditSubmit = async (formData) => {
    await editCategoryMutation.mutateAsync({
      categoryId: data?.data?.id,
      payload: formData,
    });
  };

  const handleClose = () => {
    if (!editCategoryMutation.isPending && !editCategoryMutation.isLoading) {
      editFormConfig.reset();
      onOpenChange();
    }
  };

  useEffect(() => {
    if (data?.data) {
      editFormConfig.setValue("name", data?.data?.name || "");
    }
  }, [data]);

  return (
    <BaseDialog
      dialogTitle="Edit Category"
      dialogSubtitle="Please fill in the form below to edit the Category."
      open={data.status}
      onOpenChange={handleClose}
      contentWrapperClassName="space-y-3"
    >
      <BaseForm
        formConfig={editFormConfig}
        onSubmit={handleEditSubmit}
        className="flex flex-col gap-3"
      >
        <div>
          <FormField
            control={editFormConfig.control}
            name="name"
            render={({ field }) => (
              <FormItem className={"flex flex-col"}>
                <FormLabel>
                  <p className="text-foreground text-sm font-medium md:text-base">
                    Name
                  </p>
                </FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Enter Category name"
                    {...field}
                    disabled={editCategoryMutation.isPending}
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
              editCategoryMutation.isPending || editCategoryMutation.isLoading
            }
          >
            Cancel
          </Button>
          <Button
            variant="default"
            type="submit"
            disabled={
              editCategoryMutation.isPending || editCategoryMutation.isLoading
            }
          >
            {editCategoryMutation.isPending ? "Loading..." : "Save"}
          </Button>
        </div>
      </BaseForm>
    </BaseDialog>
  );
}
