---
title: "Browser Use integrations"
titleZh: "Browser Use 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/browser_use"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Browser Use。"
---

# Browser Use 集成

[Browser Use](https://browser-use.com) 为 AI 应用运行浏览器智能体和云浏览器：

- [Browser Use Cloud 智能体](https://docs.browser-use.com/cloud/agent/quickstart) 接收用自然语言描述的任务，在真实的浏览器中完成任务并返回结果。
- [云浏览器](https://docs.browser-use.com/cloud/browser/quickstart) 是可通过 CDP 控制的远程 Chrome 实例，支持隐身模式、代理、实时预览和录制。
- 开源 [`browser-use`](https://github.com/browser-use/browser-use) 库可在自己的计算机上运行浏览器智能体。

本页介绍如何为 LangChain 智能体配备一个工具，将网页任务交给 Browser Use Cloud 智能体。

## 安装与配置 {#installation-and-setup}

从 [Browser Use Cloud 仪表板](https://cloud.browser-use.com/settings?tab=api-keys&new=1)获取 API 密钥，并将其设置为 `BROWSER_USE_API_KEY` 环境变量：

```python Set API key icon="key"
import getpass
import os

if "BROWSER_USE_API_KEY" not in os.environ:
    os.environ["BROWSER_USE_API_KEY"] = getpass.getpass("Enter your Browser Use API key: ")
```

安装 [Browser Use SDK](https://pypi.org/project/browser-use-sdk/)：

```bash pip
pip install -U browser-use-sdk langchain
```
```bash uv
uv add browser-use-sdk langchain
```

## 浏览器智能体工具 {#browser-agent-tool}

下面的工具启动一次 Browser Use Cloud 智能体运行，等待运行结束，然后返回智能体的回答。运行结束后，云浏览器会保持开启，以便后续运行可以复用它，因此该工具会在返回前关闭浏览器。

```python Define the tool icon="tool"
from browser_use_sdk.v4 import BrowserUse
from langchain.tools import tool


@tool
def browser_use_task(task: str) -> str:
    """Complete a task in a real web browser and return the result.

    Describe the goal in plain language and include any URL to start from.
    """
    with BrowserUse() as client:
        run = client.runs.create(task)
        result = client.runs.wait_for_completion(run.id)
        # The run keeps its cloud browser alive for follow-up runs. Stop it.
        for event in client.runs.events(run.id).events:
            if event.type == "browser.ready":
                client.browsers.stop(event.data["browser_session_id"])
    if result.result is None:
        return f"Browser task ended with status {result.status}: {result.error}"
    return result.result
```

直接调用工具：

```python Call tool icon="rocket"
browser_use_task.invoke({"task": "Open https://example.com and return the page title."})
```

```text
Example Domain
```

### 在智能体中使用 {#use-within-an-agent}

```python Agent with tool icon="robot"
# pip install -qU "langchain[anthropic]" to call the model
from langchain.agents import create_agent

agent = create_agent(
    model="claude-sonnet-4-6",
    tools=[browser_use_task],
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What is the page title of https://example.com?"}]}
)
print(result["messages"][-1].content)
```

```text
The page title of [https://example.com](https://example.com) is **"Example Domain"**.
```

每次工具调用都会产生一次计费的 Browser Use Cloud 运行。费率见 [Browser Use 定价](https://browser-use.com/pricing)。

## 云浏览器 {#cloud-browsers}

如果要通过自己的 Playwright 或 Puppeteer 代码控制浏览器，可以创建云浏览器并连接其 CDP URL。参阅 [Browser Use 浏览器快速入门](https://docs.browser-use.com/cloud/browser/quickstart)。

## API 参考 {#api-reference}

会话、结构化输出、配置文件及其他选项见 [Browser Use 文档](https://docs.browser-use.com)。
