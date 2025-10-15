"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useRouter } from "next/navigation"

export default function Home() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-primary p-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-primary-foreground">PrevidenciAgi</h1>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => router.push("/login")}
            className="bg-white text-primary hover:bg-white/90"
          >
            Login
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => router.push("/cadastro")}
            className="bg-white text-primary hover:bg-white/90"
          >
            Cadastro
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Bem-vindo ao PrevidenciAgi</h2>
          <p className="text-xl text-muted-foreground">
            Simule e gerencie sua previdência privada de forma simples e eficiente
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Simulação de Previdência</CardTitle>
              <CardDescription>Calcule quanto você pode acumular para sua aposentadoria</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => router.push("/simulacao")} className="w-full">
                Fazer Simulação
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Saque Antecipado</CardTitle>
              <CardDescription>Simule o valor disponível para saque antecipado</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => router.push("/saque-antecipado")} className="w-full">
                Simular Saque
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-primary/5">
          <CardHeader>
            <CardTitle>Acesse sua conta</CardTitle>
            <CardDescription>Faça login para acessar seu perfil e acompanhar seus investimentos</CardDescription>
          </CardHeader>
          <CardContent className="flex gap-4">
            <Button onClick={() => router.push("/login")} className="flex-1">
              Fazer Login
            </Button>
            <Button onClick={() => router.push("/cadastro")} variant="outline" className="flex-1">
              Criar Conta
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
