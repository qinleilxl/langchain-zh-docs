---
title: "ModalSandbox integration"
titleZh: "ModalSandbox 集成"
source: "https://docs.langchain.com/oss/python/integrations/sandboxes/modal"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ModalSandbox 沙箱后端。"
integration:
  name: ModalSandbox
  pypi: langchain-modal
---

# ModalSandbox 集成

[Modal](https://modal.com) 提供支持 GPU 的无服务器容器基础设施。有关注册、认证和平台详情，请参阅 [Modal 文档](https://modal.com/docs)。

## 安装 {#installation}

```bash pip
pip install langchain-modal
```

```bash uv
uv add langchain-modal
```

## 创建沙箱后端 {#create-a-sandbox-backend}

在 Python 中，先用提供商的 SDK 创建沙箱，再用 [Deep Agents 后端](/oss/deepagents/backends)封装。

```python
import modal

from langchain_modal import ModalSandbox

app = modal.App.lookup("your-app")
modal_sandbox = modal.Sandbox.create(app=app)
backend = ModalSandbox(sandbox=modal_sandbox)

result = backend.execute("echo hello")
print(result.output)
```

## 与 Deep Agents 搭配使用 {#use-with-deep-agents}

```python
import modal
from langchain_anthropic import ChatAnthropic

from deepagents import create_deep_agent
from langchain_modal import ModalSandbox

app = modal.App.lookup("your-app")
modal_sandbox = modal.Sandbox.create(app=app)
backend = ModalSandbox(sandbox=modal_sandbox)

agent = create_deep_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    system_prompt="You are a coding assistant with sandbox access.",
    backend=backend,
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "Install numpy and calculate pi"}]}
)
```

## 清理 {#cleanup}

你需要通过 Modal 管理沙箱的生命周期。
使用完毕后，请终止沙箱。

另见：[沙箱](/oss/deepagents/sandboxes)。
