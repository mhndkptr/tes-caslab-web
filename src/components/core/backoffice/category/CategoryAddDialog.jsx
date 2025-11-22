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
import { useAddCategoryMutation } from "@/hooks/category.hook";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

export const addCategorySchema = z.object({
  name: z
    .string({
      required_error: "Name is required.",
      invalid_type_error: "Name must be a string.",
    })
    .min(2, { message: "Name must be at least 2 characters long." })
    .max(100, { message: "Name cannot exceed 100 characters." }),
});

export default function CategoryAddDialog({ data, onOpenChange, onSuccess }) {
  const { addCategoryMutation } = useAddCategoryMutation({
    successAction: () => {
      onSuccess();
      addFormConfig.reset();
      onOpenChange();
    },
  });

  const addFormConfig = useForm({
    resolver: zodResolver(addCategorySchema),
    defaultValues: {
      name: "",
    },
  });

  const handleAddSubmit = async (data) => {
    await addCategoryMutation.mutateAsync({
      payload: data,
    });
  };

  const handleClose = () => {
    if (!addCategoryMutation.isPending && !addCategoryMutation.isLoading) {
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
                    placeholder="Enter Category Name"
                    {...field}
                    disabled={addCategoryMutation.isPending}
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
              addCategoryMutation.isPending || addCategoryMutation.isLoading
            }
          >
            Cancel
          </Button>
          <Button
            variant="default"
            type="submit"
            disabled={
              addCategoryMutation.isPending || addCategoryMutation.isLoading
            }
          >
            {addCategoryMutation.isPending ? "Loading..." : "Add"}
          </Button>
        </div>
      </BaseForm>
    </BaseDialog>
  );
}
