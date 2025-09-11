import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import ClientForm, { ClientFormData } from "../../components/ClientForm";
import { createClient } from "../../services/clients";

export default function CreateClientPage() {
  const navigate = useNavigate();

  const handleSubmit = async (data: ClientFormData) => {
    try {
      await createClient(data);
      toast.success("Cliente criado com sucesso");
      navigate("/clients");
    } catch (error: any) {
      const message = error?.response?.data.message ?? "Erro ao criar cliente";
      toast.error(message);
      throw error;
    }
  };

  return (
    <div className="max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">Novo Cliente</h2>
      <ClientForm onSubmit={handleSubmit} />
    </div>
  );
}
