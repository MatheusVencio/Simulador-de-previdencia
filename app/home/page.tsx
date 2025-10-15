import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, TrendingUp, Wallet, FileText, Calculator, PiggyBank } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header with navigation to profile */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-primary">PrevidenciAgi</h2>
          <Link href="/perfil">
            <Button variant="outline">Meu Perfil</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            Invista no seu futuro com segurança
          </h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty">
            A previdência privada é um investimento de longo prazo que complementa sua aposentadoria. Com a
            PrevidenciAgi, você tem flexibilidade, benefícios fiscais e nosso diferencial exclusivo: saque antecipado
            com condições especiais.
          </p>
          <Link href="/simulacao">
            <Button size="lg" className="text-lg px-8 py-6">
              Simule sua previdência
            </Button>
          </Link>
        </div>
      </section>

      {/* Banner Image */}
      <div className="w-full h-[400px] relative overflow-hidden">
        <img
          src="/elderly-couple-smiling-outdoors-retirement.jpg"
          alt="Casal de idosos felizes planejando aposentadoria"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Vantagens Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-foreground">
            Por que escolher a PrevidenciAgi?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Segurança</h3>
                <p className="text-muted-foreground">
                  Seus investimentos protegidos com as melhores práticas do mercado
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Benefícios fiscais</h3>
                <p className="text-muted-foreground">Aproveite vantagens tributárias para maximizar seus ganhos</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Wallet className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Saque Antecipado</h3>
                <p className="text-muted-foreground">
                  Nosso diferencial: acesse seu dinheiro quando precisar com condições especiais
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-foreground">
            Entenda os Planos e Regimes
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
            Escolha o plano e regime tributário que melhor se adequa ao seu perfil e objetivos financeiros.
          </p>

          {/* Tipos de Planos */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold mb-8 text-center">Tipos de Planos</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold mb-2">PGBL</h4>
                      <p className="text-sm text-muted-foreground mb-3">Plano Gerador de Benefício Livre</p>
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Permite deduzir até 12% da renda bruta anual no IR</li>
                    <li>• Ideal para quem faz declaração completa do IR</li>
                    <li>• Imposto incide sobre o valor total no resgate</li>
                    <li>• Recomendado para quem tem renda tributável alta</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <PiggyBank className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold mb-2">VGBL</h4>
                      <p className="text-sm text-muted-foreground mb-3">Vida Gerador de Benefício Livre</p>
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Não permite dedução no IR</li>
                    <li>• Ideal para declaração simplificada ou isento</li>
                    <li>• Imposto incide apenas sobre os rendimentos</li>
                    <li>• Mais flexível para diferentes perfis de investidor</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Regimes de Tributação */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-8 text-center">Regimes de Tributação</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Calculator className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold mb-2">Progressivo</h4>
                      <p className="text-sm text-muted-foreground mb-3">Tabela progressiva do IR</p>
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Alíquotas de 0% a 27,5% conforme o valor</li>
                    <li>• Ideal para resgates menores ou parciais</li>
                    <li>• Permite compensação na declaração anual</li>
                    <li>• Mais vantajoso para prazos curtos (até 6 anos)</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold mb-2">Regressivo</h4>
                      <p className="text-sm text-muted-foreground mb-3">Alíquota decresce com o tempo</p>
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Começa em 35% e reduz até 10% após 10 anos</li>
                    <li>• Ideal para investimentos de longo prazo</li>
                    <li>• Não permite compensação na declaração</li>
                    <li>• Mais vantajoso para prazos longos (acima de 10 anos)</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="text-center bg-primary/5 py-12 rounded-lg">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6">Faça sua simulação.</h2>
            <Link href="/simulacao">
              <Button size="lg" className="text-lg px-8 py-6">
                Simule sua previdência
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Depoimentos Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-foreground">
            O que nossos clientes dizem
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6">
                <p className="text-muted-foreground mb-4 italic">
                  "A PrevidenciAgi me deu tranquilidade pra planejar o futuro!"
                </p>
                <h4 className="font-semibold text-foreground">Maria Souza</h4>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <p className="text-muted-foreground mb-4 italic">
                  "Processo rápido e atendimento excelente. Recomendo!"
                </p>
                <h4 className="font-semibold text-foreground">João Pereira</h4>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <p className="text-muted-foreground mb-4 italic">
                  "Sinto confiança e segurança nos meus investimentos."
                </p>
                <h4 className="font-semibold text-foreground">Ana Lima</h4>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
