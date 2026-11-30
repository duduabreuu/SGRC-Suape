# SGRC-Suape — Sistema de Gestão e Rastreabilidade de Contêineres em Suape

Aplicação web front-end desenvolvida no curso de **Análise e Desenvolvimento de Sistemas** do **Centro Universitário Tiradentes de Pernambuco (UNIT)**, alinhada à Especificação de Requisitos de Software **SRS v1.1 (ISO/IEC/IEEE 29148:2018)**.

## Visão Geral

O **SGRC-Suape** centraliza o controle operacional de movimentação, desembaraço aduaneiro, agendamento de recolha e validação de acesso de contêineres no Complexo Industrial Portuário de Suape. Nesta versão demonstrativa, todas as regras de negócio (`RN-01` a `RN-10`) e fluxos entre perfis são simulados diretamente no navegador com persistência em `localStorage`.

## Estrutura de Arquivos

```text
SGRC-Suape/
├── index.html            # Painel logístico consolidado, KPIs, notificações, carrossel e galeria
├── agendamentos.html     # Registro, reagendamento e cancelamento de recolhas (RF-01 a RF-03)
├── patio.html            # Movimentação física 3D e histórico no pátio (RF-04, RF-05, RN-09)
├── guarita.html          # Validação de entrada e baixa de saída em 2 passos (RF-12, RN-08)
├── alfandega.html        # Deliberação fiscal pelo Órgão Regulador (RF-06, RF-08 a RF-10)
├── relatorios.html       # Relatório de permanência > 48h, auditoria append-only e exportação CSV
├── admin.html            # Gestão de contas, perfis, indústrias e credenciamento de motoristas
├── motorista.html        # Consulta pública mobile (≥ 360px) por CPF com hash SHA-256 (RF-11)
├── assets/
│   ├── css/styles.css    # Estilos, tema de alto contraste e media queries
│   └── js/app.js         # Estado global (localStorage), validações, SHA-256 e interatividade
├── img/                  # Logotipos e ícones vetoriais SVG
├── public/               # Configuração de rotas
├── server.js             # Servidor HTTP Node.js para execução local
└── package.json          # Metadados e scripts do projeto
```

## Requisitos Técnicos Implementados

* **Acessibilidade (WCAG 2.1 AA):** HTML5 semântico (`<aside>`, `<nav>`, `<main>`, `<header>`, `<section>`, `<article>`), listas estruturadas, link de salto para conteúdo principal, atributos ARIA e botão de **Alto Contraste** no cabeçalho.
* **Responsividade:** pontos de quebra explícitos em `1280px` (desktop), `1024px` (desktop compacto), `768px` (tablet), `640px` (conversão de tabelas em cartões legíveis), `520px` e `360px` (mobile de campo).
* **Dinâmica em JavaScript:**
  * Destaque automático da página ativa no menu lateral (`active` e `aria-current="page"`).
  * Carrossel de fluxos operacionais com controles, indicadores e rotação automática.
  * Galeria dinâmica interativa (**Mapa de atenção**) que agrupa contêineres por quadra/bloco e filtra a tabela ao clicar.
  * Contador dinâmico de notificações não lidas no cabeçalho.
  * Ativação e remoção de classes por eventos de clique (menu mobile, alto contraste, modais, abas, seletor de perfil) e rolagem (`is-scrolled` no topo e animação `reveal` via `IntersectionObserver`).
* **Segregação de Perfis (`RF-16` / `RN-07`):** seletor no cabeçalho para alternar entre `Gestor_Industria`, `Operador_Patio`, `Fiscal_Guarita`, `Orgao_Regulador`, `Autoridade_Portuaria` e `Administrador`.

## Como Executar Localmente

1. Abra a pasta `SGRC-Suape` no terminal e inicie o servidor local:
   ```bash
   node server.js
   ```
2. Acesse `http://localhost:3000` no navegador (ou abra `index.html` diretamente).
````[cite: 1, 6, 11, 30, 36, 37, 39]

