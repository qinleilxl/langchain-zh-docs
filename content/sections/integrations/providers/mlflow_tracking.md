---
title: "MLflow integrations"
titleZh: "MLflow 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/mlflow_tracking"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 MLflow。"
---

# MLflow 集成

> [MLflow](https://mlflow.org/) 是一个功能广泛的开源平台，用于在机器学习及生成式 AI 的整个生命周期中管理工作流和产物。它内置许多常用 AI 和机器学习库的集成，也可以配合任意库、算法或部署工具使用。

MLflow 的 [LangChain 集成](https://mlflow.org/docs/latest/llms/langchain/autologging.html)提供以下功能：

- **[追踪](https://mlflow.org/docs/latest/llms/langchain/autologging.html)：** 用一行代码（`mlflow.langchain.autolog()`）可视化 LangChain 各组件之间的数据流。
- **[实验追踪](https://mlflow.org/docs/latest/llms/langchain/index.html#experiment-tracking)：** 保存 LangChain 运行的产物、代码和指标。
- **[模型管理](https://mlflow.org/docs/latest/model-registry.html)：** 在追踪依赖的同时，对 LangChain 应用实施版本管理和部署。
- **[评估](https://mlflow.org/docs/latest/llms/langchain/index.html#mlflow-evaluate)：** 衡量 LangChain 应用表现。

**注意：** MLflow 从 2.14.0 版起支持追踪功能。

本指南介绍 MLflow 对 LangChain 和 LangGraph 应用的追踪功能。你会了解如何用一行代码启用追踪，并查看应用的执行流程。关于 MLflow 的其他功能与教程，请参阅 [MLflow 的 LangChain 文档](https://mlflow.org/docs/latest/llms/langchain/index.html)。首次使用 MLflow 的读者可先阅读 [MLflow 入门指南](https://mlflow.org/docs/latest/getting-started/index.html)。

## 配置 {#setup}

要用 MLflow 追踪 LangChain，请安装 MLflow 的 Python 软件包。本指南也会使用 `langchain-openai` 软件包。

```python
pip install mlflow langchain-openai langgraph -qU
```

接着设置 MLflow 追踪 URI 和 OpenAI API 密钥。

```python
import os

# Set MLflow tracking URI if you have MLflow Tracking Server running
os.environ["MLFLOW_TRACKING_URI"] = ""
os.environ["OPENAI_API_KEY"] = ""
```

## MLflow 追踪 {#mlflow-tracing}

MLflow 的追踪功能可以将 LangChain 应用的执行流程可视化。按下面的方式启用：

```python
import mlflow

# Optional: Set an experiment to organize your traces
mlflow.set_experiment("LangChain MLflow Integration")

# Enable tracing
mlflow.langchain.autolog()
```

## 示例：追踪 LangChain 应用 {#example-tracing-a-langchain-application}

下面是用 MLflow 追踪 LangChain 的完整示例：

```python
import mlflow
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI

# Enable MLflow tracing
mlflow.langchain.autolog()

# Create a simple chain
llm = ChatOpenAI(model_name="gpt-6.1-sol")

prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            "You are a helpful assistant that translates {input_language} to {output_language}.",
        ),
        ("human", "{input}"),
    ]
)

chain = prompt | llm | StrOutputParser()

# Run the chain
result = chain.invoke(
    {
        "input_language": "English",
        "output_language": "German",
        "input": "I love programming.",
    }
)
```

要查看追踪记录，请在终端运行 `mlflow ui`，然后在 MLflow 界面中打开 “Traces”（追踪）选项卡。

## 示例：追踪 LangGraph 应用 {#example-tracing-a-langgraph-application}

MLflow 也支持追踪 LangGraph 应用：

```python
import mlflow
from langchain.tools import tool
from langchain.agents import create_agent


# Enable MLflow tracing
mlflow.langchain.autolog()


# Define a tool
@tool
def count_words(text: str) -> str:
    """Counts the number of words in a text."""
    word_count = len(text.split())
    return f"This text contains {word_count} words."


# Create a LangGraph agent
llm = ChatOpenAI(model="gpt-6.1-sol")
tools = [count_words]
graph = create_agent(llm, tools)

# Run the agent
result = graph.invoke(
    {"messages": [{"role": "user", "content": "Write me a 71-word story about a cat."}]}
)
```

要查看追踪记录，请在终端运行 `mlflow ui`，然后在 MLflow 界面中打开 “Traces”（追踪）选项卡。

## 资源 {#resources}

有关如何搭配使用 MLflow 与 LangChain 的更多信息，请访问：

- [MLflow 的 LangChain 集成文档](https://mlflow.org/docs/latest/llms/langchain/index.html)
- [MLflow 追踪文档](https://mlflow.org/docs/latest/llms/tracing/index.html)
- [记录 LangChain 和 LangGraph 模型](https://mlflow.org/docs/latest/llms/langchain/index.html#logging-models-from-code)
- [评估 LangChain 和 LangGraph 模型](https://mlflow.org/docs/latest/llms/langchain/index.html#how-can-i-evaluate-a-langgraph-agent)
