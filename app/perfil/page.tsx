"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { logout } from "@/lib/api"

export default function PerfilPage() {
  const router = useRouter()
  const [userName, setUserName] = useState("Usuário")

  useEffect(() => {
    const storedName = localStorage.getItem("userName")
    if (storedName) {
      setUserName(storedName)
    }
  }, [])

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-primary p-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-primary-foreground">PrevidenciAgi</h1>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => router.push("/")}
            className="bg-white text-primary hover:bg-white/90"
          >
            Home
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => router.push("/simulacao")}
            className="bg-white text-primary hover:bg-white/90"
          >
            Simulação
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleLogout}
            className="bg-white text-primary hover:bg-white/90"
          >
            Sair
          </Button>
        </div>
      </header>

      <main className="p-6 max-w-md mx-auto">
        <h2 className="text-3xl font-bold text-foreground mb-2">Ola, {userName}</h2>
        <p className="text-base text-foreground mb-6">Seu plano: VGBL Progressivo</p>

        <Card className="bg-muted/30 border-none shadow-sm">
          <CardContent className="p-8">
            <Card className="bg-background border-none shadow-md">
              <CardContent className="p-6">
                <p className="text-xl font-semibold text-foreground mb-2">Saldo total:</p>
                <p className="text-5xl font-bold text-foreground">R$ 0,00</p>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
