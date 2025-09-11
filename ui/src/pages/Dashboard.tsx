import {
  MapPin as MapPinIcon,
  Pencil as PencilIcon,
  Plus as PlusIcon,
  Trash as TrashIcon,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Pagination from "../components/Pagination";
import { Button } from "../components/ui/button";
import { ConfirmDialog } from "../components/ui/ConfirmDialog";
import { Input } from "../components/ui/input";
import { useClients } from "../hooks/api/useClients";
import { useDebounce } from "../hooks/debounce/useDebounce";

export default function DashboardPage() {
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const limit = 10;
  const [q, setQ] = useState("");
  const debouncedQ = useDebounce(q, 500);

  const { clients, total, loading, removeClient } = useClients(
    page,
    limit,
    debouncedQ
  );

  const [open, setOpen] = useState(false);
  const [clientIdToDelete, setClientIdToDelete] = useState<number | null>(null);

  const handleDeleteClick = (id: number) => {
    setClientIdToDelete(id);
    setOpen(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-2xl font-bold">Clientes</h2>
        <Button
          onClick={() => navigate("/clients/new")}
          className="inline-flex items-center gap-1 px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-dark rounded-md"
        >
          <PlusIcon className="w-4 h-4" /> Novo Cliente
        </Button>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <Input
          type="text"
          placeholder="Buscar por nome..."
          value={q}
          onChange={(e) => {
            setPage(1);
            setQ(e.target.value);
          }}
          className="w-full sm:max-w-xs px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-md shadow">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                Nome
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold">CPF</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                Telefone
              </th>
              <th className="px-4 py-3 text-right text-sm font-semibold">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {loading ? (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center">
                  Carregando...
                </td>
              </tr>
            ) : clients.length === 0 || clients?.items.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center">
                  Nenhum cliente encontrado.
                </td>
              </tr>
            ) : (
              clients?.items.map((client) => (
                <tr
                  key={client.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <td className="px-4 py-3 whitespace-nowrap">{client.name}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {client.cpf ?? "-"}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {client.phone ?? "-"}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex justify-end gap-2">
                      <Button
                        onClick={() => navigate(`/clients/${client.id}/edit`)}
                        className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600"
                        title="Editar"
                      >
                        <PencilIcon className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() =>
                          navigate(`/clients/${client.id}/addresses`)
                        }
                        className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600"
                        title="Endereços"
                      >
                        <MapPinIcon className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => handleDeleteClick(client.id)}
                        className="p-2 rounded-md hover:bg-red-200 dark:hover:bg-red-600"
                        title="Excluir"
                      >
                        <TrashIcon className="w-4 h-4 text-red-500 dark:text-red-300" />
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
        title="Confirmar Exclusão"
        message="Tem certeza que deseja excluir este cliente? Esta ação não pode ser desfeita."
        onConfirm={() => {
          if (clientIdToDelete !== null) {
            handleDelete(clientIdToDelete);
            setClientIdToDelete(null);
          }
          setOpen(false);
        }}
        onCancel={() => {
          setClientIdToDelete(null);
          setOpen(false);
        }}
      />
      <Pagination
        page={page}
        limit={limit}
        total={total}
        onPageChange={(p) => setPage(p)}
      />
    </div>
  );
}
