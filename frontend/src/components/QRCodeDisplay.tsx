import { QRCodeSVG } from "qrcode.react"
import { Button } from "@/components/ui/button"

interface QRCodeDisplayProps {
  qrCodeData: string
}

export function QRCodeDisplay({ qrCodeData }: QRCodeDisplayProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <QRCodeSVG
          value={qrCodeData}
          size={512}
          level="H"
          includeMargin={true}
        />
      </div>
      <div className="mt-6 text-center">
        <p className="text-sm text-muted-foreground mb-4">
          QR Code gerado com sucesso!
        </p>
        <Button
          variant="outline"
          onClick={() => window.location.reload()}
        >
          Gerar Novo QR Code
        </Button>
      </div>
    </div>
  )
}

