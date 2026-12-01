---
title: "Langfuse integrations"
titleZh: "Langfuse 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/langfuse"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Langfuse。"
---

# Langfuse 集成

> **Langfuse 是什么？** [Langfuse](https://langfuse.com) 是开源的大语言模型工程平台，可帮助团队追踪 API 调用、监控性能并调试 AI 应用。

## 追踪 LangChain {#tracing-langchain}

[Langfuse Tracing](https://langfuse.com/docs/tracing) 通过 LangChain 回调（[Python](https://reference.langchain.com/python/langchain-core/callbacks)、[JS](https://reference.langchain.com/javascript/langchain-core/callbacks)）与 LangChain 集成。Langfuse SDK 会为 LangChain 应用的每次运行自动创建嵌套追踪记录，方便记录、分析和调试应用。

可以通过（1）构造函数参数或（2）环境变量配置集成。要获取 Langfuse 凭据，可在 [cloud.langfuse.com](https://cloud.langfuse.com) 注册，也可[自行托管 Langfuse](https://langfuse.com/self-hosting)。

### 构造函数参数 {#constructor-arguments}

```python
pip install langfuse
```

```python
from langfuse import Langfuse, get_client
from langfuse.langchain import CallbackHandler
from langchain_openai import ChatOpenAI  # Example LLM
from langchain_core.prompts import ChatPromptTemplate

# Initialize Langfuse client with constructor arguments
Langfuse(
    public_key="your-public-key",
    secret_key="your-secret-key",
    host="https://cloud.langfuse.com"  # Optional: defaults to https://cloud.langfuse.com
)

# Get the configured client instance
langfuse = get_client()

# Initialize the Langfuse handler
langfuse_handler = CallbackHandler()

# Create your LangChain components
llm = ChatOpenAI(model_name="gpt-6.1-sol")
prompt = ChatPromptTemplate.from_template("Tell me a joke about {topic}")
chain = prompt | llm

# Run your chain with Langfuse tracing
response = chain.invoke({"topic": "cats"}, config={"callbacks": [langfuse_handler]})
print(response.content)

# Flush events to Langfuse in short-lived applications
langfuse.flush()
```

### 环境变量 {#environment-variables}

```bash filename=".env"
LANGFUSE_SECRET_KEY="sk-lf-..."
LANGFUSE_PUBLIC_KEY="pk-lf-..."
# 🇪🇺 EU region
LANGFUSE_HOST="https://cloud.langfuse.com"
# 🇺🇸 US region
# LANGFUSE_HOST="https://us.cloud.langfuse.com"
```
```python
# Initialize Langfuse handler
from langfuse.langchain import CallbackHandler
langfuse_handler = CallbackHandler()

# Your LangChain code

# Add Langfuse handler as callback (classic and LCEL)
chain.invoke({"input": "<user_input>"}, config={"callbacks": [langfuse_handler]})
```

要了解如何将集成与 Langfuse 的其他功能结合使用，请参阅[此端到端示例](https://langfuse.com/docs/integrations/langchain/example-python)。

## 追踪 LangGraph {#tracing-langgraph}

本节演示如何通过 [LangChain 集成](https://langfuse.com/docs/integrations/langchain/tracing)，使用 [Langfuse](https://langfuse.com/docs) 调试、分析和迭代 LangGraph 应用。

### 初始化 Langfuse {#initialize-langfuse}

**注意：** 需要 Python 3.11 或更高版本（参见 [GitHub 议题](https://github.com/langfuse/langfuse/issues/1926)）。

从 Langfuse 界面的项目设置中获取 [API 密钥](https://langfuse.com/faq/all/where-are-langfuse-api-keys)，将其添加到环境变量，用于初始化 Langfuse 客户端。


```python
pip install langfuse
pip install langchain langgraph langchain_openai
```


```python
import os

# get keys for your project from https://cloud.langfuse.com
os.environ["LANGFUSE_PUBLIC_KEY"] = "pk-lf-***"
os.environ["LANGFUSE_SECRET_KEY"] = "sk-lf-***"
os.environ["LANGFUSE_HOST"] = "https://cloud.langfuse.com" # for EU data region
# os.environ["LANGFUSE_HOST"] = "https://us.cloud.langfuse.com" # for US data region

# your openai key
os.environ["OPENAI_API_KEY"] = "***"
```

### 用 LangGraph 构建简单聊天应用 {#simple-chat-app-with-langgraph}

**本节将完成以下工作：**

* 用 LangGraph 构建可回答常见问题的客服机器人。
* 用 Langfuse 追踪聊天机器人的输入和输出。

先创建一个简单的聊天机器人，下一节再构建更复杂的多智能体系统，并在此过程中介绍 LangGraph 的关键概念。

#### 创建智能体 {#create-agent}

先创建一个 `StateGraph`。`StateGraph` 对象用状态机来描述聊天机器人的结构。节点表示大语言模型和机器人可以调用的函数，边定义机器人如何在这些函数之间切换。


```python
from typing import Annotated

from langchain_openai import ChatOpenAI
from langchain.messages import HumanMessage
from typing_extensions import TypedDict

from langgraph.graph import StateGraph
from langgraph.graph.message import add_messages

class State(TypedDict):
    # Messages have the type "list". The `add_messages` function in the annotation defines how this state key should be updated
    # (in this case, it appends messages to the list, rather than overwriting them)
    messages: Annotated[list, add_messages]

graph_builder = StateGraph(State)

llm = ChatOpenAI(model = "gpt-6.1-sol", temperature = 0.2)

# The chatbot node function takes the current State as input and returns an updated messages list. This is the basic pattern for all LangGraph node functions.
def chatbot(state: State):
    return {"messages": [llm.invoke(state["messages"])]}

# Add a "chatbot" node. Nodes represent units of work. They are typically regular python functions.
graph_builder.add_node("chatbot", chatbot)

# Add an entry point. This tells our graph where to start its work each time we run it.
graph_builder.set_entry_point("chatbot")

# Set a finish point. This instructs the graph "any time this node is run, you can exit."
graph_builder.set_finish_point("chatbot")

# To be able to run our graph, call "compile()" on the graph builder. This creates a "CompiledGraph" we can use invoke on our state.
graph = graph_builder.compile()
```

#### 调用时添加 Langfuse 回调 {#add-langfuse-as-callback-to-the-invocation}

现在添加 [LangChain 的 Langfuse 回调处理器](https://langfuse.com/docs/integrations/langchain/tracing)，追踪应用的各个步骤：`config={"callbacks": [langfuse_handler]}`。


```python
from langfuse.langchain import CallbackHandler

# Initialize Langfuse CallbackHandler for LangChain (tracing)
langfuse_handler = CallbackHandler()

stream = graph.stream_events(
    {"messages": [HumanMessage(content="What is Langfuse?")]},
    config={"callbacks": [langfuse_handler]},
    version="v3",
)
for snapshot in stream.values:
    print(snapshot)
```

```
{'chatbot': {'messages': [AIMessage(content='Langfuse is a tool designed to help developers monitor and observe the performance of their Large Language Model (LLM) applications. It provides detailed insights into how these applications are functioning, allowing for better debugging, optimization, and overall management. Langfuse offers features such as tracking key metrics, visualizing data, and identifying potential issues in real-time, making it easier for developers to maintain and improve their LLM-based solutions.', response_metadata={'token_usage': {'completion_tokens': 86, 'prompt_tokens': 13, 'total_tokens': 99}, 'model_name': 'gpt-4o-2024-05-13', 'system_fingerprint': 'fp_400f27fa1f', 'finish_reason': 'stop', 'logprobs': None}, id='run-9a0c97cb-ccfe-463e-902c-5a5900b796b4-0', usage_metadata={'input_tokens': 13, 'output_tokens': 86, 'total_tokens': 99})]}}
```


#### 在 Langfuse 中查看追踪记录 {#view-traces-in-langfuse}

[在 Langfuse 中查看示例追踪记录](https://cloud.langfuse.com/project/cloramnkj0002jz088vzn1ja4/traces/d109e148-d188-4d6e-823f-aac0864afbab)。

![Langfuse 中的聊天应用追踪视图](https://langfuse.com/images/cookbook/integration-langgraph/integration_langgraph_chatapp_trace.png)

- 查看[完整笔记本](https://langfuse.com/docs/integrations/langchain/example-python-langgraph)获取更多示例。
- 若要了解如何评估 LangGraph 应用的表现，请参阅 [LangGraph 评估指南](https://langfuse.com/docs/integrations/langchain/example-langgraph-agents)。
