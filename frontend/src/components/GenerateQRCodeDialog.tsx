import { useState } from "react"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"
import { CalendarIcon } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

interface GenerateQRCodeDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onQRCodeGenerated: (data: string) => void
}

export function GenerateQRCodeDialog({
  open,
  onOpenChange,
  onQRCodeGenerated,
}: GenerateQRCodeDialogProps) {
  const [turma, setTurma] = useState("")
  const [quantidadeAulas, setQuantidadeAulas] = useState("")
  const [descricaoAulas, setDescricaoAulas] = useState("")
  const [data, setData] = useState<Date | undefined>(undefined)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!turma || !quantidadeAulas || !descricaoAulas || !data) {
      return
    }

    setIsLoading(true)

    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:3000/api/qrcode/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          turma,
          quantidadeAulas: parseInt(quantidadeAulas),
          descricaoAulas,
          data: data.toISOString(),
        }),
      })

      if (!response.ok) {
        throw new Error("Erro ao gerar QR code")
      }

      const result = await response.json()
      // Usar a URL do QR Code (qrCodeData) como valor, que é o link que o aluno irá acessar
      onQRCodeGenerated(result.qrCodeData)
      
      // Reset form
      setTurma("")
      setQuantidadeAulas("")
      setDescricaoAulas("")
      setData(undefined)
    } catch (error) {
      console.error("Erro ao gerar QR code:", error)
      alert("Erro ao gerar QR code. Tente novamente.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Gerar QR Code</DialogTitle>
          <DialogDescription>
            Preencha os campos abaixo para gerar um novo QR Code de presença.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="turma">Selecionar Turma</Label>
              <Select value={turma} onValueChange={setTurma}>
                <SelectTrigger id="turma">
                  <SelectValue placeholder="Selecione uma turma" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Turma A">Turma A</SelectItem>
                  <SelectItem value="Turma B">Turma B</SelectItem>
                  <SelectItem value="Turma C">Turma C</SelectItem>
                  <SelectItem value="Turma D">Turma D</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="quantidade">Quantidade de Aulas</Label>
              <Input
                id="quantidade"
                type="number"
                min="1"
                value={quantidadeAulas}
                onChange={(e) => setQuantidadeAulas(e.target.value)}
                placeholder="Ex: 4"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="descricao">Descrição das Aulas</Label>
              <Input
                id="descricao"
                value={descricaoAulas}
                onChange={(e) => setDescricaoAulas(e.target.value)}
                placeholder="Ex: Aulas de Matemática"
              />
            </div>

            <div className="grid gap-2">
              <Label>Data</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !data && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {data ? (
                      format(data, "PPP", { locale: ptBR })
                    ) : (
                      <span>Selecione uma data</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={data}
                    onSelect={setData}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Gerando..." : "Gerar QR Code"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

