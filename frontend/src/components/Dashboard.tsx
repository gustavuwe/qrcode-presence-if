import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GenerateQRCodeDialog } from "./GenerateQRCodeDialog";
import { QRCodeDisplay } from "./QRCodeDisplay";
import { UserMenu } from "./UserMenu";
import { Analytics } from "./Analytics";
import { SignIn } from "./SignIn";
import { SignUp } from "./SignUp";
import { getToken } from "@/lib/auth";

export function Dashboard() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [qrCodeData, setQrCodeData] = useState<string | null>(null);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = getToken();
    setIsAuthenticated(!!token);
    if (!token) {
      setIsSignInOpen(true);
    }
  }, []);

  const handleQRCodeGenerated = (data: string) => {
    setQrCodeData(data);
    setIsDialogOpen(false);
  };

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    setIsSignInOpen(false);
    setIsSignUpOpen(false);
  };

  if (!isAuthenticated) {
    return (
      <>
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold">QR Code Presence</h1>
            <p className="text-muted-foreground">
              Faça login para continuar
            </p>
            <div className="flex gap-4 justify-center">
              <Button onClick={() => setIsSignInOpen(true)}>Entrar</Button>
              <Button variant="outline" onClick={() => setIsSignUpOpen(true)}>
                Criar Conta
              </Button>
            </div>
          </div>
        </div>
        <SignIn
          open={isSignInOpen}
          onOpenChange={setIsSignInOpen}
          onSuccess={handleAuthSuccess}
        />
        <SignUp
          open={isSignUpOpen}
          onOpenChange={setIsSignUpOpen}
          onSuccess={handleAuthSuccess}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">QR Code Presence</h1>
            <div className="flex items-center gap-4">
              <Button onClick={() => setIsDialogOpen(true)}>
                Gerar QR Code
              </Button>
              <UserMenu />
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {qrCodeData ? (
          <QRCodeDisplay qrCodeData={qrCodeData} />
        ) : (
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Análises e Estatísticas</h2>
              <p className="text-muted-foreground">
                Visualize dados detalhados sobre seus QR Codes
              </p>
            </div>
            <Analytics />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t bg-card mt-auto">
        <div className="container mx-auto px-4 py-4">
          <p className="text-center text-sm text-muted-foreground">
            © 2024 QR Code Presence. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      {/* Dialog */}
      <GenerateQRCodeDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onQRCodeGenerated={handleQRCodeGenerated}
      />
    </div>
  );
}
