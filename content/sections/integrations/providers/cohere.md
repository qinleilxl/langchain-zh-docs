---
title: "Cohere integrations"
titleZh: "Cohere 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/cohere"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Cohere。"
---

# Cohere 集成

> [Cohere](https://cohere.ai/about) 是一家加拿大初创公司，提供自然语言处理模型，
> 帮助企业改善人机交互。

## 安装与配置 {#installation-and-setup}
- 安装 Python SDK：
```bash pip
pip install langchain-cohere
```

```bash uv
uv add langchain-cohere
```

获取 [Cohere API 密钥](https://dashboard.cohere.ai/)，并将其设置为环境变量 `COHERE_API_KEY`。

## Cohere 的 LangChain 集成 {#cohere-langchain-integrations}

| API | 说明 | 端点文档 | 导入 | 使用示例 |
|---|---|---|---|---|
| 对话 | 构建对话机器人 | [对话](https://docs.cohere.com/reference/chat) | `from langchain_cohere import ChatCohere` | [cohere.ipynb](/oss/integrations/chat/cohere) |
| 大语言模型 | 生成文本 | [生成](https://docs.cohere.com/reference/generate) | `from langchain_cohere.llms import Cohere` | [cohere.ipynb](/oss/integrations/llms/cohere) |
| RAG 检索器 | 连接外部数据源 | [对话与 RAG](https://docs.cohere.com/reference/chat) | `from langchain_classic.retrievers import CohereRagRetriever` | [cohere.ipynb](/oss/integrations/retrievers/cohere) |
| 文本嵌入 | 将字符串嵌入为向量 | [嵌入](https://docs.cohere.com/reference/embed) | `from langchain_cohere import CohereEmbeddings` | [cohere.ipynb](/oss/integrations/embeddings/cohere) |
| 重排检索器 | 按相关性对字符串排序 | [重排](https://docs.cohere.com/reference/rerank) | `from langchain_classic.retrievers.document_compressors import CohereRerank` | [cohere.ipynb](/oss/integrations/retrievers/cohere-reranker) |

## 可直接复制的示例 {#quick-copy-examples}

### 对话 {#chat}

```python
from langchain_cohere import ChatCohere
from langchain.messages import HumanMessage
chat = ChatCohere()
messages = [HumanMessage(content="knock knock")]
print(chat.invoke(messages))
```

查看 Cohere [对话模型](/oss/integrations/chat/cohere)的用法。

### 大语言模型 {#llm}


```python
from langchain_cohere.llms import Cohere

llm = Cohere()
print(llm.invoke("Come up with a pet name"))
```

查看 Cohere 旧版[大语言模型](/oss/integrations/llms/cohere)的用法。

### 工具调用 {#tool-calling}
```python
from langchain_cohere import ChatCohere
from langchain.messages import (
    HumanMessage,
    ToolMessage,
)
from langchain.tools import tool

@tool
def magic_function(number: int) -> int:
    """Applies a magic operation to an integer

    Args:
        number: Number to have magic operation performed on
    """
    return number + 10

def invoke_tools(tool_calls, messages):
    for tool_call in tool_calls:
        selected_tool = {"magic_function":magic_function}[
            tool_call["name"].lower()
        ]
        tool_output = selected_tool.invoke(tool_call["args"])
        messages.append(ToolMessage(tool_output, tool_call_id=tool_call["id"]))
    return messages

tools = [magic_function]

llm = ChatCohere()
llm_with_tools = llm.bind_tools(tools=tools)
messages = [
    HumanMessage(
        content="What is the value of magic_function(2)?"
    )
]

res = llm_with_tools.invoke(messages)
while res.tool_calls:
    messages.append(res)
    messages = invoke_tools(res.tool_calls, messages)
    res = llm_with_tools.invoke(messages)

print(res.content)
```
如上所示，向 Cohere 大语言模型绑定所需的工具，即可调用工具。
也可以用下文的 ReAct 智能体实现多步工具调用。

### ReAct 智能体 {#react-agent}

此智能体基于论文
[《ReAct：在语言模型中结合推理与行动》](https://arxiv.org/abs/2210.03629)。

> [!WARNING]
>
> `langchain-community` 软件包已停止维护。从 `langchain_community` 导入的示例可能已经过时或无法运行，请谨慎使用。

```python
from langchain_community.tools.tavily_search import TavilySearchResults
from langchain_cohere import ChatCohere, create_cohere_react_agent
from langchain_core.prompts import ChatPromptTemplate
from langchain_classic.agents import AgentExecutor

llm = ChatCohere()

internet_search = TavilySearchResults(max_results=4)
internet_search.name = "internet_search"
internet_search.description = "Route a user query to the internet"

prompt = ChatPromptTemplate.from_template("{input}")

agent = create_cohere_react_agent(
    llm,
    [internet_search],
    prompt
)

agent_executor = AgentExecutor(agent=agent, tools=[internet_search], verbose=True)

agent_executor.invoke({
    "input": "In what year was the company that was founded as Sound of Music added to the S&P 500?",
})
```
ReAct 智能体可以按顺序调用多个工具。

### RAG 检索器 {#rag-retriever}

```python
from langchain_cohere import ChatCohere
from langchain_classic.retrievers import CohereRagRetriever
from langchain_core.documents import Document

rag = CohereRagRetriever(llm=ChatCohere())
print(rag.invoke("What is cohere ai?"))
```

查看 Cohere [RAG 检索器](/oss/integrations/retrievers/cohere)的用法。

### 文本嵌入 {#text-embedding}

```python
from langchain_cohere import CohereEmbeddings

embeddings = CohereEmbeddings(model="embed-english-light-v3.0")
print(embeddings.embed_documents(["This is a test document."]))
```

查看 Cohere [文本嵌入模型](/oss/integrations/embeddings/cohere)的用法。

### 重排器 {#reranker}

查看 Cohere [重排器](/oss/integrations/retrievers/cohere-reranker)的用法。
