import BaseAlert from "@/components/_shared/BaseAlert";
import BaseDialog from "@/components/_shared/BaseDialog";
import { Button } from "@/components/ui/button";
import { useDeleteCategoryMutation } from "@/hooks/category.hook";
import { useEffect, useState } from "react";

export default function CategoryDeleteDialog({
  data,
  onOpenChange,
  onSuccess,
}) {
  const [category, setCategory] = useState(data?.data || null);
  const { deleteCategoryMutation } = useDeleteCategoryMutation({
    successAction: () => {
      onSuccess();
      onOpenChange();
    },
  });

  const handleDeleteSubmit = async () => {
    await deleteCategoryMutation.mutateAsync({
      CategoryId: category?.id,
    });
  };

  useEffect(() => {
    setCategory(data?.data);
  }, [data]);

  const handleClose = () => {
    if (
      !deleteCategoryMutation.isPending ||
      !deleteCategoryMutation.isLoading
    ) {
      onOpenChange();
    }
  };

  return (
    <BaseDialog
      dialogTitle={`Delete Category`}
      open={data.status}
      onOpenChange={handleClose}
      contentWrapperClassName="space-y-3"
    >
      <BaseAlert
        type="danger"
        title={`Delete Confirmation`}
        descriptionPoints={[
          `Category "${category?.title}" will be deleted from the system.`,
        ]}
      />

      <div className="flex w-full justify-end gap-3 md:mt-2">
        <Button
          variant="outline"
          onClick={handleClose}
          type="button"
          disabled={
            deleteCategoryMutation.isLoading || deleteCategoryMutation.isPending
          }
        >
          Cancel
        </Button>
        <Button
          variant="default"
          type="button"
          onClick={handleDeleteSubmit}
          disabled={
            deleteCategoryMutation.isPending || deleteCategoryMutation.isLoading
          }
        >
          {deleteCategoryMutation.isPending ? "Loading..." : `Delete`}
        </Button>
      </div>
    </BaseDialog>
  );
}
