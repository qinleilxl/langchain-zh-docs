---
title: "Add custom tools to Managed Deep Agents"
titleZh: "为 Managed Deep Agents 添加自定义工具"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-tools"
descriptionZh: "为托管智能体项目编写工具。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 为 Managed Deep Agents 添加自定义工具

> 为托管智能体项目编写工具。

自定义工具是智能体可以调用的应用代码，用来获取实时数据、查询数据库、执行代码或采取操作。与[指令](https://docs.langchain.com/langsmith/python/managed-deep-agents-instructions.md)和[技能](https://docs.langchain.com/langsmith/python/managed-deep-agents-skills.md)不同，MDA 不会自动发现这些工具。

若要从远程 MCP 服务器加载工具，请参阅[连接到 MCP 服务器](https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-connectors.md)。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

把自定义工具放在 `tools/` 下，在智能体入口中导入，再传给智能体定义：

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
my-agent/
  agent.py
  tools/
    customer.py
```

完整目录布局见[项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)。

如果要直接加载远程 MCP 服务器上的工具，而不将它们导入智能体入口，请改用 [MCP 连接器](https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-connectors.md)。

MCP 连接器也在 `tools/` 下声明，所以文件名 `tools/mcp.py` 保留给该声明。

## 添加工具 {#add-a-tool}

项目里的业务逻辑、私有 API、数据库访问等代码，都可以通过自定义工具提供给智能体。

<Steps>
<Step title="定义工具模块">
<a id="define-a-tool-module"></a>

```python tools/customer.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.tools import tool


@tool(parse_docstring=True)
def lookup_customer(customer_id: str) -> str:
    """Look up a customer record by ID.

    Args:
        customer_id: Customer ID from the CRM.
    """
    return f"Customer {customer_id} is on the enterprise plan."
```

工具应使用明确且唯一的名称，以避免冲突。更多 LangChain 工具定义说明见[工具](https://docs.langchain.com/oss/python/langchain/tools.md)。

</Step>
<Step title="将工具接入智能体">
<a id="attach-the-tool"></a>

在项目根目录的智能体入口中导入工具，并加入 `tools` 列表：

```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_deep_agent

from tools.customer import lookup_customer

agent = define_deep_agent(
    name="support-agent",
    model="openai:gpt-6.1-sol",
    tools=[lookup_customer],
)
```

导入方式与普通本地 Python 项目相同。

</Step>
<Step title="添加人工介入（可选）">
<a id="human-in-the-loop"></a>

在敏感的工具调用前暂停智能体，让人工批准、编辑或拒绝调用。

在智能体定义中设置 `interrupt_on`，还可选择设置 `permissions`，以控制工具调用和文件系统访问：

```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_deep_agent

from tools.customer import lookup_customer

agent = define_deep_agent(
    name="support-agent",
    model="openai:gpt-6.1-sol",
    tools=[lookup_customer],
    interrupt_on={"lookup_customer": True},
)
```

`interrupt_on` 字段使用与 LangChain [人工介入中间件](https://docs.langchain.com/oss/python/langchain/guardrails.md#human-in-the-loop)相同的中断行为。

有关决策类型（批准、编辑和拒绝）、条件中断及权限规则，见 Deep Agents 的[人工介入](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop.md)和[权限](https://docs.langchain.com/oss/python/deepagents/permissions.md)指南。

有关恢复已暂停运行的方式，见[响应中断](#respond-to-an-interrupt)。

如果希望在自定义工具发布到 Slack 的表单处暂停，请参阅[由智能体管理的中断](https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-owned-interrupts.md)。

想看在修改广告活动前暂停并在 Slack 中等待审批的完整项目，请参阅[付费媒体智能体模板](https://docs.langchain.com/langsmith/python/managed-deep-agents-paid-media-agent.md)。

</Step>
</Steps>

## 使用密钥与上下文 {#use-secrets-and-context}

工具从环境变量读取固定配置，如区域或端点 URL。将本地配置写到 `.env`，供 `mda dev` 使用。`mda deploy` 会把 `.env` 中的非保留值作为托管部署密钥转发。

凭据应通过[连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)管理。连接将凭据放在 LangSmith 工作区里，而非项目中，还可以为每位调用者解析不同的凭据。参见[使用要求身份验证的工具](#use-tools-that-require-authentication)。

关于请求元数据或功能开关等各次运行独有的值，请参阅[访问运行时上下文](#access-runtime-context)。

## 部署 {#deployment}

`mda dev` 和 `mda deploy` 将项目文件复制到编译产物，包括 `tools/` 下的模块。工具不会同步到 Context Hub，而是随智能体代码一起部署。

## 何时使用工具 {#when-to-use-tools}

| 概念 | 类型 | 如何提供给智能体 |
| - | - | - |
| **工具** | 应用代码 | 导入后传给智能体定义 |
| **[MCP 连接器](https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-connectors.md)** | 托管配置 | 在 `tools/` 下的 MCP 模块中声明，无需在智能体入口导入 |
| **[技能](https://docs.langchain.com/langsmith/python/managed-deep-agents-skills.md)** | 托管上下文 | 智能体在任务相关时加载的操作流程 |
| **[指令](https://docs.langchain.com/langsmith/python/managed-deep-agents-instructions.md)** | 托管上下文 | 始终生效的系统提示词 |

更多信息见[项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)。

## 响应中断 {#respond-to-an-interrupt}

运行遇到中断后会暂停，直到收到人工响应才继续。

* **本地开发时**，`mda dev` 在 LangSmith Studio 中运行智能体。Studio 会显示中断，让你检查等待执行的工具调用并恢复运行。
* **在已部署的智能体中**，通过 Agent Server API 传入 `Command(resume=...)` 以恢复暂停的运行。参见[通过服务器 API 实现人工介入](https://docs.langchain.com/langsmith/add-human-in-the-loop.md)。

人工介入需要持久化线程状态，以便暂停和恢复。检查点组件由托管运行时管理，因此无需额外配置。

## 使用要求身份验证的工具 {#use-tools-that-require-authentication}

如果工具需要 API 密钥或 OAuth 令牌，请在运行时通过[连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)解析凭据。`connections.get(...)` 接受连接标识及凭据归属方，并以字符串返回凭据。

第二个参数选择凭据归属方。传入 `{"type": "agent"}` 时，整个部署共享一份凭据，例如团队搜索密钥。传入 `{"type": "user"}` 时，使用调用者自己的凭据，让智能体以该用户身份操作。更多详情见[选择凭据归属方](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md#choose-a-credential-owner)。

此工具会解析调用者自己的 GitHub 凭据：

```python tools/get_github_user.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import httpx
from langchain.tools import tool
from managed_deepagents import connections


@tool
async def get_github_user() -> str:
    """Get the authenticated caller's GitHub login."""
    # Replace `frontend-github` with the name of your connection.
    access_token = await connections.get("frontend-github", {"type": "user"})
    async with httpx.AsyncClient(timeout=30.0) as client:
        response = await client.get(
            "https://api.github.com/user",
            headers={"Authorization": f"Bearer {access_token}"},
        )
        response.raise_for_status()
        return response.json()["login"]
```

由用户持有的连接需要每位调用者授权。某位调用者尚未授权服务时，第一次运行会因 [`credential_authorization_required` 中断](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections#handle-the-authorization-interrupt)而暂停。Slack 和 LangSmith Studio 会提供让调用者完成授权的流程。

使用 `mda connections create` 创建连接本身。创建方式、本地开发和授权中断见[管理连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)。

## 访问运行时上下文 {#access-runtime-context}

请求元数据或功能开关等每次运行独有的值，可通过工具所用的 LangChain 常规运行时上下文机制获取。参见[从工具中访问上下文](https://docs.langchain.com/oss/python/langchain/tools.md#access-context)。

有关 Managed Deep Agents 添加的调用者、消息渠道和沙盒字段，请参阅[运行时](https://docs.langchain.com/langsmith/python/managed-deep-agents-runtime.md)。

要从工具中读写线程的沙盒文件，请使用 `runtime.backend`。参见[从代码读写沙盒文件](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md#read-and-write-sandbox-files-from-code)。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-tools.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
