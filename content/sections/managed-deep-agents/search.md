---
title: "Web search"
titleZh: "网页搜索"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-search"
descriptionZh: "为 Managed Deep Agents 添加由 Parallel 提供的网页搜索，无需额外的账户或 API 密钥。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 网页搜索

> 为 Managed Deep Agents 添加由 Parallel 提供的网页搜索，无需额外的账户或 API 密钥。

[Managed Deep Agents](https://docs.langchain.com/langsmith/python/managed-deep-agents-overview.md) 内置由 [Parallel](https://parallel.ai) 提供的网页搜索。智能体可以访问最新的网络信息，以便回答问题。

LangSmith 负责管理搜索基础设施，因此添加搜索不需要自行托管服务，也不需要新建 Parallel 账户或 API 密钥。该集成不保留数据。

> [!NOTE]
>
> 内置搜索仅适用于 LangSmith Plus 和 Startup 套餐，私测期间免费使用。
>
> 内置搜索运行在 LangSmith 托管工具上，这些工具仅在 GCP 美国区域提供。[BYOC](https://docs.langchain.com/langsmith/byoc.md) 数据平面无法使用。

## 开始之前 {#before-you-begin}

你需要现有的 [Managed Deep Agents 项目](https://docs.langchain.com/langsmith/python/managed-deep-agents-quickstart.md)、LangSmith 工作区 ID，以及在 Studio 中使用的个人 LangSmith API 密钥。

## 添加 Parallel 搜索 {#add-parallel-search}

请按以下步骤将 Parallel 搜索添加到智能体：

### 第 1 步：设置工作区 ID {#step-1-set-your-workspace-id}

在项目的 `.env` 文件中设置 LangSmith 工作区 ID：

```shell .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
LANGSMITH_WORKSPACE_ID=YOUR_WORKSPACE_ID
```

### 第 2 步：设置 LangSmith API 密钥 {#step-2-set-your-langsmith-api-key}

在同一份 `.env` 文件里设置个人 LangSmith API 密钥，供 Studio 使用：

```shell .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
LANGSMITH_API_KEY=YOUR_LANGSMITH_API_KEY
```

不需要 Parallel API 密钥。

### 第 3 步：配置搜索服务器 {#step-3-configure-the-search-server}

如果文件已定义 `mcp`，将 `Parallel` 添加到现有的 `servers` 映射。只定义一次 `mcp`。

> [tab] Python
>
> 在 `tools/mcp.py` 中将 `Parallel` 加到 `servers` 映射里。
>
> ```python tools/mcp.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from managed_deepagents import define_mcp
>
> mcp = define_mcp(
>     servers={
>         "Parallel": {
>             "transport": "http",
>             "url": "https://api.smith.langchain.com/v1/managed-tools/servers/parallel/mcp",
>         },
>     },
> )
> ```

> [tab] TypeScript
>
> 在 `tools/mcp.ts` 中将 `Parallel` 加到 `servers` 映射里。
>
> ```typescript tools/mcp.ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { defineMcp } from "managed-deepagents";
>
> export const mcp = defineMcp({
>   servers: {
>     "Parallel": {
>       transport: "http",
>       url: "https://api.smith.langchain.com/v1/managed-tools/servers/parallel/mcp",
>     },
>   },
> });
> ```

现在智能体可以和其他工具一起使用 Parallel 搜索。

## 使用条款 {#terms-of-use}

使用该集成必须遵守 Parallel 的服务条款，包括对禁止用途和滥用行为的限制。

## 另请参阅 {#see-also}

* [连接到 MCP 服务器](https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-connectors.md)
* [添加自定义工具](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md)

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-search.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
