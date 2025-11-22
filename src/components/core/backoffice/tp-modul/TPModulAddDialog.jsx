import BaseDialog from "@/components/_shared/BaseDialog";
import BaseForm from "@/components/_shared/BaseForm";
import BaseSelect from "@/components/_shared/BaseSelect";
import { Button } from "@/components/ui/button";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useCreateTpModulMutation } from "@/hooks/tp-modul.hook";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

export const addTpModulSchema = z.object({
  title: z.string().min(3),
  subtitle: z.string().min(3),
  description: z.string().min(3),
  status: z.string().min(3),
  deadline: z.string().min(3),
});

export default function TPModulAddDialog({ data, onOpenChange, onSuccess }) {
  const { createTpModulMutation } = useCreateTpModulMutation({
    successAction: () => {
      onSuccess();
      addFormConfig.reset();
      onOpenChange();
    },
  });

  const addFormConfig = useForm({
    resolver: zodResolver(addTpModulSchema),
    defaultValues: {
      title: "",
      subtitle: "",
      description: "",
      status: "",
      deadline: "",
    },
  });

  const handleAddSubmit = async (data) => {
    await createTpModulMutation.mutateAsync({
      payload: data,
    });
  };

  const handleClose = () => {
    if (!createTpModulMutation.isPending && !createTpModulMutation.isLoading) {
      addFormConfig.reset();
      onOpenChange();
    }
  };

  return (
    <BaseDialog
      dialogTitle="Add Tp Modul"
      dialogSubtitle="Please fill in the form below to add a new Tp Modul."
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
                    placeholder="Enter title"
                    {...field}
                    disabled={createTpModulMutation.isPending}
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
            name="subtitle"
            render={({ field }) => (
              <FormItem className={"flex flex-col"}>
                <FormLabel>
                  <p className="text-foreground text-sm font-medium md:text-base">
                    Subtitle
                  </p>
                </FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Enter subtitle"
                    {...field}
                    disabled={createTpModulMutation.isPending}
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
                    disabled={createTpModulMutation.isPending}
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
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  <p className="text-foreground text-sm font-medium md:text-base">
                    Status
                  </p>
                </FormLabel>
                <FormControl>
                  <BaseSelect
                    options={[
                      {
                        value: "PUBLISH",
                        label: "Publish",
                      },
                      {
                        value: "DRAFT",
                        label: "Draft",
                      },
                    ]}
                    disabled={
                      createTpModulMutation.isPending ||
                      createTpModulMutation.isLoading
                    }
                    placeholder="Select status"
                    field={{ ...field }}
                    defaultValue={field.value}
                    onValueChange={field.onChange}
                    className="focus:border-ring focus:ring-ring/50 h-max! border-[#ADADAD] placeholder-[#808080] focus:ring-[3px] [&_div_p]:!text-sm"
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
            name="deadline"
            render={({ field }) => (
              <FormItem className={"flex flex-col"}>
                <FormLabel>
                  <p className="text-foreground text-sm font-medium md:text-base">
                    Deadline
                  </p>
                </FormLabel>
                <FormControl>
                  <Input
                    type="date"
                    placeholder="Enter date"
                    {...field}
                    disabled={createTpModulMutation.isPending}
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
              createTpModulMutation.isPending || createTpModulMutation.isLoading
            }
          >
            Cancel
          </Button>
          <Button
            variant="default"
            type="submit"
            disabled={
              createTpModulMutation.isPending || createTpModulMutation.isLoading
            }
          >
            {createTpModulMutation.isPending ? "Loading..." : "Add"}
          </Button>
        </div>
      </BaseForm>
    </BaseDialog>
  );
}
