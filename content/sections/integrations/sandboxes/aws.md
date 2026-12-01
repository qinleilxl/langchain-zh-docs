---
title: "AgentCoreSandbox integration"
titleZh: "AgentCoreSandbox 集成"
source: "https://docs.langchain.com/oss/python/integrations/sandboxes/aws"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 AgentCoreSandbox 沙箱后端。"
integration:
  name: AgentCoreSandbox
  pypi: langchain-agentcore-codeinterpreter
---

# AgentCoreSandbox 集成

[Amazon Bedrock AgentCore Code Interpreter](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/code-interpreter-tool.html) 是 [Deep Agents](https://github.com/langchain-ai/deepagents) 的沙箱后端，可以在隔离的微型虚拟机（MicroVM）中安全执行代码。

## 安装 {#installation}

```bash pip
pip install langchain-agentcore-codeinterpreter
```

```bash uv
uv add langchain-agentcore-codeinterpreter
```

## 创建沙箱后端 {#create-a-sandbox-backend}

有关用法、文件操作和生命周期的详情，请参阅[沙箱指南](/oss/deepagents/sandboxes)。

```python
from bedrock_agentcore.tools.code_interpreter_client import CodeInterpreter
from langchain_agentcore_codeinterpreter import AgentCoreSandbox

interpreter = CodeInterpreter(region="us-west-2")
interpreter.start()

backend = AgentCoreSandbox(interpreter=interpreter)
result = backend.execute("echo hello")
print(result.output)

interpreter.stop()
```

## 与 Deep Agents 搭配使用 {#use-with-deep-agents}

```python
from bedrock_agentcore.tools.code_interpreter_client import CodeInterpreter
from langchain_agentcore_codeinterpreter import AgentCoreSandbox
from langchain_anthropic import ChatAnthropic

from deepagents import create_deep_agent

interpreter = CodeInterpreter(region="us-west-2")
interpreter.start()

backend = AgentCoreSandbox(interpreter=interpreter)

agent = create_deep_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    system_prompt="You are a coding assistant with sandbox access.",
    backend=backend,
)

try:
    result = agent.invoke(
        {"messages": [{"role": "user", "content": "Write and run a Python script"}]}
    )
finally:
    interpreter.stop()
```

## 清理 {#cleanup}

使用完毕后，请务必停止解释器，以释放资源。

另见：[沙箱](/oss/deepagents/sandboxes)。
