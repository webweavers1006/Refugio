"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useTransition, useEffect } from "react";
import { toast } from "sonner";
import { geographySchema } from "../schemas/geography.schema";
import { saveStateAction } from "../actions/geography.write.action";
import { getGeographyFormConfig, getGeographyDefaultValues } from "../config/geography.form.config";

export function useGeographyForm({ defaultValues: item, onSuccess }) {
  const [isPending, startTransition] = useTransition();

  const form = useForm({
    resolver: zodResolver(geographySchema),
    defaultValues: getGeographyDefaultValues(item),
  });

  const formConfig = useMemo(() => getGeographyFormConfig(), []);

  useEffect(() => {
    form.reset(getGeographyDefaultValues(item));
  }, [item, form]);

  const onSubmit = (data) => {
    startTransition(async () => {
      const result = await saveStateAction(data);

      if (result.success) {
        toast.success(result.message);
        onSuccess?.();
      } else {
        if (result.details) {
          Object.entries(result.details).forEach(([field, messages]) => {
            form.setError(field, { type: "server", message: messages[0] });
          });
        } else {
          toast.error(result.error || "Error al guardar");
        }
      }
    });
  };

  return {
    form,
    formConfig,
    isPending,
    onSubmit: form.handleSubmit(onSubmit)
  };
}
