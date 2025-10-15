// Serviço de API para comunicação com o back-end Spring Boot

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"

// Função auxiliar para fazer requisições
async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  const url = `${API_URL}/${endpoint}`

  const config: RequestInit = {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  }

  // Adiciona token de autenticação se existir
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("auth_token")
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      }
    }
  }

  try {
    const response = await fetch(url, config)

    if (!response.ok) {
      const error = await response.text()
      throw new Error(error || `Erro ${response.status}: ${response.statusText}`)
    }

    return response.json()
  } catch (error) {
    // Check if it's a network error (backend not available)
    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw new Error("Não foi possível conectar ao servidor. Verifique se o backend está rodando em " + API_URL)
    }
    throw error
  }
}

// API de Login - POST /previdencia/login
export async function login(email: string, senha: string) {
  const response = await fetchAPI("previdencia/login", {
    method: "POST",
    body: JSON.stringify({ email, senha }),
  })

  // Armazena o token e mensagem se retornados
  if (response.token) {
    localStorage.setItem("auth_token", response.token)
  }

  return response
}

// API de Cadastro - POST /previdencia/criar
export async function cadastrar(dados: {
  cpf: string
  nome: string
  genero: string
  email: string
  senha: string
}) {
  console.log("[v0] Tentando cadastrar em:", `${API_URL}/previdencia/criar`)
  console.log("[v0] Dados do cadastro:", { ...dados, senha: "***" })

  return fetchAPI("previdencia/criar", {
    method: "POST",
    body: JSON.stringify(dados),
  })
}

// API de Cliente - GET /previdencia/dados/{id}
export async function getDadosCliente(id: number) {
  return fetchAPI(`previdencia/dados/${id}`, {
    method: "GET",
  })
}

// API de Cliente - PUT /previdencia/atualizar/{id}
export async function atualizarDadosCliente(id: number, dado: string, mudanca: string) {
  return fetchAPI(`previdencia/atualizar/${id}`, {
    method: "PUT",
    body: JSON.stringify({ dado, mudanca }),
  })
}

// API de Cliente - POST /previdencia/recuperar
export async function recuperarSenha(email: string) {
  return fetchAPI("previdencia/recuperar", {
    method: "POST",
    body: JSON.stringify(email),
  })
}

// API de Simulação - POST /simulacao/calculo
export async function calcularSimulacao(dados: {
  idadeAtual: number
  idadeAposentadoria: number
  contribuicaoMensal: number
  rentabilidadeAnual: number
}) {
  return fetchAPI("simulacao/calculo", {
    method: "POST",
    body: JSON.stringify(dados),
  })
}

// API de Aposentadoria - POST /aposentadoria/assinar
export async function assinarAposentadoria(request: {
  clienteId: number
  tipoPlano: string
  valorMensal: number
}) {
  return fetchAPI("aposentadoria/assinar", {
    method: "POST",
    body: JSON.stringify(request),
  })
}

// API de Aposentadoria - PUT /aposentadoria/ajuste/{id}
export async function ajustarValorMensal(id: number, novoValor: number) {
  return fetchAPI(`aposentadoria/ajuste/${id}?novoValor=${novoValor}`, {
    method: "PUT",
  })
}

// API de Depósitos - POST /depositos
export async function depositar(request: {
  aposentadoriaId: number
  valor: number
}) {
  return fetchAPI("depositos", {
    method: "POST",
    body: JSON.stringify(request),
  })
}

// API de Depósitos - GET /depositos/{id}
export async function listarDepositos(aposentadoriaId: number) {
  return fetchAPI(`depositos/${aposentadoriaId}`, {
    method: "GET",
  })
}

// API de Pagamento - POST /previdencia/pagamento/create
export async function criarPagamento(request: {
  amount: number
  currency: string
  description?: string
}) {
  return fetchAPI("previdencia/pagamento/create", {
    method: "POST",
    body: JSON.stringify(request),
  })
}

// API de Pagamento - POST /previdencia/pagamento/{id}/confirm
export async function confirmarPagamento(id: string) {
  return fetchAPI(`previdencia/pagamento/${id}/confirm`, {
    method: "POST",
  })
}

// API de Pagamento - GET /previdencia/pagamento/{id}/status
export async function statusPagamento(id: string) {
  return fetchAPI(`previdencia/pagamento/${id}/status`, {
    method: "GET",
  })
}

// API de Pagamento - POST /previdencia/pagamento/{id}/cancel
export async function cancelarPagamento(id: string) {
  return fetchAPI(`previdencia/pagamento/${id}/cancel`, {
    method: "POST",
  })
}

// Função para fazer logout
export function logout() {
  localStorage.removeItem("auth_token")
  localStorage.removeItem("userEmail")
  localStorage.removeItem("userName")
  localStorage.removeItem("userId")
}

// Função para verificar se está autenticado
export function isAuthenticated() {
  return !!localStorage.getItem("auth_token")
}

export const api = {
  get: async (endpoint: string) => {
    return fetchAPI(endpoint, { method: "GET" })
  },

  post: async (endpoint: string, data?: any) => {
    return fetchAPI(endpoint, {
      method: "POST",
      body: data ? JSON.stringify(data) : undefined,
    })
  },

  put: async (endpoint: string, data?: any) => {
    return fetchAPI(endpoint, {
      method: "PUT",
      body: data ? JSON.stringify(data) : undefined,
    })
  },

  delete: async (endpoint: string) => {
    return fetchAPI(endpoint, { method: "DELETE" })
  },
}
