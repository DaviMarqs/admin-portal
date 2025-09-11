import { zodResolver } from "@hookform/resolvers/zod";
import { Pencil as PencilIcon, Trash as TrashIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "../../components/ui/button";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog";
import { Input } from "../../components/ui/input";
import { addressSchema } from "../../lib/schemas";
import {
  addAddress,
  Address,
  deleteAddress,
  listAddresses,
  updateAddress,
} from "../../services/clients";

export type AddressFormData = z.infer<typeof addressSchema>;

export default function AddressesPage() {
  const { id } = useParams<{ id: string }>();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const [addressIdToDelete, setAddressIdToDelete] = useState<number | null>(
    null
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      street: "",
      number: "",
      complement: "",
      district: "",
      city: "",
      state: "",
      zipCode: "",
    },
  });

  async function fetchAddresses() {
    setLoading(true);
    try {
      const data = await listAddresses(Number(id));
      setAddresses(data);
    } catch {
      toast.error("Erro ao carregar endereços");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (id) fetchAddresses();
  }, [id]);

  const onSubmit = async (data: AddressFormData) => {
    try {
      if (!id) return;
      if (editingId === null) {
        await addAddress(Number(id), data);
        toast.success("Endereço adicionado");
      } else {
        await updateAddress(Number(id), editingId, data);
        toast.success("Endereço atualizado");
      }
      fetchAddresses();
      reset();
      setEditingId(null);
    } catch {
      toast.error("Erro ao salvar endereço");
    }
  };

  const handleEdit = (addr: Address) => {
    setEditingId(addr.id);
    reset({
      street: addr.street ?? "",
      number: addr.number ?? "",
      complement: addr.complement ?? "",
      district: addr.district ?? "",
      city: addr.city ?? "",
      state: addr.state ?? "",
      zipCode: addr.zipCode ?? "",
    });
  };

  const handleDeleteClick = (id: number) => {
    setAddressIdToDelete(id);
    setOpen(true);
  };

  const handleDelete = async (addressId: number) => {
    if (!id) return;
    try {
      await deleteAddress(Number(id), addressId);
      toast.success("Endereço removido");
      fetchAddresses();
    } catch {
      toast.error("Erro ao remover endereço");
    }
  };

  const handleCancelEdit = () => {
    reset();
    setEditingId(null);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold">Endereços</h2>
      <div className="p-4 bg-white dark:bg-gray-800 rounded-md shadow">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div className="col-span-2">
            <label className="block text-sm font-medium mb-1" htmlFor="street">
              Rua
            </label>
            <Input
              id="street"
              type="text"
              {...register("street")}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
            {errors.street && (
              <p className="mt-1 text-sm text-red-600">
                {errors.street.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="number">
              Número
            </label>
            <Input
              id="number"
              type="text"
              {...register("number")}
              onInput={(e) => {
                e.currentTarget.value = e.currentTarget.value.replace(
                  /\D/g,
                  ""
                );
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
            {errors.number && (
              <p className="mt-1 text-sm text-red-600">
                {errors.number.message}
              </p>
            )}
          </div>

          <div>
            <label
              className="block text-sm font-medium mb-1"
              htmlFor="complement"
            >
              Complemento
            </label>
            <Input
              id="complement"
              type="text"
              {...register("complement")}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
            {errors.complement && (
              <p className="mt-1 text-sm text-red-600">
                {errors.complement.message}
              </p>
            )}
          </div>

          <div>
            <label
              className="block text-sm font-medium mb-1"
              htmlFor="district"
            >
              Bairro
            </label>
            <Input
              id="district"
              type="text"
              {...register("district")}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
            {errors.district && (
              <p className="mt-1 text-sm text-red-600">
                {errors.district.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="city">
              Cidade
            </label>
            <Input
              id="city"
              type="text"
              {...register("city")}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
            {errors.city && (
              <p className="mt-1 text-sm text-red-600">{errors.city.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="state">
              Estado
            </label>
            <Input
              id="state"
              type="text"
              {...register("state")}
              maxLength={2}
              onInput={(e) => {
                e.currentTarget.value = e.currentTarget.value
                  .replace(/[^a-zA-Z]/g, "")
                  .toUpperCase();
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
            {errors.state && (
              <p className="mt-1 text-sm text-red-600">
                {errors.state.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="zipCode">
              CEP
            </label>
            <Input
              id="zipCode"
              type="text"
              {...register("zipCode")}
              maxLength={8}
              onInput={(e) => {
                e.currentTarget.value = e.currentTarget.value.replace(
                  /\D/g,
                  ""
                );
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
            {errors.zipCode && (
              <p className="mt-1 text-sm text-red-600">
                {errors.zipCode.message}
              </p>
            )}
          </div>

          <div className="flex items-end">
            <Button
              type="submit"
              className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-md"
              disabled={isSubmitting}
            >
              {editingId === null ? "Adicionar" : "Salvar"}
            </Button>
            {editingId !== null && (
              <Button
                type="button"
                className="ml-2 px-4 py-2 bg-gray-300 text-gray-900 rounded-md"
                onClick={handleCancelEdit}
              >
                Cancelar
              </Button>
            )}
          </div>
        </form>
      </div>

      <div className="overflow-x-auto bg-white rounded-md shadow">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold">Rua</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                Número
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                Complemento
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                Bairro
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                Cidade
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                Estado
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold">CEP</th>
              <th className="px-4 py-3 text-right text-sm font-semibold">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {loading ? (
              <tr>
                <td colSpan={8} className="px-4 py-6 text-center">
                  Carregando...
                </td>
              </tr>
            ) : addresses.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-6 text-center">
                  Nenhum endereço encontrado.
                </td>
              </tr>
            ) : (
              addresses.data.map((addr) => (
                <tr key={addr.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 whitespace-nowrap">{addr.street}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{addr.number}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {addr.complement ?? "-"}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {addr.district}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">{addr.city}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{addr.state}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {addr.zipCode}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex justify-end gap-2">
                      <Button
                        onClick={() => handleEdit(addr)}
                        className="p-2 rounded-md hover:bg-gray-200"
                        title="Editar"
                      >
                        <PencilIcon className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => handleDeleteClick(addr.id)}
                        className="p-2 rounded-md hover:bg-red-200"
                        title="Excluir"
                      >
                        <TrashIcon className="w-4 h-4 text-red-500" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        open={open}
        title="Confirmar exclusão"
        description="Tem certeza que deseja excluir este endereço?"
        onClose={() => setOpen(false)}
        onConfirm={() => {
          if (addressIdToDelete !== null) {
            handleDelete(addressIdToDelete);
            setAddressIdToDelete(null);
          }
          setOpen(false);
        }}
      />
    </div>
  );
}
