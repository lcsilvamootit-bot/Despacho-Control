# Planejamento de UX & UI: Nova Home e Identidade Visual (Área Deslogada)

## 1. Objetivo

Redesenhar a página inicial (Home) não logada para transmitir um **"ar empresarial sério"** focando no nicho contábil/jurídico e de gestão de despachos do **Despacho Control**. O objetivo é transformar a interface padrão do JHipster em uma vitrine atraente, corporativa e moderna que transmita segurança e confiança.

## 2. Especialista UX / UI - Diretrizes Visuais Corporativas

- **Paleta de Cores:**
  - **Primária:** Azul Marinho ou Azul Petróleo (transmite seriedade, segurança e confiança).
  - **Secundária:** Tons de cinza claro e branco para respiro (White Space).
  - **Acento (Highlight):** Dourado sutil ou Azul Claro para botões de ação e links.
- **Tipografia:**
  - Limpa, moderna e legível. Ex: `Inter`, `Roboto`, ou `Open Sans`.
- **Estilo de Imagens:**
  - Eliminar todas as ilustrações caricatas dos "Hipsters".
  - Utilizar elementos abstratos elegantes, ilustrações vetoriais flat em tons sóbrios, ou fotografias limpas voltadas ao ambiente de negócios (escritório, papéis, aperto de mãos, interfaces clean).
- **Layout da Home:**
  - **Hero Section:** Um título de impacto focado na resolução de problemas (Ex: "Gestão inteligente e segura dos seus despachos e trâmites legais"), subtítulo claro, e um botão "Acessar Plataforma".
  - **Seção de Benefícios (Cards):** 3 a 4 colunas destacando Controle, Segurança, Agilidade e Conformidade Legal.
  - **Footer (Rodapé):** Informações de contato, termos e um design minimalista.

## 3. Especialista Angular - Etapas de Implementação

### Passo 1: Limpeza da Identidade do JHipster

Deletar totalmente as imagens padrão localizadas em `client/src/content/images/`:

- `logo-jhipster.png`
- Todos os `jhipster_family_member_X.svg` e `.png`
- Substituir o favicon global da aplicação (`favicon.ico`).

### Passo 2: Geração/Inclusão de Novos Assets

- Gerar/Criar um novo **Logotipo** simples e profissional (tipográfico ou com um símbolo de "documento/check") para o "Despacho Control".
- Gerar novos recursos de marca para as resoluções obrigatórias (manifest.webapp / favicons).
- Atualizar a folha de estilos do background (para remover a classe `.bg-hero` se ela estiver usando o padrão JHipster).

### Passo 3: Refatoração do Componente Home

**Arquivo alvo:** `client/src/app/home/home.component.html` e `.scss`

- **Remoção:** Retirar o layout de colunas atual (que mostra "Se você é novo no JHipster...").
- **Implementação Estrutural:**
  - Criar um componente de "Hero/Banner" chamativo usando Bootstrap 5 (classes utilitárias, tipografia grande, botões outline e solid de CTA - Call To Action).
  - Implementar um grid com ícones FontAwesome (ex: `fa-shield-alt`, `fa-chart-line`, `fa-file-signature`) representando os módulos do sistema.
  - Verificar se a checagem de "usuário logado" (`@if (account() !== null)`) já redireciona ou muda a interface adequadamente. A proposta foca estritamente na visualização de usuários convidados.

### Passo 4: Limpeza do CSS e Global Styles

- Revisar o `global.scss` ou equivalente para remover classes `.hipster`, `.logo-img` e cores padrão indesejadas que afetam links e fontes.

---

**Status da Ação:** Planejamento elaborado. Pronto para iniciar a Deleção, Substituição de assets e Codificação da Home.
