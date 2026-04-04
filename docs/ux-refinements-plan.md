# Planejamento UX/UI: Refinamento da Home e Identidade Visual

## 1. Analisando o Feedback e a Tela (Ponta a Ponta)

### 1.1 Navbar (Barra de Navegação Externa)

**O problema:** O usuário apontou dúvidas sobre a necessidade da Navbar externa. Além disso, o logo ficou achatado/pequeno devido a regras antigas de CSS.
**A solução UX:** A Navbar é essencial para fornecer os pontos de entrada (**Entrar** e **Criar Conta**) e o seletor de idiomas, mas ela não precisa parecer um "painel de sistema".

- **Melhoria:** Vamos mantê-la Clean (Fundo branco ou transparente).
- **Logo:** Vamos arrumar a classe CSS `.logo-img` em `navbar.component.scss` para não forçar uma caixa de 45x45 pixels. O novo logo que geramos (Despacho Control) é retangular, então precisamos usar `width: 150px` (ou dinâmico) e `height: auto` para manter a proporção e a elegância.

### 1.2 Ícones dos Painéis (FontAwesome)

**O problema:** Dois cards de benefícios ficaram sem ícones na tela (`chart-line` e `file-signature`).
**A causa:** Projetos JHipster por padrão fazem "_Tree Shaking_" dos ícones do FontAwesome. Isso significa que apenas os ícones explicitamente importados em um arquivo de configuração são injetados no bundle final para economizar espaço.
**A solução Técnica:** Editar o arquivo `client/src/app/config/font-awesome-icons.ts` pondo os ícones desejados (`faShieldAlt`, `faChartLine`, `faFileSignature`).

### 1.3 Favicon Definitivo

**O problema:** O navegador ainda cacheia ou procura o `.ico` antigo e o logo não trocou na aba.
**A solução:** Modificar o arquivo `angular.json` para parar de forçar o build do velho `favicon.ico` na raiz, e certificar que as meta tags no `index.html` estão exclusivamente lendo os ícones `logo.png` como favicon (png favicon é padrão na web moderna).

### 1.4 Rodapé (Footer)

**O problema:** O texto padronizado do JHipster ("Este é o rodapé da página").
**A solução UX:** Montar um rodapé de classe "Corporate".

- Fundo escuro (cor da logo principal).
- Copyright "© 2026 Despacho Control. Todos os direitos reservados."
- Links esmaecidos simulando (Termos de Uso | Políticas de Segurança).

### 1.5 BrowserSync (Aviso flutuante)

**O problema:** A bolha preta "BrowserSync Connected" sendo renderizada sobre a UI.
**A Solução Técnica:** Já comentamos o plugin no `webpack.custom.js`. A bolha sumirá ao reiniciarmos a aplicação ou na próxima atualização da compilação, mas farei um check adicional garantindo que ela não volte.

---

## 2. Passos da Execução (Plano de Ação)

1.  **Ajuste do Logo e Navbar (HTML/CSS)**
    - Editar `client/src/app/layouts/navbar/navbar.component.scss` modificando a `.logo-img` para comportar a arte vetorial / SVG gerado no formato paisagem (landscape). Aumentar largura para `width: 250px` e adaptar altura proporcional.
    - Como o novo logo contém a marca escrita "Despacho Control", remover a classe `<span class="navbar-title">` do `navbar.component.html` para não ficar texto duplicado.
2.  **Injeção dos Ícones da Home**
    - Identificar e importar os ícones corporativos no TypeScript Registry (`font-awesome-icons.ts`).
3.  **Remodelação do Footer**
    - Substituir o HTML e o SCSS em `client/src/app/layouts/footer/` com um layout limpo de rodapé de sistema.
4.  **Consolidação do Favicon em todo o Build**
    - Remover `favicon.ico` do `angular.json` e garantir que Webpack / Angular lidem apenas com o novo `logo.png`.
5.  **Ajuste do Title (Título do Site)**
    - Alterar a tag `<title>` do JHipster no arquivo base `client/src/index.html`. E também os labels no pacote de tradução `global.json` se houver necessidade para que fique apenas o nome oficial: "Despacho Control".

Aguardando aprovação do plano para codificar as modificações.
