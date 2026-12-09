# 🚀 Topvendas

Sistema web desenvolvido para gestão e controle de vendas, contando com autenticação de usuários, painel administrativo (dashboard) e integração com banco de dados.

---

## 📋 Funcionalidades

- **Landing Page / Página Inicial (`index.html`):** Apresentação da plataforma e acesso rápido às funcionalidades.
- **Autenticação de Usuários (`login.html` & `cadastro.html`):** Sistema completo de registro e login de usuários integrado ao banco de dados.
- **Painel de Controle (`dashboard.html`):** Visualização e gerenciamento de dados e métricas de vendas.
- **Integração Backend / Banco de Dados:** Conexão com **Supabase** (`supabase.js`) e scripts auxiliares em **Python** (`topvendas.py`) e **SQL** (`topvendas.sql`).

---

## 🛠️ Tecnologias Utilizadas

- **Front-end:** HTML5, CSS3, JavaScript (Vanilla)
- **Backend / BaaS:** Supabase
- **Scripts & Banco de Dados:** Python, SQL

---

## 📁 Estrutura do Projeto

```text
Topvendas/
├── assets/                 # Imagens, logotipos e recursos visuais
│   ├── logo.png
│   ├── logo+escrita.png
│   ├── topvcanva.png
│   └── topvcanva.webp
├── js/                     # Scripts JavaScript separados por página
│   ├── cadastro.js         # Lógica de registro de novos usuários
│   ├── dashboard.js        # Lógica e carregamento de dados do painel
│   ├── login.js            # Lógica de autenticação
│   └── script.js           # Scripts gerais da interface
├── index.html              # Página principal
├── login.html              # Tela de login
├── cadastro.html           # Tela de cadastro
├── dashboard.html          # Painel principal do sistema
├── style.css               # Folha de estilos principal
├── supabase.js             # Configuração e conexão com o cliente Supabase
├── topvendas.py            # Script Python auxiliar / automação / backend
├── topvendas.sql           # Estrutura das tabelas e consultas SQL
└── README.md               # Documentação do projeto