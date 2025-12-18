import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getToken } from "@/lib/auth";

export function SettingsPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = getToken();
    if (!token) {
      navigate("/signin");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-xl">
        <CardHeader>
          <CardTitle>Configurações</CardTitle>
          <CardDescription>
            Personalize sua experiência no QR Code Presence
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-sm text-muted-foreground">
            Em breve você poderá ajustar preferências como idioma, tema e notificações.
          </p>

          <div className="pt-2 flex justify-end">
            <Button variant="outline" onClick={() => navigate("/")}>
              Voltar para o painel
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


