# Documentação Técnica — Despacho Control

**Versão:** 0.0.1
**Data:** 2026-03-20
**Gerada por:** Leitura direta do código-fonte

---

## Sumário

1. [Visão Geral da Arquitetura](#1-visão-geral-da-arquitetura)
2. [Backend (NestJS)](#2-backend-nestjs)
3. [Sistema de Autenticação e Autorização (RBAC)](#3-sistema-de-autenticação-e-autorização-rbac)
4. [Frontend (Angular 19)](#4-frontend-angular-19)
5. [Banco de Dados](#5-banco-de-dados)
6. [Portal Externo](#6-portal-externo)
7. [Configuração e Deploy](#7-configuração-e-deploy)
8. [Pendências e Gaps Técnicos Conhecidos](#8-pendências-e-gaps-técnicos-conhecidos)

---

## 1. Visão Geral da Arquitetura

### 1.1 Diagrama Textual

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENTE (Browser)                        │
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │          Angular 19 SPA (client/src/)                   │   │
│   │  - Gestão interna (admin + entities)                    │   │
│   │  - Portal do cliente (futuro front separado)            │   │
│   └─────────────────────────┬───────────────────────────────┘   │
└─────────────────────────────┼───────────────────────────────────┘
                              │ HTTP/REST + JWT Bearer
                              │ (Authorization: Bearer <id_token>)
┌─────────────────────────────▼───────────────────────────────────┐
│                  NestJS Backend (server/src/)                   │
│                                                                 │
│  ┌──────────────┐  ┌──────────────────┐  ┌──────────────────┐  │
│  │ AuthModule   │  │ Entity Modules   │  │ PortalModule     │  │
│  │ (JWT, BCrypt)│  │ (Empresa,Licença │  │ (Portal JWT,     │  │
│  │              │  │  Diretor, etc.)  │  │  Watermark PDF)  │  │
│  └──────────────┘  └──────────────────┘  └──────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              TypeORM (ORM Layer)                         │   │
│  │  Migrations automáticas na inicialização (migrationsRun) │   │
│  └──────────────────────┬───────────────────────────────────┘   │
└─────────────────────────┼───────────────────────────────────────┘
                          │ TCP 3306
┌─────────────────────────▼───────────────────────────────────────┐
│                     MySQL 8.x                                   │
│           (banco: despachoControl / dbgestaolicencas)           │
│                                                                 │
│  [ jhi_user ] [ role_group ] [ role_item ] [ empresa ]          │
│  [ licenca ] [ diretor ] [ representante ] [ endereco ]         │
│  [ produto_controlado ] [ empresa_produto ] [ contato ]         │
│  [ task_lembrete ] [ billing_honoraria ] [ pasta ]              │
│  [ empresa_cnae ] [ delegacia ] [ template_arquivo ]            │
│  [ documento_metadata ] [ portal_user ] [ login_schedule ]      │
└─────────────────────────────────────────────────────────────────┘
```

### 1.2 Stack Tecnológica Completa

#### Backend

| Tecnologia          | Versão     | Finalidade                        |
| ------------------- | ---------- | --------------------------------- |
| Node.js             | >= 22.14.0 | Runtime                           |
| NestJS Core         | 11.0.12    | Framework backend                 |
| TypeScript          | 5.8.2      | Linguagem                         |
| TypeORM             | 0.3.20     | ORM / migrations                  |
| MySQL2              | 2.3.3      | Driver de produção                |
| SQLite3             | 5.1.7      | Driver de dev/test                |
| Passport JWT        | 4.0.1      | Estratégia de autenticação        |
| @nestjs/jwt         | 11.0.0     | Geração/validação de tokens       |
| bcrypt              | 5.1.1      | Hash de senhas                    |
| class-validator     | 0.14.1     | Validação de DTOs                 |
| class-transformer   | 0.5.1      | Serialização/exclusão de campos   |
| @nestjs/swagger     | 11.1.0     | Documentação OpenAPI              |
| swagger-ui-express  | 5.0.1      | UI do Swagger                     |
| helmet              | 8.1.0      | Headers HTTP de segurança         |
| express-rate-limit  | 8.2.1      | Rate limiting (100 req/15min)     |
| pdf-lib             | 1.17.1     | Geração/edição de PDF (watermark) |
| dotenv              | 16.4.7     | Variáveis de ambiente             |
| cloud-config-client | 1.6.2      | Spring Cloud Config (opcional)    |
| eureka-js-client    | 4.5.0      | Service Discovery (opcional)      |

#### Frontend

| Tecnologia                       | Versão  | Finalidade                    |
| -------------------------------- | ------- | ----------------------------- |
| Angular                          | 19.2.4  | Framework SPA                 |
| TypeScript                       | 5.8.2   | Linguagem                     |
| @ng-bootstrap/ng-bootstrap       | 18.0.0  | Componentes UI (Bootstrap)    |
| Bootstrap                        | 5.3.3   | CSS framework                 |
| @ngx-translate/core              | 16.0.4  | Internacionalização (i18n)    |
| dayjs                            | 1.11.13 | Manipulação de datas          |
| rxjs                             | 7.8.2   | Programação reativa           |
| ngx-infinite-scroll              | 19.0.0  | Scroll infinito em listas     |
| ngx-mask                         | 19.0.7  | Máscaras de input (CPF, CNPJ) |
| @fortawesome/angular-fontawesome | 1.0.0   | Ícones                        |

### 1.3 Padrões Arquiteturais

- **Monólito modular**: backend NestJS com módulos independentes por entidade de domínio.
- **Serve-static**: o frontend Angular compilado é servido diretamente pelo NestJS (mesmo processo e porta).
- **DTO pattern**: toda comunicação com controllers usa DTOs; mappers fazem a conversão para/de entidades.
- **Repository pattern**: cada serviço injeta o `Repository<Entidade>` via `@InjectRepository`.
- **Guard chain**: toda rota autenticada passa por `AuthGuard` (JWT) e depois `RolesGuard` (RBAC granular).
- **Migrations como código**: sem `synchronize: true` em produção; todas as alterações de schema são migrations TypeORM em TypeScript.
- **Gerado com JHipster**: scaffolding inicial gerado por `generator-jhipster@8.10.0` com blueprint `generator-jhipster-nodejs@3.2.0`.

---

## 2. Backend (NestJS)

### 2.1 Estrutura de Módulos

```
server/src/
├── app.module.ts              # Módulo raiz — importa todos os módulos
├── orm.config.ts              # Configuração TypeORM + lista de migrations
├── main.ts                   # Bootstrap (Helmet, RateLimit, Swagger, Eureka)
├── config/                   # Configurações YAML (dev, prod)
├── domain/                   # Entidades TypeORM
│   ├── base/                 # BaseEntity (auditoria)
│   └── enumeration/          # Enums TypeScript
├── migrations/               # Migrations TypeORM
├── module/                   # Módulos NestJS de cada entidade
├── portal/                   # Módulo isolado do Portal externo
│   ├── domain/               # Entidade PortalUser
│   ├── service/              # PortalAuthService, PortalDashboardService, WatermarkService
│   └── web/                  # Controllers do portal
├── security/                 # Guards, decorators, JWT strategy
├── service/                  # Services + DTOs + Mappers
│   ├── dto/                  # Data Transfer Objects
│   └── mapper/               # Conversores Entity <-> DTO
└── web/rest/                 # Controllers REST
    └── admin/                # Controllers administrativos (role-group, role-item)
```

#### Tabela de Módulos NestJS

| Módulo                    | Arquivo                               | Responsabilidade                         |
| ------------------------- | ------------------------------------- | ---------------------------------------- |
| `AuthModule`              | `module/auth.module.ts`               | JWT, Passport, login, registro           |
| `RoleGroupModule`         | `module/role-group.module.ts`         | Grupos de permissão                      |
| `RoleItemModule`          | `module/role-item.module.ts`          | Itens de permissão + RoleSyncService     |
| `EmpresaModule`           | `module/empresa.module.ts`            | CRUD de Empresas                         |
| `DiretorModule`           | `module/diretor.module.ts`            | CRUD de Diretores                        |
| `RepresentanteModule`     | `module/representante.module.ts`      | CRUD de Representantes                   |
| `EnderecoModule`          | `module/endereco.module.ts`           | CRUD de Endereços                        |
| `ProdutoControladoModule` | `module/produto-controlado.module.ts` | CRUD de Produtos Controlados             |
| `EmpresaProdutoModule`    | `module/empresa-produto.module.ts`    | CRUD de Produtos por Empresa             |
| `LicencaModule`           | `module/licenca.module.ts`            | CRUD de Licenças                         |
| `ContatoModule`           | `module/contato.module.ts`            | CRUD de Contatos                         |
| `TaskLembreteModule`      | `module/task-lembrete.module.ts`      | CRUD de Tarefas/Lembretes                |
| `BillingHonorariaModule`  | `module/billing-honoraria.module.ts`  | CRUD de Honorários                       |
| `PastaModule`             | `module/pasta.module.ts`              | Verificação de disponibilidade de Pastas |
| `PortalModule`            | `portal/module/portal.module.ts`      | Portal externo para clientes             |

### 2.2 Entidades de Domínio

Todas as entidades herdam de `BaseEntity`, que adiciona os campos de auditoria:

| Campo              | Tipo       | Descrição                         |
| ------------------ | ---------- | --------------------------------- |
| `createdBy`        | `varchar`  | Login do criador                  |
| `createdDate`      | `datetime` | Data de criação (auto)            |
| `lastModifiedBy`   | `varchar`  | Login do último editor            |
| `lastModifiedDate` | `datetime` | Data de última modificação (auto) |

#### 2.2.1 User (`jhi_user`)

| Campo           | Tipo                         | Observação                          |
| --------------- | ---------------------------- | ----------------------------------- |
| `id`            | `integer` (PK, auto)         | Chave primária numérica             |
| `login`         | `varchar` (unique)           | Nome de usuário                     |
| `firstName`     | `varchar` (nullable)         |                                     |
| `lastName`      | `varchar` (nullable)         |                                     |
| `email`         | `varchar`                    |                                     |
| `activated`     | `boolean` (default: false)   | Conta ativa                         |
| `langKey`       | `varchar` (default: 'en')    | Idioma preferido                    |
| `large_font`    | `boolean` (default: false)   | Acessibilidade: fonte grande        |
| `font_family`   | `varchar` (nullable)         | Acessibilidade: família tipográfica |
| `font_size`     | `varchar` (nullable)         | Acessibilidade: tamanho de fonte    |
| `password`      | `varchar`                    | Hash BCrypt (excluído do JSON)      |
| `imageUrl`      | `varchar` (nullable)         |                                     |
| `activationKey` | `varchar` (nullable)         |                                     |
| `resetKey`      | `varchar` (nullable)         |                                     |
| `resetDate`     | `date` (nullable)            |                                     |
| `authorities`   | ManyToMany → `jhi_authority` | Roles JHipster padrão               |
| `roleGroups`    | ManyToMany → `role_group`    | Grupos de permissão granular        |

#### 2.2.2 Empresa (`empresa`)

| Campo                     | Tipo                    | Obrigatório |
| ------------------------- | ----------------------- | ----------- |
| `id`                      | `uuid` (PK)             | sim         |
| `razao_social`            | `varchar`               | sim         |
| `nome_fantasia`           | `varchar`               | sim         |
| `cnpj`                    | `varchar`               | sim         |
| `ie`                      | `varchar`               | não         |
| `im`                      | `varchar`               | não         |
| `cnae_primario`           | `varchar`               | não         |
| `cnae_primario_descricao` | `varchar`               | não         |
| `pasta_id`                | FK → `pasta`            | não         |
| `porte`                   | enum `PorteEmpresa`     | não         |
| `categoria`               | enum `CategoriaEmpresa` | não         |
| `status`                  | enum `StatusEmpresa`    | não         |
| `created_at`              | `datetime`              | não         |

Relacionamentos:

- `OneToMany` → `Endereco` (cascade)
- `OneToMany` → `Contato` (cascade)
- `OneToMany` → `Representante` (cascade)
- `OneToMany` → `Diretor` (cascade)
- `OneToMany` → `EmpresaProduto` (cascade)
- `OneToMany` → `Licenca` (cascade)
- `OneToMany` → `EmpresaCnae` (cascade)
- `ManyToOne` → `Pasta`

#### 2.2.3 Diretor (`diretor`)

| Campo                    | Tipo           | Obrigatório |
| ------------------------ | -------------- | ----------- |
| `id`                     | `uuid` (PK)    | sim         |
| `nome_completo`          | `varchar`      | sim         |
| `cpf`                    | `varchar`      | sim         |
| `rg`                     | `varchar`      | sim         |
| `cargo`                  | `varchar`      | não         |
| `profissao`              | `varchar`      | não         |
| `is_assinante_principal` | `boolean`      | não         |
| `empresa_id`             | FK → `empresa` | não         |

#### 2.2.4 Representante (`representante`)

| Campo        | Tipo           | Obrigatório |
| ------------ | -------------- | ----------- |
| `id`         | `uuid` (PK)    | sim         |
| `nome`       | `varchar`      | sim         |
| `telefone`   | `varchar`      | sim         |
| `empresa_id` | FK → `empresa` | não         |

#### 2.2.5 Endereco (`endereco`)

| Campo         | Tipo                | Obrigatório |
| ------------- | ------------------- | ----------- |
| `id`          | `uuid` (PK)         | sim         |
| `tipo`        | enum `TipoEndereco` | sim         |
| `cep`         | `varchar`           | sim         |
| `logradouro`  | `varchar`           | sim         |
| `numero`      | `varchar`           | sim         |
| `complemento` | `varchar`           | não         |
| `bairro`      | `varchar`           | sim         |
| `cidade`      | `varchar`           | sim         |
| `uf`          | `varchar(2)`        | sim         |
| `empresa_id`  | FK → `empresa`      | não         |

#### 2.2.6 ProdutoControlado (`produto_controlado`)

| Campo                 | Tipo        | Obrigatório |
| --------------------- | ----------- | ----------- |
| `id`                  | `uuid` (PK) | sim         |
| `ncm`                 | `varchar`   | sim         |
| `nome_quimico`        | `varchar`   | sim         |
| `onu_code`            | `varchar`   | não         |
| `grau_periculosidade` | `varchar`   | não         |

Seeded com 15 produtos (Ácido Sulfúrico, Acetona, Amônia Anidra, Cloro, etc.) pela migration `SeedProdutosControlados`.

#### 2.2.7 EmpresaProduto (`empresa_produto`)

Tabela de junção com dado adicional entre `Empresa` e `ProdutoControlado`.

| Campo                | Tipo                      | Obrigatório |
| -------------------- | ------------------------- | ----------- |
| `id`                 | `integer` (PK, auto)      | sim         |
| `cota_maxima_kg_ano` | `float`                   | não         |
| `empresa_id`         | FK → `empresa`            | não         |
| `produto_id`         | FK → `produto_controlado` | não         |

#### 2.2.8 Licenca (`licenca`)

| Campo                      | Tipo                 | Obrigatório  |
| -------------------------- | -------------------- | ------------ |
| `id`                       | `uuid` (PK)          | sim          |
| `orgao`                    | enum `OrgaoEmissor`  | sim          |
| `servico`                  | `varchar`            | sim          |
| `operacao`                 | enum `TipoOperacao`  | sim          |
| `motivos_alteracao`        | `varchar`            | não          |
| `numero_licenca`           | `varchar`            | não          |
| `numero_protocolo`         | `varchar`            | não          |
| `status`                   | enum `StatusLicenca` | sim          |
| `data_emissao`             | `date`               | não          |
| `data_vencimento`          | `date`               | não          |
| `data_limite_retorno`      | `date`               | não          |
| `valor_taxa`               | `float`              | não          |
| `legacy_apostilamento`     | `blob`               | não (legado) |
| `file_url_apostilamento`   | `varchar(1024)`      | não          |
| `legacy_informacoes_uteis` | `blob`               | não (legado) |
| `file_url_informacoes`     | `varchar(1024)`      | não          |
| `legacy_observacoes`       | `blob`               | não (legado) |
| `file_url_observacoes`     | `varchar(1024)`      | não          |
| `empresa_id`               | FK → `empresa`       | não          |

#### 2.2.9 Contato (`contato`)

| Campo          | Tipo               | Obrigatório |
| -------------- | ------------------ | ----------- |
| `id`           | `uuid` (PK)        | sim         |
| `nome`         | `varchar`          | sim         |
| `departamento` | `varchar`          | não         |
| `tipo`         | enum `TipoContato` | sim         |
| `email`        | `varchar`          | não         |
| `telefone`     | `varchar`          | não         |
| `empresa_id`   | FK → `empresa`     | não         |

#### 2.2.10 TaskLembrete (`task_lembrete`)

| Campo            | Tipo              | Obrigatório |
| ---------------- | ----------------- | ----------- |
| `id`             | `uuid` (PK)       | sim         |
| `titulo`         | `varchar`         | sim         |
| `descricao`      | `blob`            | não         |
| `due_date`       | `datetime`        | não         |
| `status`         | enum `StatusTask` | sim         |
| `assigned_to_id` | FK → `jhi_user`   | não         |

#### 2.2.11 BillingHonoraria (`billing_honoraria`)

| Campo            | Tipo                     | Obrigatório |
| ---------------- | ------------------------ | ----------- |
| `id`             | `uuid` (PK)              | sim         |
| `tipo_cobranca`  | `varchar`                | sim         |
| `valor_base`     | `decimal(10,2)`          | não         |
| `dia_vencimento` | `integer`                | não         |
| `empresa_id`     | FK → `empresa` (CASCADE) | não         |

#### 2.2.12 Pasta (`pasta`)

| Campo    | Tipo               | Observação             |
| -------- | ------------------ | ---------------------- |
| `id`     | `uuid` (PK)        |                        |
| `numero` | `integer` (unique) | Número físico da pasta |

Empresas podem referenciar uma pasta via `empresa.pasta_id`.

#### 2.2.13 EmpresaCnae (`empresa_cnae`)

| Campo            | Tipo                     | Observação  |
| ---------------- | ------------------------ | ----------- |
| `id`             | `uuid` (PK)              |             |
| `codigo_cnae`    | `varchar`                | Código CNAE |
| `descricao_cnae` | `varchar` (nullable)     |             |
| `empresa_id`     | FK → `empresa` (CASCADE) |             |

#### 2.2.14 LoginSchedule (`login_schedule`)

| Campo         | Tipo                      | Observação          |
| ------------- | ------------------------- | ------------------- |
| `id`          | `uuid` (PK)               |                     |
| `day_of_week` | `integer`                 | 0=Domingo, 6=Sábado |
| `start_time`  | `varchar(5)`              | Formato HH:mm       |
| `end_time`    | `varchar(5)`              | Formato HH:mm       |
| `active`      | `boolean` (default: true) |                     |
| `user_id`     | FK → `jhi_user` (CASCADE) |                     |

#### 2.2.15 Delegacia (`delegacia`)

| Campo    | Tipo                              |
| -------- | --------------------------------- |
| `id`     | `uuid` (PK)                       |
| `nome`   | `varchar`                         |
| `orgao`  | `varchar` (IBAMA, EXERCITO, etc.) |
| `cidade` | `varchar` (nullable)              |

#### 2.2.16 TemplateArquivo (`template_arquivo`)

| Campo         | Tipo                    |
| ------------- | ----------------------- |
| `id`          | `uuid` (PK)             |
| `nome_slug`   | `varchar(100)` (unique) |
| `file_path`   | `varchar(512)`          |
| `description` | `text` (nullable)       |

#### 2.2.17 DocumentoMetadata (`documento_metadata`)

| Campo          | Tipo                      |
| -------------- | ------------------------- |
| `id`           | `uuid` (PK)               |
| `file_url`     | `varchar`                 |
| `tipo_arquivo` | `varchar` (nullable)      |
| `data_upload`  | `datetime`                |
| `empresa_id`   | FK → `empresa`            |
| `licenca_id`   | FK → `licenca` (nullable) |

#### 2.2.18 RoleGroup (`role_group`)

| Campo             | Tipo                      |
| ----------------- | ------------------------- |
| `id`              | `uuid` (PK)               |
| `name`            | `varchar(50)`             |
| `description`     | `varchar(255)` (nullable) |
| `has_full_access` | `boolean`                 |
| `roleItems`       | ManyToMany → `role_item`  |
| `users`           | ManyToMany → `jhi_user`   |

#### 2.2.19 RoleItem (`role_item`)

| Campo        | Tipo                      |
| ------------ | ------------------------- |
| `id`         | `uuid` (PK)               |
| `action_key` | `varchar(100)`            |
| `label`      | `varchar(100)` (nullable) |

### 2.3 Enumerações

| Enum               | Valores                                           |
| ------------------ | ------------------------------------------------- |
| `StatusEmpresa`    | `ATIVO`, `INATIVO`                                |
| `TipoEndereco`     | `MATRIZ`, `FABRICA`, `ESCRITORIO`, `COBRANCA`     |
| `OrgaoEmissor`     | `IBAMA`, `EXERCITO`, `PC`, `PF`                   |
| `TipoOperacao`     | `RENOVACAO`, `ALTERACAO`, `CONCESSAO`             |
| `StatusLicenca`    | `VIGENTE`, `VENCIDA`, `EM_RENOVACAO`, `CANCELADA` |
| `TipoContato`      | `NF`, `COBRANCA`, `MAPAS`, `GERAL`                |
| `StatusTask`       | `PENDENTE`, `CONCLUIDO`                           |
| `PorteEmpresa`     | (definido em `porte-empresa.ts`)                  |
| `CategoriaEmpresa` | (definido em `categoria-empresa.ts`)              |

### 2.4 DTOs e Validações

Todos os DTOs herdam de `BaseDTO` e usam decorators do `class-validator`:

| Decorator                         | Uso                                               |
| --------------------------------- | ------------------------------------------------- |
| `@IsNotEmpty()`                   | Campos obrigatórios (razaoSocial, cnpj, etc.)     |
| `@IsEmail()`                      | Campo `email` do UserDTO                          |
| `@IsString()`                     | Campo `login` do UserDTO                          |
| `@IsOptional()`                   | Campos opcionais (fontFamily, fontSize, password) |
| `@Exclude({ toPlainOnly: true })` | Campo `password` nunca é serializado na resposta  |

Validação global configurada em `main.ts` com `ValidationPipe` e `forbidUnknownValues: false`.

### 2.5 Services (Lógica de Negócio)

Todos os services seguem o mesmo padrão com os métodos:

| Método                  | Descrição                                                |
| ----------------------- | -------------------------------------------------------- |
| `findById(id)`          | Busca por PK, retorna DTO ou undefined                   |
| `findByFields(options)` | Busca com condições TypeORM arbitrárias                  |
| `findAndCount(options)` | Listagem paginada, retorna `[DTO[], count]`              |
| `save(dto, creator?)`   | Criação com auditoria de `createdBy`/`lastModifiedBy`    |
| `update(dto, updater?)` | Atualização com auditoria de `lastModifiedBy`            |
| `deleteById(id)`        | Remoção; verifica se foi excluído e lança exceção se não |

**Services especiais:**

- `AuthService`: login (BCrypt compare), geração de JWT, troca de senha, registro, atualização de perfil.
- `RoleSyncService` (`OnApplicationBootstrap`): ao iniciar a aplicação, percorre a lista de módulos/telas/ações e insere automaticamente no banco os `RoleItem` que ainda não existem (upsert por `actionKey`).
- `PastaService`: método `checkAvailability(numero)` — verifica se o número de pasta está disponível ou já vinculado a uma empresa.
- `PortalAuthService`: login de usuário do portal externo com JWT separado com claim `scope: 'portal'`.
- `PortalDashboardService`: contagens de licenças por empresa.
- `WatermarkService`: aplica marca d'água diagonal em PDF usando `pdf-lib`.

### 2.6 Controllers e Endpoints REST

Base URL: `http://<host>:8080`

#### 2.6.1 Autenticação

| Método | Rota                           | Auth    | Body                                    | Resposta                                |
| ------ | ------------------------------ | ------- | --------------------------------------- | --------------------------------------- |
| `POST` | `/api/authenticate`            | Nenhuma | `{ username, password }`                | `{ id_token }` + Header `Authorization` |
| `POST` | `/api/register`                | Nenhuma | `UserDTO + { password }`                | `UserDTO`                               |
| `GET`  | `/api/authenticate`            | JWT     | —                                       | `login` (string)                        |
| `GET`  | `/api/account`                 | JWT     | —                                       | `UserDTO` completo                      |
| `POST` | `/api/account`                 | JWT     | `UserDTO`                               | `UserDTO` atualizado                    |
| `POST` | `/api/account/accessibility`   | JWT     | `{ largeFont, fontFamily?, fontSize? }` | —                                       |
| `POST` | `/api/account/change-password` | JWT     | `{ currentPassword, newPassword }`      | —                                       |

#### 2.6.2 Gestão de Usuários

| Método   | Rota                | Role                            | Body/Param        | Resposta                           |
| -------- | ------------------- | ------------------------------- | ----------------- | ---------------------------------- |
| `GET`    | `/api/users/users`  | `ROLE_USER` ou `ROLE_USER_VIEW` | `?page&size&sort` | `UserDTO[]` + headers de paginação |
| `POST`   | `/api/users/`       | `ROLE_ADMIN`                    | `UserDTO`         | `UserDTO` criado                   |
| `PUT`    | `/api/users/`       | `ROLE_ADMIN`                    | `UserDTO`         | `UserDTO` atualizado               |
| `GET`    | `/api/users/:login` | `ROLE_ADMIN`                    | —                 | `UserDTO`                          |
| `DELETE` | `/api/users/:login` | `ROLE_ADMIN`                    | —                 | `UserDTO` excluído                 |

#### 2.6.3 Empresa

| Método   | Rota                | Role                      | Descrição                |
| -------- | ------------------- | ------------------------- | ------------------------ |
| `GET`    | `/api/empresas/`    | `CADASTRO_EMPRESA_VIEW`   | Lista paginada           |
| `GET`    | `/api/empresas/:id` | `CADASTRO_EMPRESA_VIEW`   | Busca por ID             |
| `POST`   | `/api/empresas/`    | `CADASTRO_EMPRESA_SAVE`   | Cria empresa             |
| `PUT`    | `/api/empresas/`    | `CADASTRO_EMPRESA_SAVE`   | Atualiza (sem ID na URL) |
| `PUT`    | `/api/empresas/:id` | `CADASTRO_EMPRESA_SAVE`   | Atualiza com ID na URL   |
| `DELETE` | `/api/empresas/:id` | `CADASTRO_EMPRESA_DELETE` | Remove empresa           |

#### 2.6.4 Demais Entidades (padrão CRUD)

Todos seguem o mesmo padrão de rotas. A tabela abaixo resume o prefixo e a role base:

| Entidade          | Prefixo                     | Role (listagem/leitura) |
| ----------------- | --------------------------- | ----------------------- |
| Diretor           | `/api/diretors/`            | `ROLE_USER`             |
| Representante     | `/api/representantes/`      | `ROLE_USER`             |
| Endereco          | `/api/enderecos/`           | `ROLE_USER`             |
| ProdutoControlado | `/api/produto-controlados/` | `ROLE_USER`             |
| EmpresaProduto    | `/api/empresa-produtos/`    | `ROLE_USER`             |
| Licenca           | `/api/licencas/`            | `ROLE_USER`             |
| Contato           | `/api/contatos/`            | `ROLE_USER`             |
| TaskLembrete      | `/api/task-lembretes/`      | `ROLE_USER`             |
| BillingHonoraria  | `/api/billing-honorarias/`  | `FINANCE_VIEW`          |
| RoleGroup         | `/api/role-groups/`         | `ROLE_USER`             |
| RoleItem          | `/api/role-items/`          | `ROLE_USER`             |

#### 2.6.5 Pasta

| Método | Rota                        | Descrição                                   |
| ------ | --------------------------- | ------------------------------------------- |
| `GET`  | `/api/pastas/check/:numero` | Verifica se número de pasta está disponível |

#### 2.6.6 BillingHonoraria (roles específicas)

| Método   | Role            | Descrição   |
| -------- | --------------- | ----------- |
| `GET`    | `FINANCE_VIEW`  | Leitura     |
| `POST`   | `FINANCE_EDIT`  | Criação     |
| `PUT`    | `FINANCE_EDIT`  | Atualização |
| `DELETE` | `FINANCE_ADMIN` | Exclusão    |

### 2.7 Sistema de Migrations

O TypeORM é configurado com `synchronize: false` e `migrationsRun: true`. As migrations são executadas automaticamente em ordem de timestamp ao iniciar o servidor.

| Ordem | Timestamp     | Classe                                    | Responsabilidade                                                                                                                                                         |
| ----- | ------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1     | 1570200270081 | `CreateTables1570200270081`               | Stub — apenas comita transação ativa (schema era gerado por `synchronize`)                                                                                               |
| 2     | 1570200305000 | `UserAccessibilityFieldsFix1570200305000` | Garante colunas `large_font`, `font_family`, `font_size` na tabela `jhi_user` (renomeia de camelCase se necessário)                                                      |
| 3     | 1570200490072 | `SeedUsersRoles1570200490072`             | Insere authorities `ROLE_ADMIN`/`ROLE_USER` e usuários padrão (system, anonymoususer, admin, user)                                                                       |
| 4     | 1710680000000 | `DatabaseEvolution1710680000000`          | Renomeia blobs de licença para `legacy_*`; adiciona colunas `file_url_*`; cria tabelas `delegacia`, `template_arquivo`, `billing_honoraria`, `documento_metadata` com FK |
| 5     | 1710690000000 | `PortalSchema1710690000000`               | Cria tabela `portal_user`                                                                                                                                                |
| 6     | 1710700000000 | `LoginScheduleTable1710700000000`         | Cria tabela `login_schedule` com FK para `jhi_user`                                                                                                                      |
| 7     | 1710710000000 | `SeedGranularPermissions1710710000000`    | Insere `role_item` para `FINANCE_*`, `STORAGE_*`, `PORTAL_ADMIN`, `ROLE_USER_VIEW`; cria grupo `Master Admin`                                                            |
| 8     | 1710730000000 | `SeedMasterUser1710730000000`             | Garante que o usuário `admin` existe com `ROLE_ADMIN_MASTER`, senha hasheada e vinculado ao grupo Master                                                                 |
| 9     | 1710740000000 | `AddEmpresaCnae1710740000000`             | Cria tabela `empresa_cnae`; migra dados da coluna `empresa.cnae`; remove coluna antiga                                                                                   |
| 10    | 1710750000000 | `SeedProdutosControlados1710750000000`    | Insere 15 produtos químicos controlados com NCM e código ONU                                                                                                             |

### 2.8 Configuração do Banco de Dados (TypeORM)

O comportamento do banco é determinado pela variável de ambiente `BACKEND_ENV`:

| Valor de `BACKEND_ENV` | Banco  | Host             | Database                                  | Observação                       |
| ---------------------- | ------ | ---------------- | ----------------------------------------- | -------------------------------- |
| `prod`                 | MySQL  | `mysql` (Docker) | `despachoControl`                         | Credenciais via env              |
| `dev`                  | MySQL  | `127.0.0.1`      | `despachoControl` (sobreposto por `.env`) | `.env` pode sobrescrever host/db |
| `test`                 | SQLite | `:memory:`       | —                                         | Testes automatizados             |
| (nenhum)               | SQLite | arquivo          | `target/db/sqlite-dev-db.sql`             | Fallback local                   |

O arquivo `.env` (não versionado) pode definir `DB_HOST`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` para sobrescrever os defaults do `orm.config.ts`.

---

## 3. Sistema de Autenticação e Autorização (RBAC)

### 3.1 Fluxo de Autenticação JWT

```
1. Cliente envia POST /api/authenticate com { username, password }
2. AuthService.login():
   a. Busca usuário por login
   b. Compara senha com hash BCrypt (comparePassword)
   c. Verifica activated === true
   d. Carrega user com authorities e roleGroups
3. Gera JWT com payload:
   { id, username, authorities[], largeFont, fontFamily, fontSize }
4. Responde com { id_token } + Header Authorization: Bearer <token>
5. Frontend armazena o token e inclui em todas as requisições subsequentes
6. AuthGuard (Passport 'jwt') valida o token a cada requisição
7. Payload decodificado é injetado como req.user
```

### 3.2 Modelo de Permissões RBAC

O sistema usa **dois níveis** de controle de acesso:

#### Nível 1 — Authorities (padrão JHipster)

| Authority           | Descrição                                       |
| ------------------- | ----------------------------------------------- |
| `ROLE_ADMIN`        | Administrador padrão JHipster                   |
| `ROLE_USER`         | Usuário padrão JHipster                         |
| `ROLE_ADMIN_MASTER` | Super-administrador — bypass de todos os checks |

#### Nível 2 — RBAC Granular (RoleGroup + RoleItem)

O padrão de chave de permissão é `MENU_TELA_ACAO`:

```
CADASTRO_EMPRESA_VIEW
CADASTRO_EMPRESA_SAVE
CADASTRO_EMPRESA_DELETE
ADMIN_USUARIO_VIEW
FINANCE_VIEW
FINANCE_EDIT
FINANCE_ADMIN
STORAGE_VIEW
STORAGE_EDIT
STORAGE_UPLOAD
PORTAL_ADMIN
ROLE_USER_VIEW
```

O `RoleSyncService` garante que todos os `RoleItem` definidos no código existam no banco ao iniciar a aplicação.

**Fluxo de autorização:**

```
Usuario → RoleGroup (N:N) → RoleItem (N:N)
           ex: "Financeiro"   ex: "FINANCE_VIEW"

No RolesGuard:
1. Lê as roles requeridas pelo decorador @Roles(...)
2. Verifica se user tem ROLE_ADMIN_MASTER → bypass total
3. Verifica se user.authorities contém alguma das roles exigidas
4. Se RoleGroup.hasFullAccess === true → bypass (implementado no frontend;
   backend verifica por ROLE_ADMIN_MASTER)
```

**Flag `rolesDisabled`:**
Quando `application.security.roles-disabled: true` no YAML de config, todos os checks de roles são ignorados. O `AccountController.getAccount()` propaga esse flag no payload retornado ao frontend, e o `AccountService` Angular o leva em conta no `hasAnyAuthority()`.

### 3.3 Guards e Decorators

#### `AuthGuard` (`security/guards/auth.guard.ts`)

Estende `NestAuthGuard('jwt')`. Se `application.security.auth-disabled: true`, injeta um usuário mock admin e retorna `true` sem validar JWT.

#### `RolesGuard` (`security/guards/roles.guard.ts`)

Implementa `CanActivate`. Lê as roles do metadata `@Roles(...)` via `Reflector`. Hierarquia:

1. `auth-disabled` ou `roles-disabled` → permite tudo
2. `ROLE_ADMIN_MASTER` → permite tudo
3. Verifica interseção entre `user.authorities` e roles exigidas

#### `@Roles(...)` Decorator (`security/decorators/roles.decorator.ts`)

```typescript
@Roles('CADASTRO_EMPRESA_VIEW')  // action_key granular
@Roles(RoleType.ADMIN)           // ou role JHipster
```

Usa `SetMetadata('roles', roles)` para registrar no handler.

### 3.4 LoginScheduleGuard

Implementa `CanActivate` assíncrono. Aplica-se ao endpoint de login.

**Lógica:**

1. Se não há usuário ou é `ROLE_ADMIN_MASTER` → permite
2. Busca agendamentos ativos (`login_schedule`) para o usuário + dia da semana atual
3. Se não há agendamento → permite (comportamento liberal)
4. Verifica se o horário atual (`HH:mm`) está dentro do intervalo `[startTime, endTime]` de algum agendamento
5. Se fora do horário → lança `UnauthorizedException('Access denied: Outside of scheduled login hours.')`

### 3.5 Portal Externo (JWT Separado)

O `PortalModule` usa o mesmo `JwtService` do NestJS, mas o payload é diferente:

```typescript
// Payload do JWT de portal
{
  sub: portalUser.id,
  login: portalUser.login,
  empresaId: portalUser.systemEmpresaId,
  scope: 'portal'
}
```

Os controllers do portal usam `@UseGuards(AuthGuard('jwt'))` do `@nestjs/passport`, que valida o token com a mesma chave secreta mas em um contexto diferente.

---

## 4. Frontend (Angular 19)

### 4.1 Estrutura de Módulos e Rotas

O frontend usa **standalone components** e **lazy loading** via `loadComponent` / `loadChildren`.

```
client/src/app/
├── app.config.ts             # Configuração da aplicação (providers)
├── app.routes.ts             # Rotas raiz
├── core/
│   ├── auth/
│   │   ├── account.model.ts  # Classe Account
│   │   ├── account.service.ts # Gerencia identidade do usuário (Signal)
│   │   ├── user-route-access.service.ts # Guard de rotas
│   │   └── state-storage.service.ts
│   ├── accessibility/
│   │   └── accessibility.service.ts # Modo fonte grande
│   └── config/
│       └── application-config.service.ts
├── shared/
│   └── auth/
│       └── has-any-authority.directive.ts # *jhiHasAnyAuthority
├── admin/
│   ├── admin.routes.ts       # Rotas administrativas
│   ├── user-management/      # Gestão de usuários
│   ├── role-group/           # Gestão de grupos de permissão
│   ├── role-item/            # Gestão de itens de permissão
│   └── docs/                 # Swagger UI embutido
└── entities/
    ├── entity.routes.ts      # Rotas das entidades
    ├── empresa/              # Empresa (list, detail, update, wizard, delete, route, service)
    ├── diretor/
    ├── representante/
    ├── endereco/
    ├── licenca/
    ├── contato/
    ├── produto-controlado/
    ├── empresa-produto/
    ├── task-lembrete/
    ├── billing-honoraria/
    └── enumerations/         # Enums TypeScript espelhados do backend
```

### 4.2 Hierarquia de Rotas

```
/                             → HomeComponent
/login                        → LoginComponent
/account/
  settings                   → SettingsComponent
  password                   → PasswordComponent
/admin/
  user-management             → UserManagementComponent (list, detail, update)
  docs                        → DocsComponent (Swagger UI)
  role-group                  → RoleGroupComponent (CRUD)
  role-item                   → RoleItemComponent (CRUD)
/empresa                      → EmpresaComponent (list)
  /new                        → EmpresaWizardComponent
  /wizard                     → EmpresaWizardComponent
  /:id/view                   → EmpresaDetailComponent
  /:id/edit                   → EmpresaUpdateComponent
/diretor                      → DiretorComponent (list)
  /:id/view, /new, /:id/edit
/representante, /endereco, /licenca, /contato
/produto-controlado, /empresa-produto, /task-lembrete
/billing-honoraria
```

### 4.3 Componentes por Entidade

Cada entidade de domínio tem os seguintes componentes (padrão JHipster):

| Componente | Responsabilidade                                                     |
| ---------- | -------------------------------------------------------------------- |
| `list/`    | Listagem com paginação (`ngx-infinite-scroll` ou paginação clássica) |
| `detail/`  | Visualização de um registro                                          |
| `update/`  | Formulário de criação/edição (Reactive Forms)                        |
| `delete/`  | Modal de confirmação de exclusão                                     |
| `route/`   | Resolver que pré-carrega a entidade antes de exibir detail/update    |
| `service/` | Serviço Angular que consome a API REST                               |

**Exceção — Empresa:** possui também um componente `wizard/` (`EmpresaWizardComponent`) para criação guiada em múltiplos passos.

### 4.4 Serviços Angular e Integração com API

Cada serviço Angular injeta `HttpClient` e usa `ApplicationConfigService.getEndpointFor()` para compor as URLs. Exemplo para Empresa:

```typescript
getEndpointFor('api/empresas') → 'http://localhost:8080/api/empresas'
```

Serviço padrão de entidade:

- `query(req?)` → `GET /api/empresas?page=0&size=20&sort=id,ASC`
- `find(id)` → `GET /api/empresas/:id`
- `create(empresa)` → `POST /api/empresas/`
- `update(empresa)` → `PUT /api/empresas/:id`
- `partialUpdate(empresa)` → `PATCH /api/empresas/:id`
- `delete(id)` → `DELETE /api/empresas/:id`

### 4.5 Sistema de Guards e Controle de Acesso

#### `UserRouteAccessService`

Guard de rotas Angular. Verifica se o usuário está autenticado via `AccountService.identity()`. Se não autenticado, armazena a URL e redireciona para `/login`.

#### `HasAnyAuthorityDirective` (`*jhiHasAnyAuthority`)

Diretiva estrutural que remove ou insere elementos do DOM baseado nas permissões do usuário logado. Usa `computed()` e `effect()` do Angular Signals.

```html
<button *jhiHasAnyAuthority="'CADASTRO_EMPRESA_SAVE'">Novo</button>
<li *jhiHasAnyAuthority="['ROLE_ADMIN', 'FINANCE_VIEW']">Financeiro</li>
```

O `AccountService.hasAnyAuthority()` aplica a mesma lógica do backend:

- `rolesDisabled: true` → retorna `true` sempre
- `ROLE_ADMIN_MASTER` → retorna `true` sempre
- Caso contrário, verifica interseção do array

### 4.6 AccountService (Angular Signals)

Implementação moderna usando `signal<Account | null>` e `ReplaySubject`:

```typescript
private readonly userIdentity = signal<Account | null>(null);
```

- `trackCurrentAccount()` → retorna `Signal<Account | null>` (readonly) para uso em `computed()` / `effect()`
- `identity(force?)` → Observable que busca `/api/account` com cache via `shareReplay()`
- `authenticate(identity)` → atualiza o signal e o ReplaySubject

### 4.7 AccessibilityService

Serviço de acessibilidade com persistência em `localStorage` e sincronização com o backend:

- `isLargeFont`: `Signal<boolean>`
- `toggleFontScaling()`: alterna e persiste via `POST /api/account/accessibility`
- Aplica/remove a classe CSS `accessibility-large-font` no `document.body`
- Sincroniza automaticamente quando a conta do usuário é carregada (via `effect()`)

### 4.8 i18n (Internacionalização)

Usa `@ngx-translate` com arquivos JSON em `client/src/i18n/pt-br/`:

| Arquivo                  | Entidade/Contexto                 |
| ------------------------ | --------------------------------- |
| `global.json`            | Mensagens globais, navbar, footer |
| `home.json`              | Página inicial                    |
| `user-management.json`   | Gestão de usuários                |
| `empresa.json`           | Entidade Empresa                  |
| `licenca.json`           | Entidade Licença                  |
| `diretor.json`           | Entidade Diretor                  |
| `representante.json`     | Entidade Representante            |
| `endereco.json`          | Entidade Endereço                 |
| `contato.json`           | Entidade Contato                  |
| `produtoControlado.json` | Produto Controlado                |
| `empresaProduto.json`    | Empresa-Produto                   |
| `taskLembrete.json`      | Task/Lembrete                     |
| `billing-honoraria.json` | Honorários                        |
| `roleGroup.json`         | Grupo de Roles                    |
| `roleItem.json`          | Item de Role                      |
| `statusEmpresa.json`     | Enum StatusEmpresa                |
| `statusLicenca.json`     | Enum StatusLicenca                |
| `statusTask.json`        | Enum StatusTask                   |
| `orgaoEmissor.json`      | Enum OrgaoEmissor                 |
| `tipoContato.json`       | Enum TipoContato                  |
| `tipoEndereco.json`      | Enum TipoEndereco                 |
| `tipoOperacao.json`      | Enum TipoOperacao                 |

### 4.9 Padrões de Formulário

- **Reactive Forms** (`FormBuilder`, `FormGroup`, `Validators`) em todos os componentes `update`
- **`ngx-mask`** para máscaras de CPF, CNPJ, telefone
- **`dayjs`** para manipulação e formatação de datas
- **`ng-bootstrap`** para modais (confirmação de exclusão), datepickers, paginação
- Os formulários de empresa usam um **wizard multi-passo** para orientar o cadastro completo

---

## 5. Banco de Dados

### 5.1 Diagrama de Entidades (ERD Simplificado)

```
┌────────────┐       ┌──────────────┐
│  jhi_user  │──────<│ login_schedule│
│            │       └──────────────┘
│            │>──────┐
└─────┬──────┘       │
      │ (N:N)        │
      │          ┌───▼──────┐    ┌────────────┐
      │          │role_group │>──<│  role_item │
      │          └──────────┘    └────────────┘
      │
┌─────▼──────────────────────────────────────────────────────┐
│                        empresa                              │
│  id(PK) razao_social cnpj status porte categoria pasta_id  │
└─┬───────────────────────┬──────────────┬──────────┬────────┘
  │                       │              │          │
  │ 1:N                   │ 1:N          │ 1:N      │ 1:N
  ▼                       ▼              ▼          ▼
┌────────┐         ┌────────────┐  ┌──────────┐ ┌───────────┐
│diretor │         │representante│ │ endereco │ │  contato  │
└────────┘         └────────────┘  └──────────┘ └───────────┘

  │ 1:N                   │ 1:N
  ▼                       ▼
┌───────────────┐   ┌────────────────────────┐
│    licenca    │   │    empresa_produto      │
│  (orgao,      │   │ (cota_maxima_kg_ano)    │
│   status,     │   │  empresa_id  produto_id │
│   file_urls)  │   └──────────┬─────────────┘
└───────┬───────┘              │ N:1
        │                      ▼
        │ N:1          ┌────────────────────┐
        │              │ produto_controlado  │
        ▼              │  (ncm, nome_quimico)│
┌───────────────────┐  └────────────────────┘
│documento_metadata │
└───────────────────┘

┌──────────┐     ┌────────────────┐
│  pasta   │     │  empresa_cnae  │
│ (numero) │     │ (codigo_cnae)  │
└──────────┘     └────────────────┘

┌─────────────────┐  ┌──────────────────┐  ┌──────────────────┐
│  billing_       │  │  template_arquivo│  │    delegacia     │
│  honoraria      │  └──────────────────┘  └──────────────────┘
└─────────────────┘

┌─────────────────┐  ┌──────────────────┐
│  task_lembrete  │  │   portal_user    │
│ (assigned_to→  │  │ (system_empresa) │
│  jhi_user)     │  └──────────────────┘
└─────────────────┘
```

### 5.2 Principais Constraints e Índices

| Tabela              | Constraint      | Coluna                      |
| ------------------- | --------------- | --------------------------- |
| `jhi_user`          | UNIQUE          | `login`                     |
| `pasta`             | UNIQUE          | `numero`                    |
| `role_item`         | (por convenção) | `action_key`                |
| `portal_user`       | UNIQUE          | `login`                     |
| `template_arquivo`  | UNIQUE          | `nome_slug`                 |
| `empresa_cnae`      | FK + CASCADE    | `empresa_id` → `empresa.id` |
| `billing_honoraria` | FK + CASCADE    | `empresa_id` → `empresa.id` |
| `login_schedule`    | FK + CASCADE    | `user_id` → `jhi_user.id`   |

### 5.3 Observações sobre Tipos

- Todas as PKs de entidades de domínio são `uuid varchar(36)`, exceto:
  - `jhi_user.id` → `integer` auto-increment
  - `empresa_produto.id` → `integer` auto-increment
- Campos de texto longo em Licença (`apostilamento`, `informacoesUteis`, `observacoes`) foram migrados de `blob` para `varchar(1024)` de URL (S3/filesystem). Os blobs legados permanecem como `legacy_*`.
- Todos os campos datetime usam o tipo MySQL `DATETIME`.

---

## 6. Portal Externo

### 6.1 Arquitetura do Portal

O portal é um sub-sistema dentro do mesmo processo NestJS, isolado no diretório `server/src/portal/`. Permite que clientes externos (empresas cadastradas) acessem informações das suas próprias licenças sem ter acesso ao sistema interno.

```
portal/
├── domain/
│   └── portal-user.entity.ts    # Usuário do portal (separado de jhi_user)
├── service/
│   ├── portal-auth.service.ts   # Login + geração de JWT portal
│   ├── portal-dashboard.service.ts # Métricas de licenças
│   └── watermark.service.ts     # Aplicação de marca d'água em PDF
└── web/
    ├── portal-auth.controller.ts     # POST /api/portal/login
    ├── portal-dashboard.controller.ts # GET /api/portal/dashboard/metrics
    └── portal-document.controller.ts  # GET /api/portal/documents/download/:id
```

### 6.2 Endpoints Disponíveis

| Método | Rota                                 | Auth       | Descrição                                                               |
| ------ | ------------------------------------ | ---------- | ----------------------------------------------------------------------- |
| `POST` | `/api/portal/login`                  | Nenhuma    | Login do usuário do portal, retorna `access_token`                      |
| `GET`  | `/api/portal/dashboard/metrics`      | JWT portal | Retorna `{ totalLicencas, licencasVencendo }` para a empresa do usuário |
| `GET`  | `/api/portal/documents/download/:id` | JWT portal | Download de licença com marca d'água aplicada                           |

### 6.3 Autenticação do Portal

O login do portal usa `{ login, password_hash }` como body. O campo `password_hash` na tabela `portal_user` armazena a senha hasheada com BCrypt (usando a mesma função `comparePassword` do sistema interno).

O JWT gerado tem um claim adicional `scope: 'portal'` e `empresaId` que é usado pelos controllers para filtrar apenas dados da empresa do usuário logado.

**Funcionalidade de download com watermark:**

1. Recebe ID da licença
2. Verifica se a licença pertence à empresa do usuário (JWT `empresaId`)
3. Lê o arquivo PDF do `fileUrlApostilamento` (path local)
4. Aplica texto diagonal em cinza 30% de opacidade com `pdf-lib`
5. Retorna o PDF binário com header `Content-Disposition: attachment`

---

## 7. Configuração e Deploy

### 7.1 Variáveis de Ambiente

#### `server/.env` (não versionado)

| Variável           | Exemplo                           | Descrição                                  |
| ------------------ | --------------------------------- | ------------------------------------------ |
| `BACKEND_ENV`      | `dev`                             | Perfil de ambiente (`dev`, `prod`, `test`) |
| `DB_HOST`          | `dbgestaolicencas.rltechsoft.com` | Host do banco MySQL                        |
| `DB_DATABASE`      | `dbgestaolicencas`                | Nome do banco de dados                     |
| `DB_USERNAME`      | `admingldb`                       | Usuário do banco                           |
| `DB_PASSWORD`      | `...`                             | Senha do banco                             |
| `NODE_SERVER_PORT` | `8080`                            | Porta do servidor (opcional)               |
| `JWT_SECRET`       | —                                 | Segredo para assinar tokens JWT            |

> **Atenção:** O arquivo `.env.example` presente no repositório está vazio (1 linha), sendo necessário criar o `.env` manualmente.

#### `server/src/config/application-dev.yml`

| Chave                                 | Valor Padrão   | Descrição                         |
| ------------------------------------- | -------------- | --------------------------------- |
| `server.port`                         | `8080`         | Porta HTTP                        |
| `application.security.auth-disabled`  | `false`        | Desabilita autenticação JWT       |
| `application.security.roles-disabled` | `false`        | Desabilita verificação de roles   |
| `eureka.client.enabled`               | (não definido) | Ativa integração com Spring Cloud |

### 7.2 Passos para Setup Local

```bash
# 1. Clonar o repositório
git clone <repo>
cd "Despacho Control"

# 2. Instalar dependências raiz
npm install

# 3. Configurar o banco
#    Criar banco MySQL local: despachoControl
#    Criar server/.env com BACKEND_ENV=dev

# 4. Iniciar o backend (com hot-reload)
cd server
npm install
npm start
# Servidor inicia em http://localhost:8080
# Migrations são executadas automaticamente

# 5. Iniciar o frontend (em outro terminal)
cd client
npm install
npm start
# Angular Dev Server em http://localhost:4200
# Configurar proxy para http://localhost:8080

# 6. (Opcional) Build completo para produção
cd client
npm run webapp:prod
# Gera client/dist/ que é copiado para server/dist/static/
# O NestJS serve os arquivos estáticos automaticamente
```

### 7.3 Scripts Disponíveis

#### Backend (`server/package.json`)

| Script                               | Descrição                                            |
| ------------------------------------ | ---------------------------------------------------- |
| `npm start`                          | Inicia com `nodemon` + `ts-node` (hot-reload em .ts) |
| `npm run start:dev`                  | Compila TypeScript e inicia com `tsc-watch`          |
| `npm run start:prod`                 | Inicia build de produção compilado                   |
| `npm run build`                      | Limpa + compila TypeScript + copia recursos          |
| `npm test`                           | Executa testes Jest                                  |
| `npm run test:e2e`                   | Executa testes E2E                                   |
| `npm run test:cov`                   | Testes com cobertura                                 |
| `npm run lint`                       | ESLint                                               |
| `npm run format`                     | Prettier                                             |
| `npm run typeorm:migration:generate` | Gera nova migration baseada no diff do schema        |
| `npm run typeorm:migration:run`      | Executa migrations pendentes                         |

#### Frontend (`client/package.json`)

| Script                     | Descrição                   |
| -------------------------- | --------------------------- |
| `npm start`                | Angular Dev Server com HMR  |
| `npm run webapp:build:dev` | Build de desenvolvimento    |
| `npm run webapp:prod`      | Build de produção otimizado |
| `npm test`                 | Testes Jest Angular         |
| `npm run lint`             | ESLint Angular              |

---

## 8. Pendências e Gaps Técnicos Conhecidos

### 8.1 Migration #1 sem DDL real

A migration `CreateTables1570200270081` é um stub que não cria nenhuma tabela. O schema inicial foi gerado por `synchronize: true` (TypeORM) e o `up()` apenas comita transação se ativa. Isso significa que em um banco vazio + `synchronize: false`, **nenhuma tabela das entidades originais seria criada** apenas com essa migration.

**Impacto:** Em um banco MySQL zerado, a migration `DatabaseEvolution` (#4) que tenta renomear colunas de `licenca` falhará com erro de tabela não encontrada, pois `licenca` nunca foi criada via migration.

**Solução:** É necessário criar uma migration DDL completa para as tabelas do schema original, ou permitir `synchronize: true` em ambiente de desenvolvimento e capturar o schema gerado.

### 8.2 `orm.config.ts` não lê variáveis DB\_\* do `.env`

O `orm.config.ts` tem valores hardcoded para `host`, `username` e `password` nos perfis `dev` e `prod`. As variáveis `DB_HOST`, `DB_DATABASE`, `DB_USERNAME` e `DB_PASSWORD` do `.env` são carregadas pelo `dotenv` em `main.ts`, mas o `orm.config.ts` não as utiliza (`process.env.DB_HOST` não é lido).

**Impacto:** A conexão com o banco usará os valores hardcoded (`127.0.0.1`, `root`, `""`) em vez dos valores do `.env`.

### 8.3 `.env.example` vazio

O arquivo `server/.env.example` tem apenas 1 linha e não documenta as variáveis necessárias.

**Solução:** Documentar todas as variáveis esperadas (`BACKEND_ENV`, `DB_HOST`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`, `NODE_SERVER_PORT`).

### 8.4 Ausência de JWT_SECRET configurável

O segredo do JWT não está explicitado como variável de ambiente no `orm.config.ts` nem no YAML de configuração dos exemplos analisados. Se estiver com valor default, tokens criados em produção seriam facilmente forjáveis.

### 8.5 `PortalDashboardService` incompleto

O método `getMetrics()` contém um comentário `// Logic for expiring licenses (simplification for now)` e a query de `licencasVencendo` não aplica nenhum filtro de data. Retorna `0` sempre para licenças vencendo.

### 8.6 `LoginScheduleGuard` não aplicado aos controllers

O `LoginScheduleGuard` está implementado mas não há evidência de que seja aplicado como guard em nenhum controller. Para que tenha efeito, precisaria ser adicionado via `@UseGuards(LoginScheduleGuard)` em controllers ou como guard global.

### 8.7 `PortalDocumentController` assume arquivo local

O download de documento no portal assume que `licenca.fileUrlApostilamento` é um caminho de arquivo local (`path.join(process.cwd(), licenca.fileUrlApostilamento)`). Se o sistema foi projetado para usar S3 (como indicado pelas colunas `file_url_*` adicionadas na migration), a lógica de download precisaria ser ajustada para buscar o arquivo do S3.

### 8.8 Roles de `LicencaController` não são granulares

O `LicencaController` usa `@Roles(RoleType.USER)` em todos os endpoints (GET, POST, PUT, DELETE), enquanto `EmpresaController` usa roles granulares (`CADASTRO_EMPRESA_VIEW`, `CADASTRO_EMPRESA_SAVE`, `CADASTRO_EMPRESA_DELETE`). Falta padronização.

### 8.9 `RoleGroupController` requer apenas `ROLE_USER` para mutações

Os endpoints `POST`, `PUT`, e `DELETE` de `/api/role-groups/` exigem apenas `ROLE_USER`, o que significa que qualquer usuário autenticado pode criar/modificar grupos de permissão. Deveria exigir uma role administrativa.

### 8.10 `AccountController` — endpoints não implementados

Os endpoints `GET /api/activate`, `POST /api/account/reset-password/init` e `POST /api/account/reset-password/finish` lançam `InternalServerErrorException` diretamente, sem implementação funcional. Fluxo de ativação e reset de senha por e-mail não está disponível.

### 8.11 Chave `cnae` removida mas campo `cnae` no JDL

O JDL (`despacho.jdl`) ainda referencia o campo `cnae String` na entidade `Empresa`, mas a migration `AddEmpresaCnae1710740000000` remove essa coluna e a substitui pela tabela `empresa_cnae`. O JDL está desatualizado em relação ao schema real.

### 8.12 `EmpresaService.findById()` não carrega relacionamentos

O `EmpresaService.findById()` usa `findOne({ where: { id } })` sem `relations`, portanto não retorna `enderecos`, `contatos`, `diretores`, `licencas`, etc. O frontend que espera esses dados ao carregar o detalhe de uma empresa pode receber arrays vazios.

### 8.13 Covertura de testes E2E nas novas entidades

Os arquivos E2E existentes (`server/e2e/`) cobrem as entidades geradas pelo JHipster, mas entidades adicionadas manualmente (`billing-honoraria`, `role-group`, `role-item`) têm seus e2e listados no `gitStatus` como não rastreados. O status de cobertura de testes dessas entidades é desconhecido.

### 8.14 `descricao_cnae` ausente da migration `AddEmpresaCnae`

A migration `AddEmpresaCnae1710740000000` não inclui a coluna `descricao_cnae` na criação da tabela `empresa_cnae`, mas a entidade `EmpresaCnae` e o DTO declaram esse campo. Em MySQL, a coluna não existiria e qualquer tentativa de salvar `descricaoCnae` lançaria erro.

---

_Documentação gerada a partir da análise estática do código-fonte em 2026-03-20._
