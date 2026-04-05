# Grami - Gravatá - Móveis e Imóveis ⛰️🪑🏠

**Grami** é o ecossistema digital definitivo de Gravatá, Pernambuco. Atuamos como um **Marketplace B2C** de alta autoridade, conectando o prestigiado **Polo Moveleiro** e as principais **Imobiliárias e Corretores** da cidade diretamente ao consumidor final.

---

## 💎 Identidade e Missão

Nossa missão é ser a ponte de confiança que valida e une o comércio local àqueles que buscam o refúgio perfeito na serra ou a mobília ideal para compor seu lar.

- **Modelo de Negócio:** Marketplace B2C.
- **Papel:** Autoridade de Conexão e Curadoria Premium.
- **Ecossistema:** Lojistas do Polo Moveleiro + Mercado Imobiliário de Gravatá.

---

## 🛡️ Protocolo de Desenvolvimento: "Regra da Anterioridade"

Este projeto segue um protocolo rigoroso de estabilidade e imutabilidade estrutural:

- **Elemento X (O Cânone):** Código e arquitetura já implementados e operacionais. É a base imutável que garante a estabilidade do App.
- **Elemento Y (O Novo/Ajuste):** Novas funcionalidades ou correções que devem "orbitar" o Elemento X, integrando-se por acoplamento seguro e inserções cirúrgicas, sem comprometer a integridade do cânone.

---

## 🧩 Estrutura de Domínio: Domain-Driven Design (DDD)

O Grami utiliza os princípios de **Domain-Driven Design (DDD)** para garantir que o código reflita fielmente a visão de negócio e a vida em Gravatá.

### 🗣️ Linguagem Ubíqua (Ubiquitous Language)

Estabelecemos um vocabulário compartilhado entre desenvolvedores, IA e usuários:

- **Refúgio (Refuge):** Substitui "Imóvel". Representa o espaço físico de acolhimento (Residencial, Rural, Comercial).
- **Ambientação (Ambientation):** Substitui "Móveis". Abrange tudo o que constitui a vida dentro e fora do refúgio (Móveis, Eletros, Decoração, Segurança, Área Externa).

### 🗺️ Contextos Delimitados (Bounded Contexts)

- **Housing (Refúgios):** Gestão de espaços, localizações e tipologias de moradia. Localizado em `src/modules/housing`.
- **Living (Ambientação):** Curadoria de itens que transformam espaços em lares funcionais. Localizado em `src/modules/living`.
- **Marketplace (Conexão):** Gestão de lojistas, corretores e a autoridade de verificação Grami. Localizado em `src/modules/marketplace`. É onde ocorre a **Ponte** (Nexo) entre os domínios.

### 🔗 O Nexo (Motor de Integração)

O Grami utiliza um motor de integração inteligente que conecta **Refúgios** a **Ambientações** de forma contextualizada. Se um refúgio é identificado com clima de "Serra/Frio", o sistema prioriza sugestões de ambientação como lareiras, mantas e móveis de madeira maciça.

---

## 📁 Estrutura de Pastas (Arquitetura DDD)

```plaintext
src/
├── core/
│   └── types/ (Tipagem global e Linguagem Ubíqua)
├── data/ (Configurações e serviços base Firebase)
├── modules/
│   ├── housing/ (Domínio de Refúgios)
│   │   ├── components/
│   │   └── services/
│   ├── living/ (Domínio de Ambientação)
│   │   ├── components/
│   │   └── services/
│   └── marketplace/ (Domínio de Conexão e Pontes)
│       ├── components/
│       └── services/ (Onde reside o nexoService.ts)
├── shared/
│   └── components/ (UI Reutilizável: Botões, Inputs, Cards Base)
└── pages/ (Rotas e Views principais)
```

---

## 🚀 Funcionalidades Principais

- **Catálogo de Refúgios:** Busca inteligente de casas, apartamentos, chácaras e terrenos em Gravatá.
- **Catálogo de Ambientação:** Curadoria completa (Móveis, Eletros, Cama/Mesa/Banho, Decoração, Segurança e Área Externa).
- **Filtros por Hierarquia:** Sistema de filtragem por Finalidade, Estrutura, Estética e Preço.
- **Selo de Verificação:** Identificação clara de parceiros (lojas/imobiliárias) verificados pela autoridade Grami.
- **Dashboards:** Ambientes dedicados para Gestão Administrativa e Gestão do Usuário.

---

## 💻 Stack Tecnológica

- **Frontend:** React 19 + Vite
- **Estilização:** Tailwind CSS 4 (Design Editorial & Moderno)
- **Animações:** Motion (Transições suaves e micro-interações)
- **Ícones:** Lucide React
- **Tipagem:** TypeScript (Segurança e escalabilidade)

---

## 📍 Localização e Contexto

Foco exclusivo em **Gravatá-PE**, respeitando o clima da serra, a arquitetura local e a hospitalidade característica da região.

---
*Grami: Conectando pessoas ao lar dos sonhos e à mobília perfeita.*
