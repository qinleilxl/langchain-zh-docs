---
title: "Amazon Bedrock agentcore code interpreter integration"
titleZh: "Amazon Bedrock AgentCore 代码解释器集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/bedrock_agentcore_code_interpreter"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Amazon Bedrock AgentCore 代码解释器。"
integration:
  name: CodeInterpreterToolkit
  pypi: langchain-aws
---

# Amazon Bedrock AgentCore 代码解释器集成


[Amazon Bedrock AgentCore Code Interpreter](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/code-interpreter-tool.html) 让智能体能够在安全的托管沙箱中执行代码。智能体可以运行 Python、JavaScript 和 TypeScript 代码，以进行计算、数据分析、文件操作和可视化。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | [JS 支持](/oss/javascript/integrations/tools) | 版本 |
|:------|:--------|:------------:|:---------------------------------------------------------------:|:--------:|
| [`CodeInterpreterToolkit`](https://github.com/langchain-ai/langchain-aws/tree/main/libs/aws/langchain_aws/tools) | [`langchain-aws`](https://pypi.org/project/langchain-aws/) | ❌ | ❌ | ![PyPI 版本](https://img.shields.io/pypi/v/langchain-aws?style=flat-square&label=%20) |

### 工具功能 {#tool-features}

| [返回制品](/oss/langchain/tools) | 原生异步 | 返回数据 | 价格 |
|:-----------------------------------------------:|:------------:|:-----------:|:-------:|
| ✅ | ✅ | 文本、文件、图像 | 按用量付费（AWS） |

### 可用工具 {#available-tools}

工具包提供多种用于执行代码和管理文件的工具：

| 工具 | 说明 |
|:-----|:------------|
| `execute_code` | 运行 Python、JavaScript 或 TypeScript 代码，保留执行状态 |
| `execute_command` | 在环境中运行 Shell 命令 |
| `read_files` | 读取环境中的文件内容 |
| `write_files` | 创建或更新文件 |
| `list_files` | 列出目录中的文件 |
| `delete_files` | 从环境中移除文件 |
| `upload_file` | 上传文件并附带内容说明 |
| `install_packages` | 安装 Python 软件包 |
| `start_command_execution` | 异步启动耗时命令 |
| `get_task` | 按 task_id 查询异步任务状态 |
| `stop_task` | 按 task_id 停止正在运行的异步任务 |

## 配置 {#setup}

此集成包含在 `langchain-aws` 软件包中，该包对 `bedrock-agentcore` SDK 进行了封装。

```bash pip
pip install -U langchain-aws bedrock-agentcore
```
```bash uv
uv add langchain-aws bedrock-agentcore
```

### 凭据 {#credentials}

需要为 AWS 凭据配置使用 Bedrock AgentCore Code Interpreter 的权限。所需 IAM 权限见 [Amazon Bedrock AgentCore 文档](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html)。

还可以选择配置 LangSmith，以获得更好的可观测性：

```python
import os

os.environ["LANGSMITH_API_KEY"] = "your-api-key"
os.environ["LANGSMITH_TRACING"] = "true"
```

## 实例化 {#instantiation}

工具包通过**异步**工厂函数创建：

```python
from langchain_aws.tools import create_code_interpreter_toolkit

# Create toolkit and get tools (async)
toolkit, code_tools = await create_code_interpreter_toolkit(region="us-west-2")
```

## 调用 {#invocation}

### 直接使用工具 {#direct-tool-usage}

获取所需工具并调用：

```python
# Get tools by name
tools_by_name = toolkit.get_tools_by_name()

# Execute Python code
result = tools_by_name["execute_code"].invoke({
    "code": """
import numpy as np
data = [1, 2, 3, 4, 5]
print(f"Mean: {np.mean(data)}")
print(f"Sum: {np.sum(data)}")
""",
    "language": "python"
})
print(result)
```

### 在智能体中使用 {#use-within-an-agent}

```python
import asyncio
from langchain.agents import create_agent
from langchain.chat_models import init_chat_model
from langchain_aws.tools import create_code_interpreter_toolkit

async def main():
    # Create toolkit
    toolkit, code_tools = await create_code_interpreter_toolkit(region="us-west-2")

    # Initialize chat model
    llm = init_chat_model(
        "us.anthropic.claude-sonnet-4-20250514-v1:0",
        model_provider="bedrock_converse",
    )

    # Create agent with code interpreter tools
    agent = create_agent(
        model=llm,
        tools=code_tools,
    )

    # Create config with thread_id for session isolation
    config = {"configurable": {"thread_id": "session-123"}}

    # Run the agent
    result = await agent.ainvoke(
        {"messages": [{"role": "user", "content": "Calculate the factorial of 10"}]},
        config=config
    )
    print(result["messages"][-1].content)

    # Clean up when done
    await toolkit.cleanup()

asyncio.run(main())
```

## 按会话线程隔离 {#thread-based-session-isolation}

工具包可通过 `thread_id` 同时运行多个会话。每个会话线程都有自己的代码解释器会话，状态彼此隔离：

```python
# Different threads have isolated sessions
config_user1 = {"configurable": {"thread_id": "user-1"}}
config_user2 = {"configurable": {"thread_id": "user-2"}}

# Variables defined in user-1's session won't exist in user-2's session
await agent.ainvoke(
    {"messages": [{"role": "user", "content": "Set x = 100"}]},
    config=config_user1
)

await agent.ainvoke(
    {"messages": [{"role": "user", "content": "What is x?"}]},  # x is undefined here
    config=config_user2
)
```

## 文件操作 {#working-with-files}

### 写入和读取文件 {#write-and-read-files}

```python
tools_by_name = toolkit.get_tools_by_name()

# Write a file
tools_by_name["write_files"].invoke({
    "files": [{"path": "data.csv", "text": "name,value\nAlice,100\nBob,200"}]
})

# Read it back
content = tools_by_name["read_files"].invoke({"paths": ["data.csv"]})
print(content)

# List files in current directory
files = tools_by_name["list_files"].invoke({"directory_path": "."})
print(files)
```

### 上传文件并附带说明 {#upload-files-with-descriptions}

```python
tools_by_name["upload_file"].invoke({
    "path": "sales.csv",
    "content": "date,revenue,product\n2024-01-01,1000,Widget\n2024-01-02,1500,Gadget",
    "description": "Sales data with columns: date, revenue, product_id"
})
```

## 安装软件包 {#installing-packages}

```python
tools_by_name["install_packages"].invoke({
    "packages": ["pandas>=2.0", "matplotlib", "scikit-learn"],
    "upgrade": False
})
```

## 管理异步任务 {#async-task-management}

可以异步启动耗时命令，并查看其执行状态：

```python
tools_by_name = toolkit.get_tools_by_name()
config = {"configurable": {"thread_id": "session-123"}}

# Start a long-running command asynchronously
result = tools_by_name["start_command_execution"].invoke(
    {"command": "python long_running_script.py"},
    config=config
)
# Returns a task_id

# Check task status
status = tools_by_name["get_task"].invoke(
    {"task_id": "task-abc123"},
    config=config
)
print(status)

# Stop a running task if needed
tools_by_name["stop_task"].invoke(
    {"task_id": "task-abc123"},
    config=config
)
```

## 清理会话 {#session-cleanup}

使用完毕后务必清理会话，释放资源：

```python
# Clean up all sessions
await toolkit.cleanup()

# Or clean up a specific thread's session
await toolkit.cleanup(thread_id="session-123")
```

---

## API 参考 {#api-reference}

有关全部功能和配置的详细说明，请参阅：

- [langchain-aws API 参考](https://reference.langchain.com/python/langchain-aws)
- [Amazon Bedrock AgentCore 文档](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html)
