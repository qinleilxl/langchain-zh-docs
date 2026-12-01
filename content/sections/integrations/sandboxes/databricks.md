---
title: "DatabricksSandbox integration"
titleZh: "DatabricksSandbox 集成"
source: "https://docs.langchain.com/oss/python/integrations/sandboxes/databricks"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 DatabricksSandbox 沙箱后端。"
integration:
  name: DatabricksSandbox
  pypi: databricks-langchain
---

# DatabricksSandbox 集成

[Databricks](https://www.databricks.com/) 沙箱是 Databricks 平台上的托管隔离计算环境。`DatabricksSandbox` 通过 [`databricks-sdk`](https://pypi.org/project/databricks-sdk/) 在 Databricks 沙箱内运行 [Deep Agents](https://github.com/langchain-ai/deepagents) 的 Shell 和文件系统工具。有关工作区设置和身份验证，请参阅 [Databricks 文档](https://docs.databricks.com/)。

> [!NOTE]
>
> `DatabricksSandbox` 后端需要 `databricks-langchain>=0.22.0`。


## 安装 {#installation}

```bash pip
pip install 'databricks-langchain[deepagents]>=0.22.0'
```

```bash uv
uv add 'databricks-langchain[deepagents]>=0.22.0'
```

## 创建沙箱后端 {#create-a-sandbox-backend}

`DatabricksSandbox` 绑定到已运行的沙箱。使用 Databricks SDK 创建或复用一个沙箱，等待其状态变为 `RUNNING`，然后将其封装为 [Deep Agents 后端](/oss/deepagents/backends)。沙箱的创建、启动和删除由应用代码负责，智能体无需管理这些操作。

```python
import time

from databricks.sdk import WorkspaceClient
from databricks.sdk.service.sandbox import (
    ComputeSpec,
    Sandbox,
    SandboxSpec,
    SandboxState,
)
from google.protobuf.duration_pb2 import Duration

from databricks_langchain import DatabricksSandbox

client = WorkspaceClient()

sandbox_id = "my-agent-sandbox"
name = f"sandboxes/{sandbox_id}"

client.sandbox.create_sandbox(
    Sandbox(
        spec=SandboxSpec(
            compute=ComputeSpec(inactivity_timeout=Duration(seconds=900))
        )
    ),
    sandbox_id=sandbox_id,
)

# Wait until the sandbox is RUNNING before running commands.
while client.sandbox.get_sandbox(name).status.state != SandboxState.SANDBOX_STATE_RUNNING:
    time.sleep(3)

backend = DatabricksSandbox(client, name)

result = backend.execute("echo hello")
print(result.output)
```

## 与 Deep Agents 搭配使用 {#use-with-deep-agents}

```python
from deepagents import create_deep_agent
from langchain_anthropic import ChatAnthropic

# `backend` from the previous step, bound to a RUNNING Databricks sandbox.
agent = create_deep_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    system_prompt="You are a coding assistant with sandbox access.",
    backend=backend,
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "Write and run a Python script"}]}
)
```

你可以使用任意 LangChain 聊天模型，包括通过 Databricks Model Serving 提供的 [`ChatDatabricks`](/oss/integrations/chat/databricks)。

## 清理 {#cleanup}

你需要负责管理沙箱的生命周期。
沙箱在删除前会持续占用资源，使用完毕后请将其删除。

```python
client.sandbox.delete_sandbox(name)
```

另请参阅：[沙箱](/oss/deepagents/sandboxes)。
