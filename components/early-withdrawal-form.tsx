"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { DollarSign, AlertCircle, TrendingDown, Wallet } from "lucide-react"
import Link from "next/link"

export function EarlyWithdrawalForm() {
  const [withdrawalAmount, setWithdrawalAmount] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const TAX_RATE = 0.15 // 15% tax

  const amount = Number.parseFloat(withdrawalAmount) || 0
  const taxAmount = amount * TAX_RATE
  const netAmount = amount - taxAmount

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess(false)

    if (amount <= 0) {
      setError("Por favor, insira um valor válido")
      return
    }

    setIsLoading(true)

    try {
      // TODO: Integrar com o back-end
      // const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/saque-antecipado`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     'Authorization': `Bearer ${localStorage.getItem('token')}`
      //   },
      //   body: JSON.stringify({ valor: amount })
      // })

      // Simulação de requisição
      await new Promise((resolve) => setTimeout(resolve, 1500))

      setSuccess(true)
      setWithdrawalAmount("")
    } catch (err) {
      setError("Erro ao processar saque. Tente novamente.")
    } finally {
      setIsLoading(false)
    }
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value)
  }

  return (
    <div className="w-full max-w-4xl space-y-6">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wallet className="h-5 w-5 text-primary" />
            Solicitar Saque Antecipado
          </CardTitle>
          <CardDescription>
            Informe o valor que deseja sacar. Uma taxa de 15% será aplicada sobre o valor solicitado.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="amount">Valor do Saque (R$)</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0,00"
                  value={withdrawalAmount}
                  onChange={(e) => setWithdrawalAmount(e.target.value)}
                  className="pl-10"
                  disabled={isLoading}
                />
              </div>
            </div>

            {amount > 0 && (
              <div className="grid gap-4 sm:grid-cols-3">
                <Card className="bg-muted/50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Valor Solicitado</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xl sm:text-2xl font-bold text-foreground">{formatCurrency(amount)}</p>
                  </CardContent>
                </Card>

                <Card className="bg-destructive/10">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                      <TrendingDown className="h-4 w-4" />
                      Taxa (15%)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xl sm:text-2xl font-bold text-destructive">- {formatCurrency(taxAmount)}</p>
                  </CardContent>
                </Card>

                <Card className="bg-primary/10">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Valor Líquido</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xl sm:text-2xl font-bold text-primary">{formatCurrency(netAmount)}</p>
                  </CardContent>
                </Card>
              </div>
            )}

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {success && (
              <Alert className="bg-primary/10 text-primary border-primary">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Saque solicitado com sucesso! O valor líquido de {formatCurrency(netAmount)} será creditado em sua
                  conta.
                </AlertDescription>
              </Alert>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <Button type="submit" className="flex-1" disabled={isLoading || amount <= 0}>
                {isLoading ? "Processando..." : "Confirmar Saque"}
              </Button>
              <Button type="button" variant="outline" asChild className="flex-1 bg-transparent">
                <Link href="/simulacao">Voltar para Simulação</Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <AlertCircle className="h-5 w-5" />
            Informações Importantes
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-white space-y-2">
          <p>• Uma taxa de 15% será descontada do valor solicitado</p>
          <p>• O saque antecipado pode impactar seus rendimentos futuros</p>
          <p>• O valor será creditado em até 5 dias úteis</p>
          <p>• Consulte as condições do seu plano antes de realizar o saque</p>
        </CardContent>
      </Card>
    </div>
  )
}
