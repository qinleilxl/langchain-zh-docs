---
title: "Add a custom search tool, memory, and a schedule"
titleZh: "添加自定义搜索工具、记忆和定时计划"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-tutorial"
descriptionZh: "用 Tavily 替换提供商的内置搜索，再为快速开始中的研究助手添加持久记忆与每日计划。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 添加自定义搜索工具、记忆和定时计划

> 用 Tavily 替换提供商的内置搜索，再为快速开始中的研究助手添加持久记忆与每日计划。

本教程接着[快速开始](https://docs.langchain.com/langsmith/python/managed-deep-agents-quickstart.md)继续。使用先前创建的 `research-assistant` 项目，保留已配置的模型和指令，并确保 `mda dev` 能运行。

`mda init` 也可能生成 `identity`、`sandbox/` 等文件和目录。本教程不修改它们，保持原样即可。

你将把快速开始中的内置搜索替换成自定义的 [Tavily](https://tavily.com) 搜索工具，启用持久记忆，添加每日计划，最后完成部署。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

## 扩展智能体 {#extend-the-agent}

<Steps>
<Step title="添加自定义搜索工具">
<a id="add-tool"></a>

提供商的内置搜索适合快速跑通。自定义工具能让你选择搜索 API、调整参数，并将工具代码保存在项目中。

> [!NOTE]
>
> 如果在[快速开始](https://docs.langchain.com/langsmith/python/managed-deep-agents-quickstart.md)中已经通过[连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)添加了 Tavily 工具，可以跳到下一步。

本教程使用的连接标识是 `research-tavily`。运行 `mda dev` 时，由智能体持有的连接从 `MDA_DEV_<SLUG>` 读取凭据。在 `.env` 中将 [Tavily API 密钥](https://app.tavily.com)设置为 `MDA_DEV_RESEARCH_TAVILY`：

```text .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
MDA_DEV_RESEARCH_TAVILY=<TAVILY_API_KEY>
```

安装 Tavily 客户端：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add tavily-python
```

创建自定义的 `internet_search` 工具。`connections.get(...)` 会在运行时解析密钥，因此本地和部署可以使用相同的工具代码：

```python tools/search.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import Literal

from langchain.tools import tool
from managed_deepagents import connections
from tavily import AsyncTavilyClient


@tool
async def internet_search(
    query: str,
    max_results: int = 5,
    topic: Literal["general", "news", "finance"] = "general",
) -> dict:
    """Search the internet for relevant sources."""
    api_key = await connections.get("research-tavily", {"type": "agent"})
    tavily_client = AsyncTavilyClient(api_key=api_key)
    return await tavily_client.search(
        query,
        max_results=max_results,
        topic=topic,
    )
```

用你编写的工具替换提供商的搜索工具字典。保留快速开始中的 `model` 值：

```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_deep_agent

from tools.search import internet_search

agent = define_deep_agent(
    name="research-assistant",
    model="openai:gpt-6.1-sol",
    tools=[internet_search],
)
```

如果 `mda dev` 已经在运行，请重启它。在 Studio 中询问：

```txt wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
What were the main announcements from the latest LangChain release?
```

确认智能体调用了 `internet_search`，并返回带有来源引用的答案。更多自定义工具示例见[自定义工具](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md)。

</Step>
<Step title="更新有关记忆的指令">
<a id="instructions"></a>

扩展 `instructions.md`，告诉智能体应该保留哪些共享知识。保留原来的研究行为，并增加记忆策略：

```markdown instructions.md theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Research assistant

You are a careful research assistant. Use internet search to find sources,
keep notes, and return concise answers with citations.

## Memory

- Record reusable research procedures and project knowledge that can improve future work.
- For release research, check the project's official changelog before secondary sources.
- Never store personal data or secrets in memory.
```

</Step>
<Step title="启用并使用持久记忆">
<a id="memory"></a>

持久记忆需要主动启用。在让智能体记住任何内容之前，请在项目根目录添加记忆声明：

```python memory.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import MemoryLayer, define_memory

memory = define_memory(agent=MemoryLayer())
```

该部署中的所有调用者都会共享且可以看到记忆，因此不要在其中存储个人数据或密钥。

重启 `mda dev`，让它发现新文件。在一个线程中让智能体研究某次版本发布，并记下一条可复用的项目规则，例如「研究版本发布时，应先查官方更新日志，再看二手资料」。然后在 Studio 中创建**新线程**，询问它会怎样研究下次发布。确认它在没有对话历史的新线程中仍会应用这条共享规则。

详情见[记忆](https://docs.langchain.com/langsmith/python/managed-deep-agents-memory.md)。

</Step>
<Step title="安排每日摘要">
<a id="schedule"></a>

在 `schedules/` 下添加一个模块，让智能体在没有用户消息时也能按 Cron 计划运行。此计划在每个工作日的太平洋时间上午 8 点运行：

```python schedules/daily_digest.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_schedule

schedule = define_schedule(
    cron="0 8 * * 1-5",
    timezone="America/Los_Angeles",
    prompt=(
        "Review durable memory for reusable research rules. "
        "Summarize anything useful, then list open questions for today."
    ),
)
```

如果第一次触发时记忆为空，智能体仍会返回有待解决的问题。

部署上线后，`mda deploy` 会将该计划同步到 LangSmith Cron 任务。完成下一步部署后，你应该看到：

* `mda deploy` 执行结束且未报告定时计划错误。不要传入 `--no-wait`，否则不会同步定时计划。
* 部署中有一个对应本文件的托管 Cron 任务。计划名与不含扩展名的模块名一致，即 `daily_digest`（Python）或 `daily-digest`（TypeScript）。
* Cron 任务不会立即运行摘要。首次触发要等到工作日的 America/Los\_Angeles 时区 8:00。

线程行为和限制见[定时计划](https://docs.langchain.com/langsmith/python/managed-deep-agents-schedules.md)。

</Step>
<Step title="部署并检查">
<a id="deploy"></a>

将项目部署到 LangSmith：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda deploy
```

成功后，CLI 会输出部署控制台 URL。部署会将指令同步到 Context Hub、上传编译后的项目，并同步每日计划。

为此部署创建 Tavily 连接。由智能体持有的凭据属于具体部署，所以要在首次部署成功后运行以下命令：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda connections create research-tavily --secret-from-env MDA_DEV_RESEARCH_TAVILY
```

之后轮换凭据时，新值会在下一次运行时生效，无需重新部署。其他创建方式及按调用者提供凭据的用法，见[管理连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)。

打开该 URL，确认：

* 部署已就绪。
* 存在 `daily_digest` 或 `daily-digest` Cron 任务。
* 执行一次测试聊天，追踪中能看到模型调用、`internet_search` 工具调用，以及记忆的读取或写入。

部署选项及故障排查，见[部署智能体](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy.md)与 [CLI 参考](https://docs.langchain.com/langsmith/python/managed-deep-agents-cli.md#deploy-projects)。

</Step>
</Steps>

## 后续步骤 {#next-steps}

<CardGroup cols={2}>
<Card title="自定义中间件" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-middleware.md" icon="settings" rich>
在模型和工具调用前后添加日志、重试、限制和防护措施。
</Card>
<Card title="身份" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md" icon="user" rich>
验证调用者身份，并在工具和中间件中使用经过验证的身份信息。
</Card>
<Card title="评估" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-evals.md" icon="checklist" rich>
用编码智能体和 eval-engineering 技能开发 Harbor 评估。
</Card>
</CardGroup>

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-tutorial.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
