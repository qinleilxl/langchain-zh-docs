---
title: "LangSmith sandbox integration"
titleZh: "LangSmith 沙箱集成"
source: "https://docs.langchain.com/oss/python/integrations/sandboxes/langsmith"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 LangSmithSandbox 类型。"
integration:
  name: LangSmith sandbox
---

# LangSmith 沙箱集成

LangSmith 沙箱由 LangChain 托管，无需另行设置提供商账户、账单或基础设施。它是无需配置即可运行智能体代码的默认选项。如果你想使用自己的沙箱，也可以选择 AgentCore、Daytona、E2B、Modal、Runloop 或 Vercel 等第三方提供商。LangSmith 沙箱是 LangChain 平台的一部分，可与其他 LangSmith 资源一起管理。有关设置、快照、服务 URL 和身份验证代理的信息，请参阅 [LangSmith 沙箱文档](/langsmith/sandboxes)。

## 安装 {#installation}

```bash pip
pip install langsmith deepagents
```

```bash uv
uv add langsmith deepagents
```

## 设置 API 密钥 {#set-your-api-key}

```bash
export LANGSMITH_API_KEY="<your-api-key>"
```

`SandboxClient()` 会从环境变量中读取此密钥，不需要其他配置。

## 创建沙箱后端 {#create-a-sandbox-backend}

使用 `SandboxClient` 创建一个 LangSmith 沙箱，然后用 [LangSmithSandbox](https://reference.langchain.com/python/deepagents/backends/langsmith/LangSmithSandbox) 封装它，作为 [Deep Agents 后端](/oss/deepagents/backends)运行。

```python
from deepagents.backends.langsmith import LangSmithSandbox
from langsmith.sandbox import SandboxClient

client = SandboxClient()
ls_sandbox = client.create_sandbox()
backend = LangSmithSandbox(sandbox=ls_sandbox)

result = backend.execute("echo hello")
print(result.output)

# Delete the sandbox when you are done (see Clean up)
client.delete_sandbox(ls_sandbox.name)
```

## 与 Deep Agents 搭配使用 {#use-with-deep-agents}

将后端和聊天模型（例如 [ChatAnthropic](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic)）一起传给 [create_deep_agent](https://reference.langchain.com/python/deepagents/graph/create_deep_agent)，然后调用智能体。`try`/`finally` 代码块会在 try 块执行完毕或发生错误时删除沙箱。

```python
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langchain_anthropic import ChatAnthropic
from langsmith.sandbox import SandboxClient

client = SandboxClient()
ls_sandbox = client.create_sandbox()
backend = LangSmithSandbox(sandbox=ls_sandbox)

agent = create_deep_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    system_prompt="You are a coding assistant with sandbox access.",
    backend=backend,
)

try:
    result = agent.invoke(
        {
            "messages": [
                {"role": "user", "content": "Create a hello world Python script and run it"}
            ]
        }
    )
    print(result["messages"][-1].content_blocks)
finally:
    client.delete_sandbox(ls_sandbox.name)
```

## 清理 {#clean-up}

用完后请删除沙箱，因为沙箱在删除前会持续占用资源。

```python
client.delete_sandbox(ls_sandbox.name)
```

也可以在 [LangSmith 界面](https://smith.langchain.com)的 **沙箱（Sandboxes）**中管理沙箱资源。

更多细节请参阅：

- [Deep Agents 中的沙箱](/oss/deepagents/sandboxes)：生命周期、作用域和沙箱提供商对比。
- [LangSmith 沙箱](/langsmith/sandboxes)：快照、服务 URL、身份验证代理和 SDK 参考。
