# AI Agent – Water Company

An AI-powered agent built with **NestJS, Groq, and MySQL**. The system uses an LLM to understand user requests, select relevant skills, execute tools, and maintain conversation history through persistent memory.

## Architecture
<img src="./images/mermaid-diagram.png" alt="AI Agent Architecture" width="400">

## Key Components

- **Agent Runner:** Orchestrates the agent execution cycle, manages requests, and coordinates skills, tools, and the LLM.
- **Skill Registry:** Manages available skills and provides the appropriate instructions for each task.
- **Tool Registry:** Registers and executes tools that allow the agent to perform specific operations, such as retrieving ticket information.
- **LLM:** Uses Groq API with GPT-OSS 20B to understand user requests, generate responses, and determine when tools are needed.
- **MySQL Memory:** Stores and retrieves conversation history using session IDs, enabling context-aware multi-turn conversations.

## Technologies

- **Backend:** NestJS, Node.js, TypeScript
- **LLM Integration:** Groq API, OpenAI SDK
- **AI Model:** GPT-OSS 20B
- **Database:** MySQL
- **Architecture:** Modular AI Agent, Tool Calling, Skill-based Design, Persistent Memory

## Project Structure

```text
src/
├── agents/
│   ├── agents.controller.ts
│   ├── agents.service.ts
│   └── agents.instructions.ts
│
├── llm/
│   └── llm.service.ts
│
├── skills/
│   ├── skill_registry.service.ts
│   ├── ticket_overview.skill.ts
│   └── ticket_reply.skill.ts
│
├── tools/
│   └── tool_registry.service.ts
│
├── memory/
│   └── memory.service.ts
│
└── database/
    └── database.service.ts
```

## How It Works

1. The user submits a request with a session ID.
2. The Agent Runner retrieves the conversation history.
3. The Skill Registry provides the relevant skill instructions.
4. The LLM processes the request and determines whether a tool is required.
5. The Tool Registry executes the requested tool.
6. The tool result is returned to the LLM to generate the final response.
7. The conversation messages are stored in MySQL for future interactions.

## Features

- Modular AI Agent architecture.
- Skill-based task handling.
- Tool calling and execution.
- Persistent conversation memory.
- Session-based conversation management.
- Multi-turn conversations.
- Ticket information retrieval and ticket-related assistance.

## Getting Started

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd <project-folder>
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file:

```env
PORT=3000

GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-20b

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_database_password
DB_NAME=your_database_name
```

### 4. Run the Application

```bash
npm run start:dev
```

The application will run at:

```text
http://localhost:3000
```

## Future Improvements

- Add more specialized skills and tools.
- Improve tool execution and error handling.
- Implement advanced conversation memory management.
- Add authentication and authorization.
- Expand support for additional business operations.

## Author

Developed as a hands-on project exploring AI Agent architecture, LLM integration, tool calling, and persistent memory.