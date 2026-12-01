---
title: "Browser use"
titleZh: "使用浏览器"
source: "https://docs.langchain.com/oss/python/deepagents/browser-use"
descriptionZh: "为深度智能体提供浏览器，使它能在网站上操作并对网页应用进行端到端测试。"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 使用浏览器

> 为深度智能体提供浏览器，使它能在网站上操作并对网页应用进行端到端测试。

启用浏览器后，深度智能体可通过工具控制浏览器。它可以打开页面、读取渲染后的内容、点击、输入文本和截图。常见用途有：

* **没有公开 API 的操作**：预订餐厅、完成结账，或沿不同网站的链接研究一个主题。
* **端到端测试**：通过网页应用的界面进行质量测试。LangChain 的开源编码智能体 [Open SWE](https://github.com/langchain-ai/open-swe) 在每个线程中都有一个浏览器，可以打开修改过的应用，直接在界面中验证改动。

要为托管智能体添加浏览器，请参阅[在 Managed Deep Agents 中使用浏览器](https://docs.langchain.com/langsmith/python/managed-deep-agents-browser-use.md)。

## 基础知识 {#understand-the-basics}

智能体使用网页需要两个组件：

| 组件 | 选项 |
| - | - |
| 浏览器 | <ul><li>**本地**：在自己的机器上或[沙箱](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)中运行 Chrome 或 Chromium。可以访问浏览器所在环境的 `localhost`，无需提供商账号。你需要自行安装和更新 Chrome。</li><li>**远程**：使用 [Browserbase](https://www.browserbase.com) 等提供商的云浏览器。它与你的机器隔离，需要 API 密钥，无法访问你的机器或沙箱中的 `localhost`。</li></ul> |
| 浏览器工具 | [Stagehand v4](https://docs.stagehand.dev/v4/integrations/agent-frameworks/deep-agents)（推荐）、[Playwright MCP](https://github.com/microsoft/playwright-mcp) 或 [agent-browser](https://github.com/vercel-labs/agent-browser) CLI。 |

### 将 Stagehand 与本地或远程浏览器搭配使用 {#use-stagehand-with-local-or-remote-browsers}

[Stagehand](https://docs.stagehand.dev/v4/first-steps/introduction) 的浏览器工具既支持本地 Chrome，也支持远程 Browserbase 会话。选择浏览器运行位置时，无需更换智能体所用的工具。Stagehand 为同一个可持续使用的浏览器提供三种工具：

| 工具 | 说明 |
| - | - |
| `snapshot` | 读取当前页面的无障碍树，并为可交互元素分配 ID。 |
| `run` | 对页面批量执行快照操作（`click`、`hover`、`fill`、`type`、`press`、`select`），也可以运行使用 Playwright 风格的 `page`、`context` 和 `browser` 对象的 JavaScript。 |
| `screenshot` | 将渲染后的页面截取为 PNG 或 JPEG。 |

元素的 ID 只在当前页面的最新快照中有效，智能体在导航后会获取新快照。

使用 [langchain-stagehand](https://github.com/langchain-ai/langchain-browserbase) 的 `StagehandMiddleware` 添加这些工具。将配置好的 Stagehand 客户端传给中间件，再将该中间件加入 `middleware`。无需设置 MCP 服务器、自定义工具定义或浏览器系统提示词。

完整配置参考见 [Stagehand 集成](https://docs.langchain.com/oss/python/integrations/tools/stagehand)。

### 其他浏览器工具 {#other-browser-tools}

* **[Playwright MCP](https://github.com/microsoft/playwright-mcp)**：微软提供的 MCP 服务器，支持 Playwright 浏览器操作。使用 MCP 适配器连接，命令为 `npx @playwright/mcp@latest`。参阅[模型上下文协议](https://docs.langchain.com/oss/python/langchain/mcp.md)。
* **[agent-browser](https://github.com/vercel-labs/agent-browser)**：Vercel Labs 的浏览器 CLI。将它安装到[沙箱](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)后，智能体就能借助 `execute` 工具运行 `agent-browser open`、`agent-browser snapshot` 等命令。

## 使用 Stagehand 连接 Browserbase {#use-stagehand-with-browserbase}

下面通过 Stagehand 工具让深度智能体控制一个 Browserbase 浏览器。智能体在本机运行，浏览器则运行在 Browserbase 上。

> [!NOTE]
>
> `langchain-stagehand` 要求 Python 3.11 或更高版本、LangChain 1.4.7 或更高版本，以及 Stagehand 4.3.0 或更高版本。

安装中间件、Deep Agents 和模型集成包：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install langchain-stagehand deepagents langchain-openai
```

设置 API 密钥：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export OPENAI_API_KEY="your-openai-api-key"
export BROWSERBASE_API_KEY="your-browserbase-api-key"
```

创建浏览器，并将 Stagehand 客户端传入中间件：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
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
                "content": (
                    "On opentable.com, find a table for two in San Francisco this Friday "
                    "at 7 PM. Stop before confirming, and report the restaurant, time, and booking link."
                ),
            }]
        })
        print(result["messages"][-1].content_blocks)
    finally:
        await browser.close()


asyncio.run(main())
```

浏览器工具是异步的，需使用 `ainvoke` 或 `astream`。浏览器由你的应用管理，使用完毕由应用关闭。在多次运行之间保持浏览器开启，可以复用标签页和登录状态。中间件不会修改系统提示词，而是把浏览器使用说明加到工具描述中。

本地 Chrome、截图以及与 LangChain 的 `create_agent` 搭配使用的说明见 [Stagehand 集成](https://docs.langchain.com/oss/python/integrations/tools/stagehand)。

> [!TIP]
>
> 快照可能很长。要避免占用主智能体的上下文，可将浏览器工具交给[子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md)，由主智能体将浏览器任务委派给它。

## 选择浏览器共享范围 {#choose-a-browser-scope}

复用浏览器会保留 Cookie 和网站登录状态，无需每轮重新登录。选择允许哪些对话共享该状态：

* **线程范围**：每段对话使用一个浏览器。例如，使用测试账号验证网页应用的改动。在同一段对话中继续迭代时，可以复用标签页和登录状态。另一个对话会取得一个独立浏览器，不会继承这些 Cookie 或登录状态。同一共享线程中的参与者可以使用该线程中已登录的账号。
* **用户范围**：同一个经过身份验证的用户，可在不同对话中复用浏览器登录状态。例如，用户只需登录一次预订网站，就能在新线程中进行另一项预订。

切勿跨无关用户复用个人浏览器会话。任何能让智能体访问该浏览器的人都可以使用其中已登录的账号。请使用应用身份验证层核实过的身份，不要依赖提示词中提供的用户 ID。

`StagehandMiddleware` 不负责选择共享范围，也不管理会话存储。由你的应用决定提供哪个 Stagehand 客户端。可以在指定范围内的顺序运行之间复用该客户端。为并发运行的智能体分别提供客户端和浏览器，以免导航互相干扰。

浏览器状态不属于 LangGraph 检查点。关闭或更换浏览器可能使登录状态丢失，网站也可能自行使其过期。

[Managed Deep Agents](https://docs.langchain.com/langsmith/python/managed-deep-agents-browser-use.md#choose-a-scope) 会管理线程和用户范围。启用用户范围时，各线程有独立窗口，但共享登录状态。

## 在 LangSmith 沙箱中用 Chrome 测试应用 {#test-an-app-with-chrome-in-a-langsmith-sandbox}

本示例演示端到端测试：编码智能体修改应用后，用浏览器打开应用，检查改动。Open SWE 通过 [Managed Deep Agents](https://docs.langchain.com/langsmith/python/managed-deep-agents-browser-use.md) 获得浏览器。下面在 LangSmith 沙箱中实现同类检查。

[LangSmith 沙箱](https://docs.langchain.com/langsmith/sandboxes.md) 同时运行应用和 Chrome，因此浏览器可通过 `localhost` 打开应用。智能体在本机运行，使用 `LangSmithSandbox` 后端访问文件系统并提供 `execute` 工具。

本示例通过 `execute` 使用 agent-browser，不使用 MCP。每次 CLI 调用都会复用沙箱内名为 `qa` 的浏览器会话。无需 Browserbase 账号，也无需在本机运行 Docker 守护进程。

### 准备沙箱快照 {#prepare-the-sandbox-snapshot}

[快照](https://docs.langchain.com/langsmith/sandbox-snapshots.md)保存新沙箱的文件系统和依赖项。创建一份包含你的应用及其依赖、Node.js 和 curl 的快照。在准备快照时，安装 agent-browser 和 Chrome for Testing：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
npm install -g agent-browser@latest
agent-browser install --with-deps
```

使用运行浏览器的同一用户进行安装。Linux 依赖安装程序需要具备安装系统软件包的权限。将准备好的文件系统保存为快照，并保留其 ID。创建和保存快照的方法见[从运行中的沙箱创建快照](https://docs.langchain.com/langsmith/sandbox-snapshots.md#capture-a-snapshot-from-a-running-sandbox)。

在运行智能体的机器上设置以下变量：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_API_KEY="your-langsmith-api-key"
export OPENAI_API_KEY="your-openai-api-key"
export QA_SNAPSHOT_ID="your-prepared-snapshot-id"
export QA_START_COMMAND="cd /app && npm run dev -- --host 0.0.0.0 --port 3000"
```

用你的应用启动命令替换 `QA_START_COMMAND`。示例要求应用在沙箱内监听 `3000` 端口。

### 创建测试智能体 {#create-the-qa-agent}

此代码启动应用，等待它响应，然后打开浏览器。随后，智能体通过 `execute` 操作界面。在清理前下载截图，因为删除沙箱也会删除其中的文件。

在宿主机上安装所需的软件包：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install deepagents langsmith langchain-openai
```

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
from pathlib import Path

from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langsmith.sandbox import SandboxClient

client = SandboxClient()
sandbox = client.create_sandbox(snapshot_id=os.environ["QA_SNAPSHOT_ID"])
backend = LangSmithSandbox(sandbox=sandbox)

try:
    app = sandbox.run(os.environ["QA_START_COMMAND"], wait=False, timeout=0, idle_timeout=-1)
    for command in [
        "curl --fail --retry 20 --retry-connrefused --retry-delay 1 "
        "--retry-max-time 30 http://127.0.0.1:3000",
        'agent-browser --session qa --args "--no-sandbox" '
        "open http://127.0.0.1:3000",
    ]:
        response = backend.execute(command)
        if response.exit_code != 0:
            raise RuntimeError(response.output)

    agent = create_deep_agent(
        model="openai:gpt-6.1-sol",
        backend=backend,
        system_prompt=(
            "Test the app through its UI using execute and agent-browser. "
            "Use agent-browser --session qa for every browser command. "
            "Use snapshot -i to inspect controls, then click or fill them. "
            "Take a new snapshot after page changes. Do not edit the app "
            "or alter its state by executing JavaScript. Save a screenshot "
            "to /tmp/qa.png before reporting observed results and failures."
        ),
    )
    result = agent.invoke({
        "messages": [{
            "role": "user",
            "content": "Sign up as qa@example.com and confirm that the dashboard loads.",
        }]
    })
    print(result["messages"][-1].content_blocks)
    image = backend.download_files(["/tmp/qa.png"])[0]
    if image.error:
        raise RuntimeError(image.error)
    Path("qa.png").write_bytes(image.content)
finally:
    client.delete_sandbox(sandbox.name)
    client.close()
```

对于以 root 用户运行的沙箱镜像，示例使用 `--no-sandbox` 禁用 Chrome 的内部沙箱。用完即弃的 LangSmith 沙箱提供外层隔离。若镜像支持 Chrome 的内部沙箱，请省略该标志。

截图是下载到本机的产物，模型不会自动看到它。要让模型看到图像，请参阅[多模态输入](https://docs.langchain.com/oss/python/deepagents/multimodal.md)。需要确定性的测试结果时，请使用独立断言。智能体的报告和指令不能充当安全边界。

## 保护浏览器会话 {#secure-browser-sessions}

在浏览器中运行的代码，可以使用该会话登录的任何账号，并访问浏览器可达的任何网站。为智能体提供浏览器之前，请注意：

* 使用 Stagehand 处理不受信任的任务时，以 Browserbase 作为隔离边界。`run` 会在浏览器中执行模型编写的 JavaScript。请参阅 Stagehand 的[安全边界](https://docs.stagehand.dev/v4/integrations/agent-frameworks/overview#security-boundary)。
* 采用[沙箱内的质量测试方法](#test-an-app-with-chrome-in-a-langsmith-sandbox)时，LangSmith 沙箱是隔离边界。用完即弃的沙箱将 Chrome 和应用与你的机器隔离。
* 测试结账和表单流程时，使用测试账号和测试支付方式，并在任何会正式购买的操作前[要求批准](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop.md)。
* 将网页内容视为不受信任的输入。页面可能含有意图改变智能体行为的文字。
* 将凭据留在应用环境中，不要放进提示词或浏览器工具的输入。使用 MCP 时，只给服务器提供必需的凭据。

## 相关文档 {#see-also}

* [Stagehand 集成](https://docs.langchain.com/oss/python/integrations/tools/stagehand)

* [Browserbase 集成](https://docs.langchain.com/oss/python/integrations/providers/browserbase.md)

* [在 Managed Deep Agents 中使用浏览器](https://docs.langchain.com/langsmith/python/managed-deep-agents-browser-use.md)

* [沙箱](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)

* [人在回路](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop.md)

* [模型上下文协议（MCP）](https://docs.langchain.com/oss/python/langchain/mcp.md)

* [Stagehand 的 Deep Agents 文档](https://docs.stagehand.dev/v4/integrations/agent-frameworks/deep-agents)

***

[通过 MCP 接入这些文档](https://docs.langchain.com/use-these-docs.md)，你喜欢的智能体就能实时查阅并回答问题。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/browser-use.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
