---
title: "Browserbase integrations"
titleZh: "Browserbase 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/browserbase"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Browserbase。"
---

# Browserbase 集成

[Browserbase](https://www.browserbase.com) 为智能体运行云浏览器，并提供[会话录制](https://docs.browserbase.com/platform/browser/observability/observability)和[实时视图](https://docs.browserbase.com/platform/browser/observability/session-live-view)，便于调试。同一 API 密钥也可访问 [Search](https://docs.browserbase.com/platform/search/overview) 和 [Fetch](https://docs.browserbase.com/platform/fetch/overview)，无需启动浏览器会话即可搜索和读取网页。

本页介绍如何将 Browserbase 与 [Deep Agents](/oss/deepagents/overview) 配合使用，包括通过 Stagehand 驱动云浏览器，以及把 Search 和 Fetch 作为智能体工具。

## 安装和设置 {#installation-and-setup}

从 [Browserbase](https://www.browserbase.com) 获取 API 密钥，并将其设为环境变量：

```bash
export BROWSERBASE_API_KEY="your-browserbase-api-key"
```

安装 [Browserbase Python SDK](https://github.com/browserbase/sdk-python)：


```bash pip
pip install "browserbase>=1.21.0"
```

```bash uv
uv add "browserbase>=1.21.0"
```



## Deep Agents {#deep-agents}

[深度智能体](/oss/deepagents/overview)可通过两种方式使用 Browserbase：用 Stagehand 工具操控云浏览器，或用 Search 和 Fetch 工具处理无需浏览器的网页。要判断何时该让智能体使用浏览器，请参阅[浏览器使用](/oss/deepagents/browser-use)。

### 使用 Stagehand 的浏览器工具 {#browser-tools-with-stagehand}

[Stagehand 集成](/oss/integrations/tools/stagehand)通过原生 Python 中间件提供 `run`、`snapshot` 和 `screenshot`。将配置好的 Stagehand 客户端传给 `StagehandMiddleware`，再把它加入智能体的 `middleware` 列表。无需 MCP 服务器，也不必编写自定义浏览器系统提示词。

浏览器由应用程序管理，可以在多次运行之间保持打开，从而复用标签页和登录状态。安装方法、完整智能体和资源清理步骤见[与深度智能体一起使用](/oss/integrations/tools/stagehand#use-with-a-deep-agent)。会话隔离见[选择浏览器作用域](/oss/deepagents/browser-use#choose-a-browser-scope)。

### 搜索和读取工具 {#search-and-fetch-tools}

将 Search 和 Fetch 作为智能体工具。这两个 API 不必开启浏览器会话即可搜索和读取页面。Fetch 不会执行 JavaScript。

运行示例之前，先安装智能体的依赖包，再配置模型供应商凭据：


```bash pip
pip install "browserbase>=1.21.0" deepagents langchain-openai
```

```bash uv
uv add "browserbase>=1.21.0" deepagents langchain-openai
```



```bash
export OPENAI_API_KEY="your-openai-api-key"
```

此示例使用 OpenAI 的 [GPT-6.1 Sol](https://developers.openai.com/api/docs/models/gpt-6.1-sol) 模型。调用 `search.web` 时省略 `provider`，即可使用项目默认的搜索供应商：

```python
import os

from browserbase import Browserbase
from deepagents import create_deep_agent
from langchain.tools import tool

bb = Browserbase(api_key=os.environ["BROWSERBASE_API_KEY"])


@tool
def web_search(query: str) -> str:
    """Search the web and return result titles and URLs."""
    response = bb.search.web(query=query, num_results=5)
    return "\n".join(f"{result.title}: {result.url}" for result in response.results)


@tool
def fetch_page(url: str) -> str:
    """Fetch a page as markdown without opening a browser."""
    return bb.fetch_api.create(url=url, format="markdown").content


agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    tools=[web_search, fetch_page],
    system_prompt="Search to find pages, then fetch the pages you need to read.",
)
```

要查看结合使用 Search、Fetch 和 Stagehand 的完整示例，请参阅 Browserbase 的 [Deep Agents 指南](https://docs.browserbase.com/integrations/langchain/deepagents)。
