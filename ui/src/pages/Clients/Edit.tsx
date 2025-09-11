import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import ClientForm, { ClientFormData } from "../../components/ClientForm";
import { Client, getClient, updateClient } from "../../services/clients";

export default function EditClientPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [client, setClient] = useState<Client | null>(null);

  useEffect(() => {
    if (id) {
      (async () => {
        try {
          const response = await getClient(Number(id));
          setClient(response.data);
        } catch {
          toast.error("Erro ao carregar cliente");
        }
      })();
    }
  }, [id]);

  const handleSubmit = async (data: ClientFormData) => {
    try {
      await updateClient(Number(id), data);
      toast.success("Cliente atualizado com sucesso!");
      navigate("/clients");
    } catch {
      toast.error("Erro ao atualizar cliente");
    }
  };

  if (!client) return <p>Carregando...</p>;

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Editar Cliente</h1>
      <ClientForm
        defaultValues={client}
        onSubmit={handleSubmit}
        isFromEdit={true}
      />
    </div>
  );
}
