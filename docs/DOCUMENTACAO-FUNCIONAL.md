# DOCUMENTAÇÃO FUNCIONAL

## Despacho Control — Plataforma de Gestão de Licenças e Produtos Controlados

**Versão:** 1.0
**Data:** Março de 2026
**Público-alvo:** Usuários de negócio, gestores e analistas
**Desenvolvido por:** DevsApp

---

## SUMÁRIO

1. [Introdução ao Sistema](#1-introdução-ao-sistema)
2. [Perfis de Usuário](#2-perfis-de-usuário)
3. [Módulos e Funcionalidades](#3-módulos-e-funcionalidades)
   - 3.1 [Empresa](#31-empresa)
   - 3.2 [Diretor](#32-diretor)
   - 3.3 [Representante](#33-representante)
   - 3.4 [Endereço](#34-endereço)
   - 3.5 [Contato](#35-contato)
   - 3.6 [Produto Controlado](#36-produto-controlado)
   - 3.7 [Empresa-Produto (Autorização de Produto)](#37-empresa-produto-autorização-de-produto)
   - 3.8 [Licença](#38-licença)
   - 3.9 [Task / Lembrete](#39-task--lembrete)
   - 3.10 [Billing / Honorários](#310-billing--honorários)
   - 3.11 [Pasta](#311-pasta)
4. [Administração do Sistema](#4-administração-do-sistema)
5. [Portal do Cliente (Acesso Externo)](#5-portal-do-cliente-acesso-externo)
6. [Fluxos de Trabalho Principais](#6-fluxos-de-trabalho-principais)
7. [Enumerações e Tabelas de Referência](#7-enumerações-e-tabelas-de-referência)
8. [Glossário](#8-glossário)

---

## 1. INTRODUÇÃO AO SISTEMA

### O que é o Despacho Control

O **Despacho Control** é uma plataforma de gestão desenvolvida para centralizar e controlar todo o ciclo de vida de licenças, alvarás e autorizações de produtos controlados de empresas clientes. O sistema oferece um ambiente seguro e rastreável onde despachantes, consultores regulatórios e gestores podem cadastrar empresas, acompanhar licenças junto a órgãos reguladores e gerenciar os produtos químicos controlados que cada empresa está autorizada a manipular ou comercializar.

O nome "Despacho" remete diretamente à atividade-fim do negócio: a gestão de processos de despacho junto a órgãos como IBAMA, Exército Brasileiro, Polícia Civil e Polícia Federal.

### Para quem é destinado

O Despacho Control é destinado principalmente a:

- **Despachantes e consultores regulatórios** que gerenciam licenças e autorizações de múltiplas empresas clientes;
- **Empresas que manipulam, comercializam ou transportam produtos químicos controlados** e precisam manter suas licenças em dia;
- **Gestores e analistas** que precisam de visibilidade sobre o status de conformidade regulatória da carteira de clientes;
- **Clientes finais (empresas)** que desejam acompanhar seus próprios documentos e licenças pelo Portal do Cliente.

### Problema que resolve

O gerenciamento de licenças junto a órgãos reguladores brasileiros é um processo complexo, que envolve:

- Múltiplas datas de vencimento e prazos legais distintos por órgão;
- Grande volume de documentos, apostilamentos e protocolos;
- Necessidade de rastrear produtos controlados autorizados por empresa e suas cotas máximas;
- Controle de diretores e representantes legais vinculados a cada empresa;
- Coordenação entre equipes internas e as empresas clientes.

Sem uma ferramenta centralizada, esse controle costuma ser feito em planilhas dispersas, com alto risco de perda de prazos e não conformidades. O Despacho Control elimina esse risco ao reunir todas essas informações em um único sistema com alertas, histórico e rastreabilidade.

### Benefícios esperados

- **Centralização:** todas as empresas, licenças e produtos em um único lugar;
- **Rastreabilidade total:** histórico completo de alterações e atualizações;
- **Controle de prazos:** acompanhamento de datas de vencimento e renovação de licenças;
- **Segurança e conformidade:** controle de acesso granular por perfil de usuário;
- **Transparência com o cliente:** Portal do Cliente para que as empresas acompanhem seus próprios documentos;
- **Gestão financeira básica:** controle de honorários e forma de cobrança por cliente;
- **Produtividade:** lembretes e tarefas vinculadas a usuários da equipe interna.

---

## 2. PERFIS DE USUÁRIO

### Perfis do Sistema Interno

O Despacho Control possui três perfis nativos de acesso ao sistema principal (back-office):

| Perfil                   | Nome Técnico      | Descrição                                                                                              |
| ------------------------ | ----------------- | ------------------------------------------------------------------------------------------------------ |
| **Administrador Master** | ROLE_ADMIN_MASTER | Acesso total e irrestrito ao sistema. Pode gerenciar usuários, grupos de permissão e todos os módulos. |
| **Administrador**        | ROLE_ADMIN        | Acesso administrativo com capacidade de gerenciar usuários e configurações gerais.                     |
| **Usuário Padrão**       | ROLE_USER         | Acesso ao sistema com permissões definidas pelo Grupo de Permissões ao qual pertence.                  |

Além dos perfis nativos, o sistema conta com um mecanismo de **Grupos de Permissões (Role Groups)** que permite criar perfis personalizados com permissões específicas por módulo. Um usuário padrão pode ter permissões ampliadas ou restritas conforme o grupo ao qual está associado.

### Perfil do Portal do Cliente

| Perfil                | Descrição                                                                                                                                           |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Usuário do Portal** | Acesso restrito ao Portal do Cliente. Visualiza apenas os dados e documentos da empresa à qual está vinculado. Não tem acesso ao sistema principal. |

### Permissões por Funcionalidade (Granular)

As permissões granulares são configuradas via Itens de Permissão (Role Items) e agrupadas em Grupos de Permissão:

| Chave de Permissão | Descrição                                                        |
| ------------------ | ---------------------------------------------------------------- |
| FINANCE_VIEW       | Visualizar informações financeiras (honorários)                  |
| FINANCE_EDIT       | Editar informações financeiras                                   |
| FINANCE_ADMIN      | Administração completa do módulo financeiro                      |
| STORAGE_VIEW       | Visualizar arquivos e documentos de licenças                     |
| STORAGE_EDIT       | Editar e gerenciar arquivos de licenças                          |
| STORAGE_UPLOAD     | Realizar upload de documentos                                    |
| PORTAL_ADMIN       | Administrar o Portal do Cliente (criar usuários de portal, etc.) |
| ROLE_USER_VIEW     | Visualizar a lista de usuários do sistema                        |

O grupo especial **Master Admin** (criado automaticamente no primeiro acesso) possui a flag "Acesso Total" habilitada, concedendo todas as permissões sem necessidade de configuração individual.

### Controle de Horário de Acesso

O sistema possui uma funcionalidade de **Agendamento de Login (Login Schedule)**, que permite definir dias da semana e horários em que cada usuário está autorizado a acessar a plataforma. Isso proporciona maior controle de segurança para contas com acesso a informações sensíveis.

---

## 3. MÓDULOS E FUNCIONALIDADES

### 3.1 Empresa

#### O que é e para que serve

A **Empresa** é o módulo central do Despacho Control. Toda a estrutura do sistema gira em torno das empresas cadastradas — são elas que possuem diretores, representantes, endereços, contatos, produtos controlados autorizados e licenças. Uma empresa no sistema representa um cliente ou uma entidade gerenciada pelo despachante.

#### Quem usa

Todos os usuários com acesso ao sistema interno. O cadastro e edição geralmente são realizados por analistas ou administradores.

#### Funcionalidades disponíveis

- Listar todas as empresas com paginação;
- Criar nova empresa;
- Editar dados de uma empresa existente;
- Visualizar o detalhe completo de uma empresa;
- Excluir uma empresa (remove em cascata todos os dados vinculados);
- Filtrar por nome, CNPJ e status.

#### Campos do Cadastro

| Campo            | Obrigatório | Descrição                                                                        |
| ---------------- | ----------- | -------------------------------------------------------------------------------- |
| Razão Social     | Sim         | Nome jurídico oficial da empresa conforme CNPJ.                                  |
| Nome Fantasia    | Sim         | Nome comercial pelo qual a empresa é conhecida.                                  |
| CNPJ             | Sim         | Cadastro Nacional de Pessoa Jurídica, único por empresa.                         |
| IE               | Não         | Inscrição Estadual da empresa.                                                   |
| IM               | Não         | Inscrição Municipal da empresa.                                                  |
| CNAE Primário    | Não         | Código e descrição da atividade econômica principal da empresa.                  |
| CNAEs Adicionais | Não         | Lista de atividades econômicas secundárias da empresa.                           |
| Porte            | Não         | Classificação do porte da empresa (MEI, ME, EPP, Médio, Grande).                 |
| Categoria        | Não         | Setor de atuação da empresa (Comércio, Indústria, Serviço, Agronegócio, Outros). |
| Status           | Não         | Situação atual da empresa no sistema (Ativo ou Inativo).                         |
| Pasta            | Não         | Número da pasta física ou lógica de controle da empresa no escritório.           |
| Data de Criação  | Automático  | Data e hora em que o cadastro foi criado no sistema.                             |

#### Regras de Negócio

- O CNPJ deve ser único no sistema — não é possível cadastrar duas empresas com o mesmo CNPJ.
- A exclusão de uma empresa remove automaticamente todos os dados vinculados (endereços, contatos, representantes, diretores, produtos autorizados e licenças).
- Uma empresa pode ter múltiplos CNAEs (um primário e vários secundários).
- Cada empresa pode ser vinculada a uma Pasta de controle.

#### Relacionamentos com outros módulos

| Módulo             | Tipo de Relacionamento                                                            |
| ------------------ | --------------------------------------------------------------------------------- |
| Endereço           | Uma empresa pode ter múltiplos endereços (Matriz, Fábrica, Escritório, Cobrança). |
| Contato            | Uma empresa pode ter múltiplos contatos de tipos distintos.                       |
| Representante      | Uma empresa pode ter múltiplos representantes.                                    |
| Diretor            | Uma empresa pode ter múltiplos diretores.                                         |
| Empresa-Produto    | Uma empresa pode estar autorizada a operar com múltiplos produtos controlados.    |
| Licença            | Uma empresa pode ter múltiplas licenças junto a diferentes órgãos.                |
| Billing/Honorários | Uma empresa pode ter uma configuração de honorários vinculada.                    |
| Pasta              | Uma empresa pode estar associada a uma pasta de controle.                         |

---

### 3.2 Diretor

#### O que é e para que serve

O módulo **Diretor** registra as pessoas físicas que exercem funções de direção, gerência ou representação legal dentro de uma empresa. Essas informações são fundamentais para os processos de licenciamento, pois órgãos como IBAMA e Exército exigem a identificação dos responsáveis técnicos e legais da empresa.

#### Quem usa

Analistas e administradores responsáveis pela manutenção do cadastro das empresas clientes.

#### Funcionalidades disponíveis

- Listar todos os diretores com paginação;
- Cadastrar novo diretor;
- Editar dados de um diretor;
- Visualizar detalhes de um diretor;
- Excluir um diretor;
- Filtrar por nome e empresa.

#### Campos do Cadastro

| Campo               | Obrigatório | Descrição                                                                                  |
| ------------------- | ----------- | ------------------------------------------------------------------------------------------ |
| Nome Completo       | Sim         | Nome completo conforme documento de identidade.                                            |
| CPF                 | Sim         | Cadastro de Pessoa Física, único para cada diretor.                                        |
| RG                  | Sim         | Registro Geral (documento de identidade).                                                  |
| Cargo               | Não         | Cargo exercido na empresa (ex.: Diretor Técnico, Gerente de Operações).                    |
| Profissão           | Não         | Profissão registrada do diretor (ex.: Engenheiro Químico, Farmacêutico).                   |
| Assinante Principal | Não         | Indica se este diretor é o responsável principal pela assinatura de documentos e licenças. |
| Empresa             | Sim         | Empresa à qual este diretor está vinculado.                                                |

#### Regras de Negócio

- Uma empresa pode ter mais de um diretor cadastrado.
- O campo "Assinante Principal" identifica qual diretor assina os documentos principais. Apenas um diretor deveria ser marcado como assinante principal por empresa, embora o sistema permita múltiplos.
- O CPF é um campo sensível e deve ser preenchido com cuidado.

#### Relacionamentos com outros módulos

| Módulo  | Tipo de Relacionamento  |
| ------- | ----------------------- |
| Empresa | Pertence a uma empresa. |

---

### 3.3 Representante

#### O que é e para que serve

O módulo **Representante** registra as pessoas físicas que representam a empresa perante terceiros — podem ser vendedores, agentes comerciais, despachantes externos ou qualquer outra pessoa autorizada a representar a empresa. Diferentemente do Diretor, o Representante não precisa ser parte da estrutura societária.

#### Quem usa

Analistas e administradores responsáveis pelo cadastro das empresas.

#### Funcionalidades disponíveis

- Listar todos os representantes com paginação;
- Cadastrar novo representante;
- Editar dados de um representante;
- Visualizar detalhes;
- Excluir um representante;
- Filtrar por nome e empresa.

#### Campos do Cadastro

| Campo    | Obrigatório | Descrição                                         |
| -------- | ----------- | ------------------------------------------------- |
| Nome     | Sim         | Nome completo do representante.                   |
| Telefone | Sim         | Telefone de contato do representante.             |
| Empresa  | Sim         | Empresa à qual este representante está vinculado. |

#### Regras de Negócio

- Uma empresa pode ter múltiplos representantes cadastrados.

#### Relacionamentos com outros módulos

| Módulo  | Tipo de Relacionamento  |
| ------- | ----------------------- |
| Empresa | Pertence a uma empresa. |

---

### 3.4 Endereço

#### O que é e para que serve

O módulo **Endereço** permite registrar múltiplos endereços para uma mesma empresa, classificados por tipo (Matriz, Fábrica, Escritório, Cobrança). Essas informações são utilizadas nos processos de licenciamento e no envio de correspondências.

#### Quem usa

Analistas e administradores responsáveis pelo cadastro das empresas.

#### Funcionalidades disponíveis

- Listar todos os endereços com paginação;
- Cadastrar novo endereço;
- Editar um endereço;
- Visualizar detalhes;
- Excluir um endereço;
- Filtrar por empresa e tipo.

#### Campos do Cadastro

| Campo       | Obrigatório | Descrição                                                           |
| ----------- | ----------- | ------------------------------------------------------------------- |
| Tipo        | Sim         | Classificação do endereço: Matriz, Fábrica, Escritório ou Cobrança. |
| CEP         | Sim         | Código de Endereçamento Postal.                                     |
| Logradouro  | Sim         | Nome da rua, avenida, alameda etc.                                  |
| Número      | Sim         | Número do imóvel.                                                   |
| Complemento | Não         | Informação adicional (bloco, sala, andar etc.).                     |
| Bairro      | Sim         | Bairro ou distrito.                                                 |
| Cidade      | Sim         | Cidade/Município.                                                   |
| UF          | Sim         | Sigla do estado (máximo 2 caracteres, ex.: SP, RJ, MG).             |
| Empresa     | Sim         | Empresa à qual este endereço pertence.                              |

#### Regras de Negócio

- Uma empresa pode ter endereços de diferentes tipos simultaneamente (ex.: um endereço de Matriz e um de Fábrica).
- O campo UF aceita apenas 2 caracteres, devendo ser a sigla oficial do estado.

#### Relacionamentos com outros módulos

| Módulo  | Tipo de Relacionamento  |
| ------- | ----------------------- |
| Empresa | Pertence a uma empresa. |

---

### 3.5 Contato

#### O que é e para que serve

O módulo **Contato** armazena as informações de pessoas de contato dentro de cada empresa, classificadas por finalidade. Permite identificar rapidamente quem acionar para cada tipo de assunto: notas fiscais, cobranças, envio de mapas regulatórios ou questões gerais.

#### Quem usa

Analistas, administradores e qualquer usuário que precise se comunicar com a empresa cliente.

#### Funcionalidades disponíveis

- Listar todos os contatos com paginação;
- Cadastrar novo contato;
- Editar dados de um contato;
- Visualizar detalhes;
- Excluir um contato;
- Filtrar por empresa e tipo.

#### Campos do Cadastro

| Campo        | Obrigatório | Descrição                                                          |
| ------------ | ----------- | ------------------------------------------------------------------ |
| Nome         | Sim         | Nome completo do contato.                                          |
| Departamento | Não         | Setor ou área em que o contato atua na empresa.                    |
| Tipo         | Sim         | Finalidade do contato: NF (Nota Fiscal), Cobrança, Mapas ou Geral. |
| E-mail       | Não         | Endereço de e-mail do contato.                                     |
| Telefone     | Não         | Telefone de contato.                                               |
| Empresa      | Sim         | Empresa à qual este contato pertence.                              |

#### Regras de Negócio

- Uma empresa pode ter múltiplos contatos de diferentes tipos.
- O Tipo "NF" identifica o responsável pelo recebimento de notas fiscais.
- O Tipo "Mapas" identifica o responsável pelo recebimento de mapas regulatórios (relatórios periódicos exigidos por órgãos como IBAMA e Exército).
- O Tipo "Cobrança" identifica o responsável financeiro para questões de pagamento de honorários.

#### Relacionamentos com outros módulos

| Módulo  | Tipo de Relacionamento  |
| ------- | ----------------------- |
| Empresa | Pertence a uma empresa. |

---

### 3.6 Produto Controlado

#### O que é e para que serve

O módulo **Produto Controlado** mantém o catálogo de substâncias químicas sujeitas a controle regulatório no Brasil. Esses produtos são fiscalizados por órgãos como IBAMA, Exército, Polícia Federal e Polícia Civil, e as empresas que os utilizam precisam de autorização específica para cada substância.

Este módulo funciona como uma **tabela de referência compartilhada**: os produtos são cadastrados uma única vez e vinculados a múltiplas empresas através do módulo Empresa-Produto.

#### Quem usa

Administradores do sistema para manutenção do catálogo. Analistas consultam para vincular produtos às empresas.

#### Funcionalidades disponíveis

- Listar todos os produtos controlados com paginação;
- Cadastrar novo produto;
- Editar dados de um produto;
- Visualizar detalhes;
- Excluir um produto (se não houver empresas vinculadas);
- Filtrar por nome e código NCM.

#### Campos do Cadastro

| Campo                  | Obrigatório | Descrição                                                                      |
| ---------------------- | ----------- | ------------------------------------------------------------------------------ |
| NCM                    | Sim         | Nomenclatura Comum do Mercosul — código de classificação fiscal da substância. |
| Nome Químico           | Sim         | Nome técnico/químico da substância (ex.: Ácido Sulfúrico, Acetona).            |
| Código ONU             | Não         | Número ONU de identificação de risco para transporte de produtos perigosos.    |
| Grau de Periculosidade | Não         | Classificação do nível de risco da substância (escala numérica de 1 a 4).      |

#### Produtos Pré-cadastrados no Sistema

O sistema já vem com 15 produtos controlados cadastrados por padrão:

| Nome Químico      | NCM        | Código ONU | Grau |
| ----------------- | ---------- | ---------- | ---- |
| Ácido Sulfúrico   | 2807.00.10 | 1830       | 3    |
| Acetona           | 2914.11.00 | 1090       | 2    |
| Amônia Anidra     | 2814.10.00 | 1005       | 3    |
| Cloro             | 2801.10.00 | 1017       | 4    |
| Nitrato de Amônio | 3102.30.00 | 1942       | 1    |
| Ácido Clorídrico  | 2806.10.10 | 1789       | 3    |
| Éter Etílico      | 2909.11.00 | 1155       | 3    |
| Tolueno           | 2902.30.00 | 1294       | 3    |
| Acetato de Etila  | 2915.31.00 | 1173       | 2    |
| Clorofórmio       | 2903.13.00 | 1888       | 3    |
| Benzocaína        | 2922.49.20 | —          | 1    |
| Cafeína           | 2939.30.20 | —          | 1    |
| Lidocaína         | 2924.29.91 | —          | 1    |
| Ácido Acético     | 2915.21.00 | 2789       | 2    |
| Metiletilcetona   | 2914.12.00 | 1193       | 3    |

#### Regras de Negócio

- O NCM deve ser único no cadastro — não é possível cadastrar o mesmo produto duas vezes.
- O Grau de Periculosidade varia de 1 (menor risco) a 4 (maior risco), com base na classificação regulatória.
- Produtos cadastrados aqui são referenciados pelo módulo Empresa-Produto para indicar quais substâncias cada empresa está autorizada a usar.

#### Relacionamentos com outros módulos

| Módulo          | Tipo de Relacionamento                                                    |
| --------------- | ------------------------------------------------------------------------- |
| Empresa-Produto | Um produto pode estar vinculado a várias empresas, com cotas individuais. |

---

### 3.7 Empresa-Produto (Autorização de Produto)

#### O que é e para que serve

O módulo **Empresa-Produto** representa a autorização formal de uma empresa para operar com um determinado produto controlado, dentro de uma cota máxima anual definida. É a ligação entre a Empresa e o Produto Controlado, registrando quanto daquela substância a empresa está legalmente autorizada a comprar, armazenar ou utilizar por ano.

#### Quem usa

Analistas e administradores que gerenciam os processos de licenciamento de cada empresa.

#### Funcionalidades disponíveis

- Listar todas as autorizações de produto com paginação;
- Cadastrar nova autorização (vincular empresa a produto);
- Editar dados de uma autorização (principalmente a cota);
- Visualizar detalhes;
- Excluir uma autorização;
- Filtrar por empresa e produto.

#### Campos do Cadastro

| Campo                | Obrigatório | Descrição                                                                          |
| -------------------- | ----------- | ---------------------------------------------------------------------------------- |
| Empresa              | Sim         | Empresa que recebe a autorização.                                                  |
| Produto              | Sim         | Produto controlado para o qual a autorização é concedida.                          |
| Cota Máxima (Kg/Ano) | Não         | Quantidade máxima em quilogramas que a empresa pode consumir ou armazenar por ano. |

#### Regras de Negócio

- Uma empresa pode estar autorizada para múltiplos produtos controlados.
- Um mesmo produto pode ter autorizações para múltiplas empresas, com cotas diferentes para cada uma.
- A cota máxima é expressa em quilogramas por ano (Kg/Ano), conforme exigência regulatória.
- A autorização de produto é um pré-requisito para o licenciamento junto aos órgãos reguladores.

#### Relacionamentos com outros módulos

| Módulo             | Tipo de Relacionamento             |
| ------------------ | ---------------------------------- |
| Empresa            | Pertence a uma empresa.            |
| Produto Controlado | Referencia um produto do catálogo. |

---

### 3.8 Licença

#### O que é e para que serve

O módulo **Licença** é o coração operacional do Despacho Control. Registra cada licença, alvará, certificado ou autorização obtida (ou em processo de obtenção) junto a órgãos reguladores como IBAMA, Exército, Polícia Civil e Polícia Federal. Cada licença tem datas de vigência, protocolos, status de acompanhamento e pode armazenar os documentos originais.

#### Quem usa

Analistas e administradores que acompanham os processos de licenciamento. Gestores que precisam monitorar vencimentos e status.

#### Funcionalidades disponíveis

- Listar todas as licenças com paginação;
- Cadastrar nova licença;
- Editar dados de uma licença;
- Visualizar detalhes completos;
- Excluir uma licença;
- Filtrar por empresa, órgão emissor, status e datas;
- Fazer upload de documentos (apostilamento, informações úteis, observações);
- Visualizar e baixar documentos anexados.

#### Campos do Cadastro

| Campo                  | Obrigatório | Descrição                                                                                        |
| ---------------------- | ----------- | ------------------------------------------------------------------------------------------------ |
| Empresa                | Sim         | Empresa titular da licença.                                                                      |
| Órgão                  | Sim         | Órgão regulador emissor da licença (IBAMA, Exército, PC, PF).                                    |
| Serviço                | Sim         | Descrição do tipo de serviço ou autorização (ex.: Licença de Operação, Certificado de Registro). |
| Operação               | Sim         | Tipo de operação do processo: Concessão (novo), Renovação ou Alteração.                          |
| Motivos de Alteração   | Não         | Descrição dos motivos quando a operação for do tipo Alteração.                                   |
| Número da Licença      | Não         | Número oficial da licença emitida pelo órgão.                                                    |
| Número do Protocolo    | Não         | Número do protocolo de acompanhamento do processo.                                               |
| Status                 | Sim         | Situação atual da licença: Vigente, Vencida, Em Renovação ou Cancelada.                          |
| Data de Emissão        | Não         | Data em que a licença foi emitida pelo órgão.                                                    |
| Data de Vencimento     | Não         | Data até quando a licença é válida.                                                              |
| Data Limite de Retorno | Não         | Prazo máximo para resposta ou retorno de documentação ao órgão.                                  |
| Valor da Taxa          | Não         | Valor da taxa paga ao órgão para emissão ou renovação.                                           |
| Apostilamento          | Não         | Documento PDF com o apostilamento oficial da licença (upload de arquivo).                        |
| Informações Úteis      | Não         | Documentos ou textos com informações adicionais relevantes (upload de arquivo).                  |
| Observações            | Não         | Anotações internas sobre o processo (upload de arquivo ou texto).                                |

#### Documentos e Armazenamento

O sistema suporta o armazenamento de arquivos vinculados a cada licença:

- **Apostilamento:** documento oficial emitido pelo órgão regulador;
- **Informações Úteis:** instruções, orientações e comunicados relacionados ao processo;
- **Observações:** notas internas da equipe sobre o andamento do processo.

Os arquivos armazenados podem ser disponibilizados para download pelo Portal do Cliente, com marca d'água personalizada.

#### Regras de Negócio

- Uma empresa pode ter múltiplas licenças em diferentes órgãos e com diferentes status.
- A data de vencimento é crítica: licenças com status "Vencida" precisam de atenção imediata.
- O campo "Data Limite de Retorno" controla prazos processuais — é diferente da data de vencimento da licença.
- Quando a operação for "Alteração", o campo "Motivos de Alteração" deve ser preenchido para registro histórico.
- O Portal do Cliente permite que a empresa acesse os documentos da própria licença, com marca d'água de segurança.

#### Relacionamentos com outros módulos

| Módulo             | Tipo de Relacionamento                                |
| ------------------ | ----------------------------------------------------- |
| Empresa            | Pertence a uma empresa.                               |
| Portal do Cliente  | Documentos de licença podem ser baixados pelo Portal. |
| Documento Metadata | Metadados de arquivos enviados ficam registrados.     |

---

### 3.9 Task / Lembrete

#### O que é e para que serve

O módulo **Task / Lembrete** é uma lista de tarefas e lembretes para a equipe interna. Permite criar atividades com prazo definido, atribuir a um usuário responsável e acompanhar a conclusão. É especialmente útil para controlar atividades associadas ao acompanhamento de processos de licenciamento.

#### Quem usa

Todos os usuários internos do sistema que precisam gerenciar suas atividades.

#### Funcionalidades disponíveis

- Listar todas as tarefas com paginação;
- Criar nova tarefa/lembrete;
- Editar uma tarefa;
- Visualizar detalhes;
- Excluir uma tarefa;
- Filtrar por status, responsável e data de vencimento.

#### Campos do Cadastro

| Campo              | Obrigatório | Descrição                                                      |
| ------------------ | ----------- | -------------------------------------------------------------- |
| Título             | Sim         | Descrição curta e objetiva da tarefa ou lembrete.              |
| Descrição          | Não         | Detalhamento da tarefa, com informações adicionais relevantes. |
| Data de Vencimento | Não         | Data e hora limite para conclusão da tarefa.                   |
| Status             | Sim         | Situação atual: Pendente ou Concluído.                         |
| Responsável        | Não         | Usuário do sistema ao qual a tarefa está atribuída.            |

#### Regras de Negócio

- Uma tarefa pode ser criada sem um responsável definido (tarefa "livre" na fila).
- O status inicial de uma nova tarefa é sempre "Pendente".
- A mudança de status para "Concluído" deve ser feita manualmente pelo responsável.
- As tarefas não têm vínculo direto com uma empresa específica no modelo atual — são lembretes gerais da equipe.

#### Relacionamentos com outros módulos

| Módulo  | Tipo de Relacionamento                                    |
| ------- | --------------------------------------------------------- |
| Usuário | Pode ser atribuída a um usuário do sistema (responsável). |

---

### 3.10 Billing / Honorários

#### O que é e para que serve

O módulo **Billing / Honorários** registra as condições de cobrança dos serviços prestados para cada empresa cliente. Define o tipo de cobrança (recorrente ou por serviço), o valor base dos honorários e o dia do mês em que o vencimento ocorre.

#### Quem usa

Usuários com permissão de acesso ao módulo financeiro (FINANCE_VIEW, FINANCE_EDIT).

#### Funcionalidades disponíveis

- Listar todos os registros de honorários com paginação;
- Cadastrar configuração de honorários para uma empresa;
- Editar dados de honorários;
- Visualizar detalhes;
- Excluir um registro;
- Filtrar por empresa.

#### Campos do Cadastro

| Campo             | Obrigatório | Descrição                                                                       |
| ----------------- | ----------- | ------------------------------------------------------------------------------- |
| Empresa           | Sim         | Empresa à qual a configuração de honorários se aplica.                          |
| Tipo de Cobrança  | Sim         | Modalidade de cobrança: Recorrente (mensalidade) ou Por Serviço (por processo). |
| Valor Base        | Não         | Valor em reais dos honorários (ex.: R$ 500,00).                                 |
| Dia do Vencimento | Não         | Dia do mês em que a cobrança deve ser feita (ex.: dia 10).                      |

#### Regras de Negócio

- O acesso a este módulo é controlado por permissões específicas (FINANCE_VIEW e FINANCE_EDIT), garantindo que informações financeiras sejam visíveis apenas para quem precisa.
- O "Tipo de Cobrança" indica a lógica de faturamento: clientes recorrentes pagam uma mensalidade fixa, enquanto clientes por serviço são cobrados a cada processo concluído.

#### Relacionamentos com outros módulos

| Módulo  | Tipo de Relacionamento           |
| ------- | -------------------------------- |
| Empresa | Vinculado a uma empresa cliente. |

---

### 3.11 Pasta

#### O que é e para que serve

O módulo **Pasta** representa o controle de pastas físicas ou lógicas utilizadas para organizar a documentação das empresas no escritório. Cada pasta tem um número único e pode ser vinculada a uma empresa, servindo como referência de localização física dos documentos.

#### Quem usa

Administradores e analistas que gerenciam o arquivo físico do escritório.

#### Funcionalidades disponíveis

- Listar todas as pastas;
- Cadastrar nova pasta;
- Editar o número de uma pasta;
- Visualizar detalhes;
- Excluir uma pasta.

#### Campos do Cadastro

| Campo  | Obrigatório | Descrição                                                                              |
| ------ | ----------- | -------------------------------------------------------------------------------------- |
| Número | Sim         | Número único de identificação da pasta. Não pode haver duas pastas com o mesmo número. |

#### Regras de Negócio

- O número da pasta deve ser único no sistema.
- Uma pasta pode ser vinculada a uma empresa no cadastro da empresa (campo "Pasta").
- Uma mesma pasta não deve ser associada a mais de uma empresa.

#### Relacionamentos com outros módulos

| Módulo  | Tipo de Relacionamento                      |
| ------- | ------------------------------------------- |
| Empresa | Uma empresa pode ser vinculada a uma pasta. |

---

## 4. ADMINISTRAÇÃO DO SISTEMA

### 4.1 Gestão de Usuários

A gestão de usuários é acessível pelo menu **Administração > Gerenciamento de Usuário** e é restrita a usuários com perfil de administrador.

#### Funcionalidades de Gestão de Usuários

- **Listar usuários:** visualizar todos os usuários cadastrados, com informações de login, nome, e-mail e status;
- **Criar usuário:** cadastrar novo usuário com definição de perfil e grupo de permissões;
- **Editar usuário:** atualizar dados cadastrais, status (ativo/inativo) e grupo de permissões;
- **Ativar/Desativar:** habilitar ou bloquear o acesso de um usuário sem excluí-lo;
- **Redefinir senha:** disparar processo de redefinição de senha por e-mail.

#### Campos do Cadastro de Usuário

| Campo               | Descrição                                                    |
| ------------------- | ------------------------------------------------------------ |
| Login               | Nome de usuário para acesso (único).                         |
| Primeiro Nome       | Primeiro nome do usuário.                                    |
| Sobrenome           | Sobrenome do usuário.                                        |
| E-mail              | Endereço de e-mail (único).                                  |
| Ativo               | Indica se o usuário pode acessar o sistema.                  |
| Idioma              | Idioma de preferência da interface (padrão: pt-br).          |
| Perfis de Acesso    | Nível de acesso: ROLE_USER, ROLE_ADMIN ou ROLE_ADMIN_MASTER. |
| Grupo de Permissões | Grupo de permissões granulares vinculado ao usuário.         |
| Fonte Grande        | Preferência de acessibilidade para texto em tamanho maior.   |
| Família de Fonte    | Preferência de acessibilidade para tipo de fonte.            |
| Tamanho de Fonte    | Preferência de acessibilidade para tamanho da fonte.         |

#### Usuário Padrão do Sistema

O sistema cria automaticamente um usuário administrador inicial:

| Campo  | Valor                                      |
| ------ | ------------------------------------------ |
| Login  | admin                                      |
| Perfil | ROLE_ADMIN_MASTER + ROLE_ADMIN + ROLE_USER |
| Grupo  | Master Admin (acesso total)                |
| Idioma | pt-br                                      |

> **Atenção:** A senha do usuário administrador deve ser alterada imediatamente após o primeiro acesso em produção.

---

### 4.2 Grupos de Permissão (Role Groups)

Os **Grupos de Permissão** permitem criar perfis personalizados que agrupam um conjunto de permissões específicas. Um usuário pode ser associado a um grupo, herdando todas as permissões desse grupo.

#### Campos do Cadastro de Grupo de Permissão

| Campo                       | Descrição                                                                                                           |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Nome                        | Nome identificador do grupo (ex.: "Analista Financeiro", "Consultor").                                              |
| Descrição                   | Descrição detalhada do propósito do grupo.                                                                          |
| Acesso Total (Admin Master) | Flag especial que concede acesso irrestrito a todo o sistema, sem necessidade de configurar permissões individuais. |
| Permissões (Role Items)     | Lista de permissões granulares incluídas neste grupo.                                                               |
| Usuários                    | Lista de usuários vinculados ao grupo.                                                                              |

#### Exemplos de Grupos Sugeridos

| Grupo                | Permissões Típicas                         |
| -------------------- | ------------------------------------------ |
| Master Admin         | Acesso Total habilitado                    |
| Analista de Licenças | STORAGE_VIEW, STORAGE_EDIT, STORAGE_UPLOAD |
| Analista Financeiro  | FINANCE_VIEW, FINANCE_EDIT                 |
| Gestor Financeiro    | FINANCE_VIEW, FINANCE_EDIT, FINANCE_ADMIN  |
| Consultor de Portal  | PORTAL_ADMIN                               |
| Visualizador         | STORAGE_VIEW, FINANCE_VIEW, ROLE_USER_VIEW |

---

### 4.3 Itens de Permissão (Role Items)

Os **Itens de Permissão** são as unidades básicas do sistema de controle de acesso granular. Cada item representa uma ação específica que pode ser realizada no sistema.

#### Campos do Cadastro de Item de Permissão

| Campo                     | Descrição                                                                                     |
| ------------------------- | --------------------------------------------------------------------------------------------- |
| Chave da Ação (actionKey) | Código único que identifica a permissão (ex.: FINANCE_VIEW). Usado internamente pelo sistema. |
| Rótulo/Descrição          | Texto descritivo em linguagem humana (ex.: "Visualizar Financeiro").                          |

#### Permissões do Sistema

| Chave da Ação  | Descrição                                                                     |
| -------------- | ----------------------------------------------------------------------------- |
| FINANCE_VIEW   | Visualizar Financeiro — permite ver os dados de honorários.                   |
| FINANCE_EDIT   | Editar Financeiro — permite criar e editar configurações de honorários.       |
| FINANCE_ADMIN  | Administrar Financeiro — acesso completo ao módulo financeiro.                |
| STORAGE_VIEW   | Visualizar Arquivos/Licenças — permite ver documentos anexados.               |
| STORAGE_EDIT   | Editar Arquivos/Licenças — permite gerenciar documentos.                      |
| STORAGE_UPLOAD | Upload de Documentos — permite enviar novos arquivos.                         |
| PORTAL_ADMIN   | Administrar Portal de Cliente — gerencia usuários e acesso ao portal externo. |
| ROLE_USER_VIEW | Visualizar Usuários — permite ver a lista de usuários do sistema.             |

---

## 5. PORTAL DO CLIENTE (ACESSO EXTERNO)

### O que é o Portal

O **Portal do Cliente** é uma interface de acesso externo e restrito destinada às empresas clientes. Por meio do Portal, uma empresa pode visualizar os dados e documentos relacionados aos seus próprios processos de licenciamento, sem ter acesso ao back-office interno do Despacho Control.

O Portal é completamente separado do sistema principal: tem sua própria tela de login, seus próprios usuários e acessa apenas as informações da empresa à qual o usuário está vinculado.

### Quem acessa

Usuários do tipo **Portal User** — criados especificamente para cada empresa cliente que deve ter acesso ao portal. Cada usuário do portal é vinculado a uma única empresa e só pode ver os dados dessa empresa.

### Como funciona o acesso

1. O administrador do Despacho Control cria um usuário de portal e o associa a uma empresa;
2. O cliente recebe suas credenciais de acesso (login e senha);
3. O cliente acessa o portal em uma URL específica e faz login com suas credenciais;
4. O sistema autentica o cliente e fornece acesso apenas aos dados da empresa vinculada;
5. O último acesso é registrado automaticamente, assim como o número de downloads realizados.

### O que pode ser visualizado no Portal

| Funcionalidade             | Descrição                                                                          |
| -------------------------- | ---------------------------------------------------------------------------------- |
| **Dashboard de Métricas**  | Painel com o total de licenças cadastradas e quantas estão próximas do vencimento. |
| **Download de Documentos** | Permite baixar os documentos de licenças (apostilamentos) em formato PDF.          |

### Marca d'Água de Segurança

Todos os documentos baixados pelo Portal do Cliente recebem automaticamente uma **marca d'água personalizada** com o login do usuário que realizou o download. Isso garante rastreabilidade e inibe o uso indevido de documentos.

A marca d'água é aplicada dinamicamente em todas as páginas do PDF, com o texto em diagonal, semitransparente, no formato:

> "LICENÇA DE: [login do usuário]"

### Controle de Downloads

O sistema registra automaticamente o número de downloads realizados por cada usuário do portal, permitindo auditoria e controle de uso.

---

## 6. FLUXOS DE TRABALHO PRINCIPAIS

### 6.1 Fluxo de Cadastro de Nova Empresa

Este fluxo descreve o processo completo para registrar uma nova empresa cliente no sistema:

```
PASSO 1 — DADOS BÁSICOS DA EMPRESA
   ↓
   Acessar menu: Empresa > Criar novo Empresa
   Preencher: Razão Social, Nome Fantasia, CNPJ (obrigatórios)
   Preencher opcionais: IE, IM, CNAE, Porte, Categoria
   Definir Status como "Ativo"
   Vincular a uma Pasta (se houver controle físico)
   Salvar

PASSO 2 — ENDEREÇO(S)
   ↓
   Acessar menu: Endereco > Criar novo Endereco
   Selecionar a empresa recém-cadastrada
   Definir o Tipo (Matriz obrigatoriamente)
   Preencher os dados do endereço: CEP, Logradouro, Número, Bairro, Cidade, UF
   Salvar
   (Repetir para outros endereços, se necessário)

PASSO 3 — DIRETOR(ES)
   ↓
   Acessar menu: Diretor > Criar novo Diretor
   Selecionar a empresa
   Preencher: Nome Completo, CPF, RG (obrigatórios)
   Preencher: Cargo, Profissão (se disponível)
   Marcar o Assinante Principal
   Salvar

PASSO 4 — REPRESENTANTE(S)
   ↓
   Acessar menu: Representante > Criar novo Representante
   Selecionar a empresa
   Preencher: Nome, Telefone
   Salvar

PASSO 5 — CONTATO(S)
   ↓
   Acessar menu: Contato > Criar novo Contato
   Selecionar a empresa
   Preencher: Nome, Tipo (NF, Cobrança, Mapas, Geral), E-mail/Telefone
   Salvar
   (Repetir para cada tipo de contato necessário)

PASSO 6 — PRODUTOS CONTROLADOS (se aplicável)
   ↓
   Verificar se os produtos que a empresa usa estão no catálogo de Produto Controlado
   Se não estiver, cadastrá-lo em: Produto Controlado > Criar novo
   Acessar: Empresa Produto > Criar novo Empresa Produto
   Selecionar a empresa e o produto
   Informar a Cota Máxima Kg/Ano
   Salvar

PASSO 7 — CONFIGURAÇÃO DE HONORÁRIOS (se aplicável)
   ↓
   Acessar menu: Honorários e Faturamento > Criar novo Honorário
   Selecionar a empresa
   Definir: Tipo de Cobrança, Valor Base, Dia do Vencimento
   Salvar

EMPRESA CADASTRADA COM SUCESSO
```

---

### 6.2 Fluxo de Gestão de Licença

Este fluxo descreve o ciclo de vida de uma licença no sistema:

```
ETAPA 1 — ABERTURA DE PROCESSO (CONCESSÃO)
   ↓
   Acessar menu: Licenca > Criar novo Licenca
   Selecionar a Empresa
   Definir Órgão (IBAMA, Exército, PC, PF)
   Definir Serviço (descrição do que está sendo solicitado)
   Definir Operação = CONCESSAO
   Informar Número do Protocolo (quando disponível)
   Definir Status = EM_RENOVACAO (aguardando análise)
   Salvar

ETAPA 2 — ACOMPANHAMENTO
   ↓
   Durante o processo, atualizar:
   - Número do Protocolo (quando fornecido pelo órgão)
   - Observações (notas de acompanhamento)
   - Data Limite de Retorno (se o órgão solicitar documentação)
   Fazer upload de documentos quando necessário

ETAPA 3 — LICENÇA EMITIDA
   ↓
   Ao receber a licença aprovada:
   Preencher: Número da Licença, Data de Emissão, Data de Vencimento
   Fazer upload do Apostilamento (documento oficial)
   Atualizar Status = VIGENTE
   Salvar

ETAPA 4 — MONITORAMENTO DE VENCIMENTO
   ↓
   Acompanhar o painel de licenças periodicamente
   Licenças próximas do vencimento devem ter processo de renovação iniciado
   Criar Task/Lembrete para a equipe responsável pela renovação

ETAPA 5 — RENOVAÇÃO
   ↓
   Criar nova Licença com Operação = RENOVACAO
   (ou editar a existente, alterando Status = EM_RENOVACAO)
   Seguir os passos da Etapa 1 com o novo processo
   Quando aprovada, atualizar o Número e as Datas

ETAPA 6 — VENCIDA OU CANCELADA
   ↓
   Se a licença venceu sem renovação: Status = VENCIDA
   Se foi revogada pelo órgão: Status = CANCELADA
   Registrar observações sobre o motivo
```

---

### 6.3 Fluxo de Acompanhamento de Tarefas e Lembretes

Este fluxo descreve como a equipe usa o módulo de Task/Lembrete para organizar as atividades:

```
CRIAÇÃO DE TAREFA
   ↓
   Acessar menu: Task Lembrete > Criar novo Task Lembrete
   Preencher: Título (obrigatório), Descrição (detalhes)
   Definir: Data de Vencimento (prazo)
   Definir: Responsável (usuário da equipe)
   Status inicial = PENDENTE
   Salvar

ATRIBUIÇÃO E EXECUÇÃO
   ↓
   O responsável visualiza suas tarefas pendentes
   Realiza a atividade conforme descrito
   Registra notas na Descrição, se necessário

CONCLUSÃO
   ↓
   O responsável edita a tarefa
   Altera Status = CONCLUIDO
   Salva

EXEMPLOS DE USO PRÁTICO
   - "Solicitar renovação da licença IBAMA — Empresa XYZ — vence em 30/03/2026"
   - "Enviar documentação complementar ao Exército — protocolo 12345"
   - "Ligar para contato de NF da empresa ABC para confirmar recebimento"
   - "Preparar relatório de mapas mensais — vencimento: dia 15"
```

---

## 7. ENUMERAÇÕES E TABELAS DE REFERÊNCIA

Esta seção lista todos os tipos fixos de dados disponíveis no sistema, com suas descrições para uso no preenchimento de formulários.

---

### 7.1 Status da Empresa

Indica a situação atual de uma empresa no sistema.

| Valor   | Descrição                                                                                |
| ------- | ---------------------------------------------------------------------------------------- |
| ATIVO   | A empresa está ativa e em operação. Processos podem ser criados e gerenciados.           |
| INATIVO | A empresa foi desativada. O cadastro é mantido para histórico, mas não está em operação. |

---

### 7.2 Status da Licença

Indica a situação atual de uma licença ou autorização.

| Valor        | Descrição                                                                           |
| ------------ | ----------------------------------------------------------------------------------- |
| VIGENTE      | A licença está válida e dentro do prazo de validade.                                |
| VENCIDA      | A licença passou da data de vencimento e não foi renovada. Requer atenção imediata. |
| EM_RENOVACAO | O processo de renovação foi iniciado e está em andamento junto ao órgão emissor.    |
| CANCELADA    | A licença foi cancelada ou revogada pelo órgão emissor.                             |

---

### 7.3 Status da Tarefa

Indica o estado atual de uma tarefa ou lembrete.

| Valor     | Descrição                                                   |
| --------- | ----------------------------------------------------------- |
| PENDENTE  | A tarefa ainda não foi concluída. Está aguardando execução. |
| CONCLUIDO | A tarefa foi executada e finalizada pelo responsável.       |

---

### 7.4 Tipo de Endereço

Classifica a finalidade de um endereço cadastrado para a empresa.

| Valor      | Descrição                                                      |
| ---------- | -------------------------------------------------------------- |
| MATRIZ     | Endereço da sede principal da empresa.                         |
| FABRICA    | Endereço de unidade industrial ou de produção.                 |
| ESCRITORIO | Endereço de escritório administrativo ou filial.               |
| COBRANCA   | Endereço para envio de correspondências de cobrança e faturas. |

---

### 7.5 Tipo de Contato

Classifica a finalidade do contato cadastrado dentro da empresa.

| Valor    | Descrição                                                                   |
| -------- | --------------------------------------------------------------------------- |
| NF       | Contato responsável por questões relacionadas a Notas Fiscais.              |
| COBRANCA | Contato responsável por questões financeiras e de cobrança de honorários.   |
| MAPAS    | Contato responsável por receber relatórios e mapas regulatórios periódicos. |
| GERAL    | Contato para assuntos gerais não classificados nas categorias acima.        |

---

### 7.6 Tipo de Operação (Licença)

Indica a natureza da operação para a qual a licença está sendo processada.

| Valor     | Descrição                                                                                                 |
| --------- | --------------------------------------------------------------------------------------------------------- |
| CONCESSAO | Primeira emissão da licença — processo inicial para uma autorização nova.                                 |
| RENOVACAO | Renovação de uma licença existente antes ou após seu vencimento.                                          |
| ALTERACAO | Alteração nos dados ou condições de uma licença já vigente (ex.: mudança de endereço, ampliação de cota). |

---

### 7.7 Órgão Emissor

Indica qual órgão regulador emite ou controla a licença.

| Valor    | Descrição                                                                                                                                                       |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| IBAMA    | Instituto Brasileiro do Meio Ambiente e dos Recursos Naturais Renováveis. Responsável por licenças ambientais e de produtos químicos de impacto ambiental.      |
| EXERCITO | Exército Brasileiro — Departamento de Fiscalização de Produtos Controlados (DFPC). Responsável pelo controle de explosivos, armas e produtos de uso controlado. |
| PC       | Polícia Civil. Responsável por autorizações de produtos controlados em âmbito estadual.                                                                         |
| PF       | Polícia Federal. Responsável por autorizações de produtos químicos controlados em âmbito federal, especialmente substâncias precursoras de entorpecentes.       |

---

### 7.8 Porte da Empresa

Classifica o tamanho da empresa conforme a legislação brasileira.

| Valor  | Descrição                                                                       |
| ------ | ------------------------------------------------------------------------------- |
| MEI    | Microempreendedor Individual — faturamento anual de até R$ 81 mil.              |
| ME     | Microempresa — faturamento anual de até R$ 360 mil.                             |
| EPP    | Empresa de Pequeno Porte — faturamento anual entre R$ 360 mil e R$ 4,8 milhões. |
| MEDIO  | Empresa de médio porte — faturamento acima de EPP e abaixo de Grande.           |
| GRANDE | Grande empresa — alto faturamento e/ou grande número de funcionários.           |

---

### 7.9 Categoria da Empresa

Classifica o setor de atuação econômica da empresa.

| Valor       | Descrição                                                              |
| ----------- | ---------------------------------------------------------------------- |
| COMERCIO    | Empresa do setor comercial (compra e venda de produtos).               |
| INDUSTRIA   | Empresa do setor industrial (fabricação ou transformação de produtos). |
| SERVICO     | Empresa do setor de serviços.                                          |
| AGRONEGOCIO | Empresa do setor agrícola, pecuário ou agroindustrial.                 |
| OUTROS      | Empresa cujo setor não se enquadra nas categorias acima.               |

---

### 7.10 Grau de Periculosidade (Produto Controlado)

Classifica o nível de risco de uma substância química controlada.

| Valor | Descrição                                                                                      |
| ----- | ---------------------------------------------------------------------------------------------- |
| 1     | Baixo risco — substâncias com menor potencial de dano (ex.: Cafeína, Benzocaína).              |
| 2     | Risco moderado — substâncias que requerem cuidados básicos (ex.: Acetona, Ácido Acético).      |
| 3     | Alto risco — substâncias de alta periculosidade (ex.: Ácido Sulfúrico, Tolueno, Éter Etílico). |
| 4     | Risco extremo — substâncias muito perigosas com controle máximo (ex.: Cloro).                  |

---

## 8. GLOSSÁRIO

| Termo                               | Definição                                                                                                                                                                                  |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Apostilamento**                   | Documento oficial emitido pelo órgão regulador que autentica ou averbação uma licença ou autorização. No sistema, é armazenado como arquivo PDF vinculado a uma licença.                   |
| **Autoridade (Authority)**          | Perfil de acesso de sistema (ROLE_ADMIN, ROLE_USER etc.) que define o nível macro de permissões de um usuário.                                                                             |
| **CNAE**                            | Classificação Nacional de Atividades Econômicas — código que identifica o ramo de atividade econômica de uma empresa. Uma empresa pode ter um CNAE primário e múltiplos CNAEs secundários. |
| **CNPJ**                            | Cadastro Nacional de Pessoa Jurídica — número único que identifica uma empresa perante a Receita Federal do Brasil.                                                                        |
| **Cota Máxima (Kg/Ano)**            | Quantidade máxima de um produto controlado, em quilogramas por ano, que uma empresa está legalmente autorizada a adquirir, armazenar ou utilizar.                                          |
| **CPF**                             | Cadastro de Pessoa Física — documento de identificação emitido pela Receita Federal do Brasil.                                                                                             |
| **Data de Emissão**                 | Data em que o órgão regulador emitiu oficialmente a licença ou autorização.                                                                                                                |
| **Data de Vencimento**              | Data até quando uma licença é válida. Após essa data, a licença passa ao status "Vencida".                                                                                                 |
| **Data Limite de Retorno**          | Prazo máximo para que a empresa ou o despachante retorne documentação ou informações ao órgão regulador durante um processo em andamento.                                                  |
| **Delegacia**                       | Unidade local de um órgão regulador (IBAMA, Exército, PC, PF) que responde por uma determinada região geográfica.                                                                          |
| **Despachante**                     | Profissional especializado em representar empresas junto a órgãos reguladores para obtenção e renovação de licenças e autorizações.                                                        |
| **DFPC**                            | Departamento de Fiscalização de Produtos Controlados — departamento do Exército Brasileiro responsável pelo controle de explosivos e substâncias de uso restrito.                          |
| **Documento Metadata**              | Registro técnico que armazena os metadados (URL, tipo, data de upload) de um arquivo enviado ao sistema, vinculado a uma empresa ou licença.                                               |
| **EPP**                             | Empresa de Pequeno Porte — classificação tributária para empresas com faturamento anual entre R$ 360 mil e R$ 4,8 milhões.                                                                 |
| **Grupo de Permissão (Role Group)** | Conjunto de permissões granulares agrupadas sob um nome. Um usuário associado a um grupo herda todas as permissões desse grupo.                                                            |
| **IBAMA**                           | Instituto Brasileiro do Meio Ambiente e dos Recursos Naturais Renováveis — órgão federal responsável pela fiscalização ambiental e licenciamento de produtos químicos.                     |
| **IE**                              | Inscrição Estadual — número de cadastro da empresa no sistema tributário estadual, obrigatório para empresas que comercializam produtos.                                                   |
| **IM**                              | Inscrição Municipal — número de cadastro da empresa no sistema tributário municipal, especialmente para prestadores de serviços.                                                           |
| **Item de Permissão (Role Item)**   | Unidade básica de controle de acesso. Representa uma ação específica no sistema (ex.: FINANCE_VIEW). É agrupado em Grupos de Permissão.                                                    |
| **Login Schedule**                  | Configuração de horários e dias da semana em que um usuário específico está autorizado a acessar o sistema.                                                                                |
| **Marca d'Água (Watermark)**        | Texto impresso de forma semitransparente em diagonal sobre documentos PDF, identificando quem realizou o download. Garante rastreabilidade de uso.                                         |
| **Master Admin**                    | Grupo de permissão padrão com acesso total ao sistema, criado automaticamente na instalação.                                                                                               |
| **ME**                              | Microempresa — empresa com faturamento anual de até R$ 360 mil.                                                                                                                            |
| **MEI**                             | Microempreendedor Individual — pessoa física que trabalha por conta própria e possui receita anual de até R$ 81 mil.                                                                       |
| **NCM**                             | Nomenclatura Comum do Mercosul — sistema de codificação de mercadorias utilizado no Brasil e nos países do Mercosul para classificação fiscal de produtos.                                 |
| **Número do Protocolo**             | Número gerado pelo órgão regulador para identificar e acompanhar um processo de licenciamento em andamento.                                                                                |
| **ONU Code**                        | Número da ONU (Organização das Nações Unidas) para identificação de substâncias perigosas no transporte — utilizado em rótulos e documentos de transporte de produtos químicos.            |
| **Pasta**                           | Referência a um arquivo físico ou lógico de controle onde são guardados os documentos de uma empresa. O número da pasta no sistema corresponde ao número físico da pasta no escritório.    |
| **PF**                              | Polícia Federal — órgão responsável pela autorização e controle de substâncias precursoras de entorpecentes em âmbito federal.                                                             |
| **PC**                              | Polícia Civil — órgão responsável pela fiscalização e autorização de produtos controlados em âmbito estadual.                                                                              |
| **Portal do Cliente**               | Interface web de acesso externo e restrito para as empresas clientes visualizarem seus documentos de licenciamento.                                                                        |
| **Portal User**                     | Tipo de usuário exclusivo do Portal do Cliente, vinculado a uma empresa específica e sem acesso ao sistema interno.                                                                        |
| **Produto Controlado**              | Substância química cuja aquisição, armazenamento, uso ou transporte é regulamentado por órgãos governamentais no Brasil.                                                                   |
| **RG**                              | Registro Geral — documento de identificação civil emitido pelas Secretarias de Segurança Pública dos estados.                                                                              |
| **Role Group**                      | Ver "Grupo de Permissão".                                                                                                                                                                  |
| **Role Item**                       | Ver "Item de Permissão".                                                                                                                                                                   |
| **ROLE_ADMIN**                      | Perfil de administrador do sistema — acesso a funcionalidades de gestão de usuários e configurações gerais.                                                                                |
| **ROLE_ADMIN_MASTER**               | Perfil de administrador master — acesso irrestrito a todas as funcionalidades do sistema.                                                                                                  |
| **ROLE_USER**                       | Perfil de usuário padrão — acesso básico ao sistema, com permissões definidas pelo Grupo de Permissão associado.                                                                           |
| **Status da Licença**               | Situação atual de uma licença: Vigente, Vencida, Em Renovação ou Cancelada.                                                                                                                |
| **Task/Lembrete**                   | Atividade ou anotação criada no sistema para acompanhamento da equipe interna, com prazo e responsável definidos.                                                                          |
| **Template de Arquivo**             | Arquivo modelo (template) armazenado no sistema para uso em processos padronizados (ex.: formulários pré-preenchidos).                                                                     |
| **UF**                              | Unidade Federativa — sigla do estado brasileiro (ex.: SP, RJ, MG, RS).                                                                                                                     |

---

_Documentação gerada em março de 2026 com base na análise do código-fonte e estrutura do sistema Despacho Control._
_Desenvolvido por DevsApp._
