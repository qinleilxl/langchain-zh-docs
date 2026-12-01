---
title: "DaytonaSandbox integration"
titleZh: "DaytonaSandbox 集成"
source: "https://docs.langchain.com/oss/python/integrations/sandboxes/daytona"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 DaytonaSandbox 沙箱后端。"
integration:
  name: DaytonaSandbox
  pypi: langchain-daytona
---

# DaytonaSandbox 集成

[Daytona](https://daytona.io) 提供快速启动、支持多种语言的沙箱环境。有关注册、认证和平台详情，请参阅 [Daytona 文档](https://www.daytona.io/docs)。

## 安装 {#installation}

```bash pip
pip install langchain-daytona
```

```bash uv
uv add langchain-daytona
```

## 创建沙箱后端 {#create-a-sandbox-backend}

在 Python 中，先用提供商的 SDK 创建沙箱，再用 [Deep Agents 后端](/oss/deepagents/backends)封装。

```python
from daytona import Daytona

from langchain_daytona import DaytonaSandbox

sandbox = Daytona().create()
backend = DaytonaSandbox(sandbox=sandbox)

result = backend.execute("echo hello")
print(result.output)
```

## 与 Deep Agents 搭配使用 {#use-with-deep-agents}

```python
from daytona import Daytona
from langchain_anthropic import ChatAnthropic

from deepagents import create_deep_agent
from langchain_daytona import DaytonaSandbox

sandbox = Daytona().create()
backend = DaytonaSandbox(sandbox=sandbox)

agent = create_deep_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    system_prompt="You are a coding assistant with sandbox access.",
    backend=backend,
)

result = agent.invoke(
    {
        "messages": [
            {"role": "user", "content": "Create a hello world Python script and run it"}
        ]
    }
)
```

## 清理 {#cleanup}

你需要通过 Daytona SDK 管理沙箱的生命周期。
使用完毕后，请停止或销毁沙箱。

另见：[沙箱](/oss/deepagents/sandboxes)。
