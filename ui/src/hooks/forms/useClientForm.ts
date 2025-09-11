import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { clientSchema, clientWithoutAddressSchema } from "../../lib/schemas";

export function useClientForm(defaultValues?: any, isFromEdit = false) {
  const form = useForm({
    defaultValues: defaultValues || { addresses: [] },
    resolver: zodResolver(
      isFromEdit ? clientWithoutAddressSchema : clientSchema
    ),
  });

  const fieldArray = useFieldArray({
    control: form.control,
    name: "addresses",
  });

  useEffect(() => {
    if (defaultValues) {
      form.reset(
        isFromEdit
          ? { ...defaultValues }
          : { ...defaultValues, addresses: defaultValues.addresses ?? [] }
      );
    }
  }, [defaultValues, isFromEdit, form]);

  return { ...form, ...fieldArray };
}
