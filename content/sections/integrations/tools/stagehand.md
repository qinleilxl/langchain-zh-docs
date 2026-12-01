---
title: "Stagehand + Browserbase integration"
titleZh: "Stagehand 与 Browserbase 集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/stagehand"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 StagehandMiddleware 浏览器工具。"
integration:
  name: Stagehand
---

# Stagehand 与 Browserbase 集成


[Stagehand](https://docs.stagehand.dev/v4/first-steps/introduction) 是 [Browserbase](/oss/integrations/providers/browserbase) 提供的开源浏览器智能体 SDK。`StagehandMiddleware` 为 LangChain 或 Deep Agents 智能体添加 `run`、`snapshot` 和 `screenshot` 三种工具。向中间件传入已配置的 Stagehand 客户端即可，无需 MCP 服务器、自定义工具定义或浏览器系统提示词。

有关适用场景、浏览器作用域与沙箱测试配置，请参阅[浏览器使用指南](/oss/deepagents/browser-use)。

> [!NOTE]
>
> `langchain-stagehand` 要求 Python 3.11 或更高版本、LangChain 1.4.7 或更高版本，以及 Stagehand 4.3.0 或更高版本。


## 工具 {#tools}

| 工具 | 说明 |
|------|-------------|
| `run` | 对当前活动页面执行操作。可传入 `code`（使用 Playwright 风格的 `page`、`context` 和 `browser` 对象的 JavaScript），也可传入 `actions`（根据快照 ID 批量执行 `click`、`hover`、`fill`、`type`、`press` 和 `select` 操作）。 |
| `snapshot` | 获取当前活动页面的无障碍树，为 `run` 操作分配以方括号标出的 ID。每次调用都会替换上一次的 ID。 |
| `screenshot` | 返回模型可见的 PNG 或 JPEG 图像。接受可选参数 `fullPage`、`type` 和 `quality`；`quality` 仅适用于 JPEG。 |

`run` 支持两种输入结构：

```json JavaScript
{ "code": "await page.goto('https://example.com'); return await page.title();" }
```

```json 快照操作
{ "actions": [{ "op": "click", "id": "1-42" }] }
```

请使用最新 `snapshot` 响应中的 ID，替换示例值 `1-42`。页面跳转后或 ID 失效时，请重新获取快照。

## 配置 {#setup}

安装中间件、Deep Agents 和模型集成包：

```bash
pip install langchain-stagehand deepagents langchain-openai
```

设置模型提供方凭据和 [Browserbase API 密钥](https://www.browserbase.com)：

```bash
export OPENAI_API_KEY="your-openai-api-key"
export BROWSERBASE_API_KEY="your-browserbase-api-key"
```

## 与深度智能体搭配使用 {#use-with-a-deep-agent}

创建 Browserbase 浏览器，连接 Stagehand 客户端，再将中间件传给 [`create_deep_agent`](https://reference.langchain.com/python/deepagents/graph/create_deep_agent)：

```python
import asyncio
import os

from deepagents import create_deep_agent
from langchain_stagehand import StagehandMiddleware
from stagehand import Stagehand, browserbase


async def main():
    browser = await browserbase.launch(api_key=os.environ["BROWSERBASE_API_KEY"])
    try:
        stagehand = await Stagehand.create(browser=browser)
        agent = create_deep_agent(
            model="openai:gpt-6.1-sol",
            middleware=[StagehandMiddleware(stagehand=stagehand)],
        )
        result = await agent.ainvoke({
            "messages": [{
                "role": "user",
                "content": "Open news.ycombinator.com, read the top three stories, and summarize each one.",
            }]
        })
        print(result["messages"][-1].content_blocks)
    finally:
        await browser.close()


asyncio.run(main())
```

请使用 `ainvoke` 或 `astream`，因为浏览器工具是异步的。中间件会在工具描述中提供浏览器使用指导，不会更改系统提示词。这些工具使用 Stagehand 提供的 Playwright 风格接口，无需另设 Stagehand 模型。

### 与 LangChain 搭配使用 {#use-with-langchain}

保留相同的浏览器配置，将 `create_deep_agent` 替换为 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent)：

```python
from langchain.agents import create_agent

agent = create_agent(
    model="openai:gpt-6.1-sol",
    middleware=[StagehandMiddleware(stagehand=stagehand)],
)
```

## 选择浏览器 {#choose-the-browser}

应用程序直接配置浏览器和 Stagehand 客户端，无需通过 MCP 服务器环境变量配置。

- **Browserbase**：如上例所示，使用 `browserbase.launch(api_key=...)`。浏览器在远端运行，因此无法访问你本机或沙箱中的 `localhost`。
- **本地 Chrome**：使用 `local_browser.launch(headless=True)` 可在不显示窗口的情况下运行。Chrome 与应用程序共用 `localhost`，且需安装 Google Chrome 或 Chromium。

若要使用本地 Chrome，请将启动浏览器和设置客户端的代码替换为：

```python
from stagehand import Stagehand, local_browser

browser = await local_browser.launch(headless=True)
stagehand = await Stagehand.create(browser=browser)
middleware = StagehandMiddleware(stagehand=stagehand)
```

继续使用应用层原有的 `try` / `finally` 清理逻辑。所有 Stagehand 客户端设置仍可通过 `Stagehand.create(...)` 配置。

若要使用 LangSmith 沙箱后端，在应用所在环境运行 Chrome，请参阅[使用 LangSmith 沙箱中的 Chrome 测试应用](/oss/deepagents/browser-use#test-an-app-with-chrome-in-a-langsmith-sandbox)。

## 管理浏览器生命周期 {#manage-browser-lifetime}

客户端和浏览器由应用程序管理。中间件在多次运行中复用传入的客户端，不会关闭或重新创建它。让浏览器保持打开，以保留标签页和登录状态。用完后调用 `await browser.close()`。如果浏览器断开连接，请提供新配置的客户端。

自行选择仅在单个会话线程内复用登录状态，还是在同一个已验证用户的多次会话中复用。中间件不负责选择作用域、存储会话或保存浏览器检查点。请为并发智能体分配独立的客户端和浏览器。取舍与用户隔离要求见[选择浏览器作用域](/oss/deepagents/browser-use#choose-a-browser-scope)。

`screenshot` 工具直接向模型返回图像。`run` 内的代码如用 `path` 保存截图，文件会写入当前工作目录，而不是 Deep Agents 后端。目前还不支持将制品保存到后端。

## 操作执行前要求批准 {#require-approval-before-actions}

`snapshot` 和 `screenshot` 只读取页面。`run` 可以导航、点击、键入文本和提交表单。要在执行前审核每次 `run` 调用，请保留上述浏览器配置，并为智能体添加 `interrupt_on` 和检查点保存器：

```python
from langgraph.checkpoint.memory import InMemorySaver

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    middleware=[StagehandMiddleware(stagehand=stagehand)],
    interrupt_on={"run": True},
    checkpointer=InMemorySaver(),
)
config = {"configurable": {"thread_id": "browser-1"}}
```

将 `config` 传给 `ainvoke`，审核中断并恢复运行时请保持浏览器打开。每次中断都会列出待执行的 `run` 参数。批准与恢复流程见[人工审核](/oss/deepagents/human-in-the-loop)。

## 安全 {#security}

`run` 会在 Stagehand 浏览器扩展内执行模型编写的 JavaScript。代码可访问该会话已登录的任意账户，以及浏览器可访问的任意站点。对于不受信任的任务，请使用 Browserbase 作为隔离边界。Playwright 风格的 API 并非通用安全沙箱。参见 Stagehand 的[安全边界](https://docs.stagehand.dev/v4/integrations/agent-frameworks/overview#security-boundary)。

将页面内容视为不受信任的输入。请将凭据留在应用环境中，不要放入提示词或浏览器工具的输入。不要在互不相关的用户之间共享个人浏览器会话。

## 相关资源 {#related-resources}


**[浏览器使用指南](/oss/deepagents/browser-use)**

介绍适用场景、浏览器作用域和沙箱测试配置。


**[中间件源码和示例](https://github.com/langchain-ai/langchain-browserbase)**

介绍 LangChain 原生中间件、客户端生命周期和浏览器工具。


**[Stagehand Deep Agents 文档](https://docs.stagehand.dev/v4/integrations/agent-frameworks/deep-agents)**

上游提供的 MCP 方案，也适用于 JavaScript 智能体。


**[Browserbase 提供商页面](/oss/integrations/providers/browserbase)**

介绍 Browserbase 配置，以及 Search 和 Fetch 工具。
