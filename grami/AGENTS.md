# Grami (Gravatá Móveis e Imóveis) - Mentalidade de Desenvolvimento

Este documento registra os princípios fundamentais, a linguagem ubíqua e a estrutura de domínio do ecossistema Grami.

## 📖 Dicionário Grami (Linguagem Ubíqua)

A IA e os desenvolvedores DEVEM substituir termos genéricos pelos termos específicos do ecossistema:

- **Refúgio**: Substitui "imóvel", "casa", "apartamento", "chalé". Refere-se ao espaço físico de acolhimento em Gravatá.
- **Ambientação**: Substitui "móvel", "decoração", "eletro", "acessório". Refere-se a tudo o que preenche e dá vida ao refúgio.
- **Ponte**: Substitui "lead", "contato", "conexão". Refere-se ao ato de conectar o consumidor ao parceiro (corretor, lojista, artesão).
- **Curadoria**: Refere-se ao filtro de qualidade, estética e contexto local de Gravatá aplicado a todos os itens do ecossistema.

## 🏗️ Estrutura de Domínio (DDD - Domain-Driven Design)

O sistema é organizado em Contextos Delimitados (Bounded Contexts) para garantir estabilidade e separação de preocupações:

### 1. Contexto: housing (Refúgios)
Focado no espaço físico e localização em Gravatá.
- **Coleção**: `refugios`
- **Entidade**: `Refugio`

### 2. Contexto: living (Ambientação)
Tudo o que preenche o refúgio. A IA atua sugerindo categorias baseadas no estilo do refúgio.
- **Coleção**: `ambientacoes`
- **Entidade**: `Ambientacao`

### 3. Contexto: marketplace (Parceiros e Pontes)
Gestão de fornecedores e a conexão com o consumidor.
- **Coleção**: `parceiros` (Vendors)
- **Coleção**: `pontes` (Leads)

### 4. Contexto: location (Inteligência de Gravatá)
O cérebro geográfico do App, mapeando bairros, climas e características locais.
- **Coleção**: `geografia_local`

## 🛡️ Regra da Anterioridade

- **Imutabilidade do X**: O código e as funcionalidades já implementadas e testadas (Elemento X) são a base imutável.
- **Integração por Acoplamento**: Novos ajustes (Elemento Y) devem orbitar o Elemento X sem alterar sua estrutura central, a menos que seja estritamente necessário para a funcionalidade global.

## 🎯 Objetivo Final

Cada interação no app deve ter como objetivo final criar uma **Ponte** entre o Consumidor e o Parceiro, sempre passando pelo filtro da **Curadoria** Grami.
