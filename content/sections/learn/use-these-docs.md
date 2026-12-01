---
title: Use docs programmatically
titleZh: 以编程方式使用文档
source: https://docs.langchain.com/use-these-docs
status: translated
descriptionZh: 将 LangChain 文档接入 AI 工具和工作流程。
---

# 以编程方式使用文档

我们希望尽可能方便你查阅文档，因此提供了多种以编程方式访问文档的方法，包括 AI 助手、代码编辑器，以及模型上下文协议（MCP）等直接集成方式。

## 快速访问选项 {#quick-access-options}

在官方文档的任一页面，右上角都会显示上下文菜单。

![官方文档浅色主题的复制页面菜单](https://mintcdn.com/langchain-5e9cc07a/jKM-tvbl7XiR347g/images/copy-page-light.png?fit=max&auto=format&n=jKM-tvbl7XiR347g&q=85&s=81d6cf67dc039d588707bd97ee3f3a72)

菜单包含 `llms.txt`、MCP 服务器连接，以及使用 ChatGPT、Claude 等快速访问文档的入口。

## 使用官方 MCP 服务器 {#use-our-mcp-servers}

可以将以下请求交给你的编程智能体：

> **连接 LangChain 文档 MCP 服务器**
>
> 请把两个 LangChain 文档 MCP 服务器都接入我的编程智能体，使它能够查阅最新的 LangChain、LangGraph 和 LangSmith 文档及 API 参考。
>
> 要添加的服务器：
>
> - `docs-langchain`：[https://docs.langchain.com/mcp](https://docs.langchain.com/mcp)
> - `reference-langchain`：[https://reference.langchain.com/mcp](https://reference.langchain.com/mcp)
>
> 先确认我在使用哪种智能体或编辑器，例如 Claude Code、Cursor、Codex CLI、Claude Desktop、Deep Agents Code、VS Code、Antigravity 或其他支持 MCP 的客户端。按[官方设置说明](https://docs.langchain.com/use-these-docs)中的对应方法操作：
>
> - Claude Code：对每个服务器运行 `claude mcp add --transport http`。默认使用项目作用域；只有我要求全局安装时才用 `--scope user`。
> - Codex CLI：分别用 `codex mcp add` 和两个服务器 URL 添加。
> - Cursor、Deep Agents Code、VS Code 或 Antigravity：把两条记录合并到 MCP 配置 JSON，使用本文为客户端列出的字段名。
> - Claude Desktop：在「设置 → 连接器」中添加两个 URL。
>
> 不要自行改用其他 MCP URL。配置后确认两个服务器都能被列出并连接。

官方文档提供两个互补的**模型上下文协议（MCP）服务器**，让 AI 应用可以实时查询 LangChain 内容。建议同时连接：

| 服务器 | URL | 收录范围 |
| --- | --- | --- |
| `docs-langchain` | `https://docs.langchain.com/mcp` | LangChain、LangGraph 和 LangSmith 的概念指南、操作指南、教程和产品文档 |
| `reference-langchain` | `https://reference.langchain.com/mcp` | 所有 LangChain 软件包的 API 参考，包括类、方法、参数及签名 |

同时添加后，编程智能体既可从指南了解原理和用法，也可以从参考文档查到准确的 API 细节。

### 从 Claude Code 连接 {#connect-with-claude-code}

如果使用 Claude Code，在终端执行下面的命令，把两个服务器加入当前项目：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
claude mcp add --transport http docs-langchain https://docs.langchain.com/mcp
claude mcp add --transport http reference-langchain https://reference.langchain.com/mcp
```

> [!NOTE]
>
> **项目（本地）作用域**
>
> 上述命令仅把 MCP 服务器添加到当前项目或工作目录。要让所有项目都能访问，请加上 `--scope user`，使用用户作用域：
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> claude mcp add --transport http docs-langchain --scope user https://docs.langchain.com/mcp
> claude mcp add --transport http reference-langchain --scope user https://reference.langchain.com/mcp
> ```

### 从 Claude Desktop 连接 {#connect-with-claude-desktop}

1. 打开 Claude Desktop。
2. 打开「设置 → 连接器」。
3. 添加两个 MCP 服务器 URL：
   - `https://docs.langchain.com/mcp`
   - `https://reference.langchain.com/mcp`

### 从 Codex CLI 连接 {#connect-with-codex-cli}

如果使用 OpenAI Codex CLI，在终端执行以下命令，在全局添加两个服务器：

```sh theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
codex mcp add langchain-docs --url https://docs.langchain.com/mcp
codex mcp add langchain-reference --url https://reference.langchain.com/mcp
```

### 从 Cursor 连接 {#connect-with-cursor}

把以下内容加入 MCP 配置文件：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "mcpServers": {
    "docs-langchain": {
      "url": "https://docs.langchain.com/mcp"
    },
    "reference-langchain": {
      "url": "https://reference.langchain.com/mcp"
    }
  }
}
```

### 从 Deep Agents Code 连接 {#connect-with-deep-agents-code}

在用户级文件 `~/.deepagents/.mcp.json` 中添加两台服务器，即可在所有 Deep Agents Code 项目中使用；也可以添加到项目级 `.mcp.json`，只供当前项目使用。

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "mcpServers": {
    "docs-langchain": {
      "type": "http",
      "url": "https://docs.langchain.com/mcp"
    },
    "reference-langchain": {
      "type": "http",
      "url": "https://reference.langchain.com/mcp"
    }
  }
}
```

启动或重启 `dcode` 以加载服务器。在交互式会话中，运行 `/mcp` 查看服务器状态和已加载的工具。关于配置的查找位置和优先级，见 [MCP 工具](/oss/deepagents/code/mcp-tools)。

### 从 VS Code 连接 {#connect-with-vs-code}

把以下内容加入 MCP 配置文件：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "servers": {
    "docs-langchain": {
      "url": "https://docs.langchain.com/mcp"
    },
    "reference-langchain": {
      "url": "https://reference.langchain.com/mcp"
    }
  }
}
```

### 从 Antigravity 连接 {#connect-with-antigravity}

把以下内容加入 MCP 配置文件：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "mcpServers": {
    "docs-langchain": {
      "serverUrl": "https://docs.langchain.com/mcp"
    },
    "reference-langchain": {
      "serverUrl": "https://reference.langchain.com/mcp"
    }
  }
}
```

## 了解更多 {#learn-more}

关于如何使用 Mintlify 的 MCP 服务器，见 [Mintlify 官方说明](https://www.mintlify.com/docs/ai/model-context-protocol)。

有问题或反馈？请到[社区论坛](https://forum.langchain.com/)告诉我们。

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/use-these-docs.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
