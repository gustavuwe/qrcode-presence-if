import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";

interface QRCodeInfo {
  id: string;
  turma: string;
  descricaoAulas: string;
  data: string;
  professor: string;
  totalPresencas: number;
}

export function AttendancePage() {
  const { qrcodeId } = useParams<{ qrcodeId: string }>();
  const navigate = useNavigate();
  const [qrCodeInfo, setQrCodeInfo] = useState<QRCodeInfo | null>(null);
  const [matricula, setMatricula] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    fetchQRCodeInfo();
  }, [qrcodeId]);

  const fetchQRCodeInfo = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch(
        `http://localhost:3000/api/attendance/qrcode/${qrcodeId}`
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Erro ao carregar informações");
      }

      const data = await response.json();
      setQrCodeInfo(data.qrCode);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao carregar QR Code");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch(
        `http://localhost:3000/api/attendance/qrcode/${qrcodeId}/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ matricula }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Erro ao registrar presença");
      }

      setSuccess(true);
      setSuccessMessage(data.message);
      setMatricula("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao registrar presença");
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error && !qrCodeInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <Card className="w-full max-w-md mx-4">
          <CardHeader>
            <div className="flex items-center justify-center mb-4">
              <XCircle className="h-16 w-16 text-destructive" />
            </div>
            <CardTitle className="text-center">Erro</CardTitle>
            <CardDescription className="text-center">{error}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              onClick={() => navigate("/")}
              variant="outline"
              className="w-full"
            >
              Voltar para o início
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <Card className="w-full max-w-md mx-4">
          <CardHeader>
            <div className="flex items-center justify-center mb-4">
              <CheckCircle2 className="h-16 w-16 text-green-500" />
            </div>
            <CardTitle className="text-center text-2xl">Sucesso!</CardTitle>
            <CardDescription className="text-center text-base">
              {successMessage}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-muted p-4 rounded-lg space-y-2">
              <p className="text-sm">
                <strong>Turma:</strong> {qrCodeInfo?.turma}
              </p>
              <p className="text-sm">
                <strong>Aula:</strong> {qrCodeInfo?.descricaoAulas}
              </p>
              <p className="text-sm">
                <strong>Data:</strong> {qrCodeInfo && formatDate(qrCodeInfo.data)}
              </p>
            </div>
            <Button
              onClick={() => setSuccess(false)}
              variant="outline"
              className="w-full"
            >
              Registrar outra presença
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Registro de Presença</CardTitle>
          <CardDescription className="text-center">
            Preencha sua matrícula para confirmar sua presença
          </CardDescription>
        </CardHeader>
        <CardContent>
          {qrCodeInfo && (
            <div className="mb-6 p-4 bg-muted rounded-lg space-y-2">
              <p className="text-sm">
                <strong>Turma:</strong> {qrCodeInfo.turma}
              </p>
              <p className="text-sm">
                <strong>Aula:</strong> {qrCodeInfo.descricaoAulas}
              </p>
              <p className="text-sm">
                <strong>Professor:</strong> {qrCodeInfo.professor}
              </p>
              <p className="text-sm">
                <strong>Data:</strong> {formatDate(qrCodeInfo.data)}
              </p>
              <p className="text-sm text-muted-foreground">
                {qrCodeInfo.totalPresencas} presença(s) registrada(s)
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="matricula">Matrícula</Label>
              <Input
                id="matricula"
                type="text"
                placeholder="202210340100XX"
                value={matricula}
                onChange={(e) => setMatricula(e.target.value)}
                maxLength={14}
                required
                className="text-lg"
              />
              <p className="text-xs text-muted-foreground">
                Digite sua matrícula completa (14 dígitos)
              </p>
            </div>

            {error && (
              <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <Button
              type="submit"
              className="w-full"
              size="lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Registrando...
                </>
              ) : (
                "Registrar Presença"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

