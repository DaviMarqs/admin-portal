import { z } from "zod";
import { useClientForm } from "../hooks/forms/useClientForm";
import { clientSchema } from "../lib/schemas";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export type ClientFormData = z.infer<typeof clientSchema>;

export default function ClientForm({
  defaultValues,
  onSubmit,
  isFromEdit = false,
}: {
  defaultValues?: Partial<ClientFormData>;
  onSubmit: (data: ClientFormData) => void;
  isFromEdit?: boolean;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    fields,
    append,
    remove,
    reset,
  } = useClientForm(defaultValues, isFromEdit);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label>Nome</Label>
          <Input {...register("name")} placeholder="Nome completo" />
          {errors.name && (
            <p className="text-sm text-red-600">{errors.name.message}</p>
          )}
        </div>
        <div>
          <Label>Data de Nascimento</Label>
          <Input {...register("birthDate")} type="date" />
          {errors.birthDate && (
            <p className="text-sm text-red-600">{errors.birthDate.message}</p>
          )}
        </div>
        <div>
          <Label>CPF</Label>
          <Input
            {...register("cpf")}
            maxLength={11}
            onInput={(e) =>
              (e.currentTarget.value = e.currentTarget.value.replace(/\D/g, ""))
            }
            placeholder="Somente números"
          />
          {errors.cpf && (
            <p className="text-sm text-red-600">{errors.cpf.message}</p>
          )}
        </div>
        <div>
          <Label>RG</Label>
          <Input {...register("rg")} placeholder="RG" />
          {errors.rg && (
            <p className="text-sm text-red-600">{errors.rg.message}</p>
          )}
        </div>
        <div>
          <Label>Telefone</Label>
          <Input
            {...register("phone")}
            maxLength={11}
            onInput={(e) =>
              (e.currentTarget.value = e.currentTarget.value.replace(/\D/g, ""))
            }
            placeholder="DDD + número"
          />
          {errors.phone && (
            <p className="text-sm text-red-600">{errors.phone.message}</p>
          )}
        </div>
      </div>

      {!isFromEdit && (
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Endereços</h3>
          {fields.map((field, index) => (
            <div
              key={field.id}
              className="grid gap-3 border rounded-lg p-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              <div className="sm:col-span-2">
                <Label>Rua</Label>
                <Input {...register(`addresses.${index}.street`)} />
              </div>
              <div>
                <Label>Número</Label>
                <Input
                  {...register(`addresses.${index}.number`)}
                  onInput={(e) => {
                    e.currentTarget.value = e.currentTarget.value.replace(
                      /\D/g,
                      ""
                    );
                  }}
                />
              </div>
              <div>
                <Label>Complemento</Label>
                <Input {...register(`addresses.${index}.complement`)} />
              </div>
              <div>
                <Label>Bairro</Label>
                <Input {...register(`addresses.${index}.district`)} />
              </div>
              <div>
                <Label>Cidade</Label>
                <Input {...register(`addresses.${index}.city`)} />
              </div>
              <div>
                <Label>UF</Label>
                <Input
                  {...register(`addresses.${index}.state`)}
                  maxLength={2}
                  onInput={(e) => {
                    e.currentTarget.value = e.currentTarget.value
                      .replace(/[^a-zA-Z]/g, "")
                      .toUpperCase();
                  }}
                />
              </div>
              <div>
                <Label>CEP</Label>
                <Input
                  {...register(`addresses.${index}.zipCode`)}
                  maxLength={8}
                  onInput={(e) => {
                    e.currentTarget.value = e.currentTarget.value.replace(
                      /\D/g,
                      ""
                    );
                  }}
                />
              </div>

              <Button
                type="button"
                variant="destructive"
                onClick={() => remove(index)}
                className="sm:col-span-2"
              >
                Remover Endereço
              </Button>
            </div>
          ))}

          <Button
            type="button"
            variant="secondary"
            onClick={() =>
              append({
                street: "",
                number: "",
                district: "",
                city: "",
                state: "",
                zipCode: "",
              })
            }
          >
            + Adicionar Endereço
          </Button>
        </div>
      )}

      <Button type="submit" className="w-full">
        Salvar Cliente
      </Button>
    </form>
  );
}
