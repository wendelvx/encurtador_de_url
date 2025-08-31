# API Encurtador de URL 🔗

Uma API robusta e eficiente construída com Node.js e Express para encurtar URLs longas, similar a serviços como Bit.ly e TinyURL.

## ✨ Funcionalidades

- **Encurtamento de URL:** Gera um código único e curto para qualquer URL válida.
- **Redirecionamento Rápido:** Redireciona os usuários da URL encurtada para a URL original.
- **Contagem de Cliques:** Rastreia o número de vezes que cada link encurtado foi acessado.
- **Validação de URL:** Garante que apenas URLs válidas sejam processadas.
- **Sem Duplicatas:** Verifica se uma URL já foi encurtada e retorna o link existente, economizando recursos.

## 🛠️ Tecnologias Utilizadas

- **Backend:** Node.js
- **Framework:** Express.js
- **Banco de Dados:** MySQL
- **Driver do Banco de Dados:** `mysql2/promise`
- **Validação:** `express-validator`
- **Geração de ID:** `nanoid`
- **Variáveis de Ambiente:** `dotenv`

## ⚙️ Pré-requisitos

Antes de começar, você vai precisar ter instalado em sua máquina:
- [Node.js](https://nodejs.org/en/) (v18.x ou superior)
- [NPM](https://www.npmjs.com/) ou [Yarn](https://yarnpkg.com/)
- Um servidor de banco de dados [MySQL](https://www.mysql.com/) (ou [Docker](https://www.docker.com/) para rodar uma imagem do MySQL)

## 🚀 Como Executar o Projeto

Siga os passos abaixo para configurar e rodar a aplicação localmente:

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/](https://github.com/)[SEU_USUARIO_GITHUB]/[NOME_DO_REPOSITORIO].git
    ```

2.  **Acesse a pasta do projeto:**
    ```bash
    cd [NOME_DO_REPOSITORIO]
    ```

3.  **Instale as dependências:**
    ```bash
    npm install
    ```

4.  **Configure o Banco de Dados:**
    - Crie um banco de dados no seu servidor MySQL (ex: `encurtador_db`).
    - Execute o seguinte script SQL para criar a tabela `urls`:
      ```sql
      CREATE TABLE urls (
          id INT AUTO_INCREMENT PRIMARY KEY,
          original_url TEXT NOT NULL,
          short_code VARCHAR(8) NOT NULL UNIQUE,
          clicks INT DEFAULT 0,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
      ```

5.  **Configure as Variáveis de Ambiente:**
    - Crie um arquivo chamado `.env` na raiz do projeto.
    - Copie o conteúdo do arquivo `.env.example` (se existir) ou use o modelo abaixo e preencha com suas credenciais:
      ```ini
      # Configuração do Servidor
      PORT=3000

      # Configuração do Banco de Dados
      DB_HOST=localhost
      DB_USER=root
      DB_PASSWORD=sua_senha_do_banco
      DB_NAME=encurtador_db
      DB_CONNECTION_LIMIT=10
      ```

6.  **Inicie a aplicação:**
    ```bash
    npm start
    ```
    O servidor estará rodando em `http://localhost:3000`.

## 🔌 Uso da API (Endpoints)

### 1. Encurtar uma nova URL

- **Método:** `POST`
- **Endpoint:** `/encurtar`
- **Descrição:** Envia uma URL original para ser encurtada.

**Corpo da Requisição (Body):**
```json
{
  "url_original": "[https://www.google.com/search?q=como+criar+um+bom+portfolio+de+programacao](https://www.google.com/search?q=como+criar+um+bom+portfolio+de+programacao)"
}
```

**Resposta de Sucesso (201 Created):**
```json
{
  "url_encurtada": "http://localhost:3000/AbC12dE4"
}
```

**Resposta de Erro (400 Bad Request - URL Inválida):**
```json
{
    "errors": [
        {
            "type": "field",
            "value": "url_invalida",
            "msg": "Por favor, forneça uma URL válida.",
            "path": "url_original",
            "location": "body"
        }
    ]
}
```

### 2. Redirecionar para a URL Original

- **Método:** `GET`
- **Endpoint:** `/:codigo_curto`
- **Descrição:** Acessa uma URL encurtada para ser redirecionado à original.

**Exemplo de Uso:**
Acesse `http://localhost:3000/AbC12dE4` no seu navegador.

**Comportamento:**
- A aplicação irá redirecionar você para a `url_original` correspondente.
- Se o `codigo_curto` não for encontrado, retornará um erro `404 Not Found`.

