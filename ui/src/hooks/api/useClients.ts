import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  Client,
  deleteClient,
  listClients,
  PaginatedClients,
} from "../../services/clients";

export function useClients(page: number, limit: number, q?: string) {
  const [clients, setClients] = useState<Client[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  async function fetch() {
    setLoading(true);
    try {
      const result: PaginatedClients = await listClients(page, limit, q);
      setClients(result.data);
      setTotal(result.data.total);
    } catch {
      toast.error("Erro ao carregar clientes");
    } finally {
      setLoading(false);
    }
  }

  async function removeClient(id: number) {
    try {
      await deleteClient(id);
      toast.success("Cliente excluído com sucesso");
      fetch();
    } catch {
      toast.error("Erro ao excluir cliente");
    }
  }

  useEffect(() => {
    fetch();
  }, [page, q]);

  return { clients, total, loading, fetch, removeClient };
}
