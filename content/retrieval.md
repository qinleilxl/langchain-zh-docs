---
title: Retrieval
titleZh: 检索
descriptionZh: 构建可检索的知识库，并选择两步式、智能体式或混合 RAG 架构。
status: translated
source: https://docs.langchain.com/oss/python/langchain/retrieval
---

# 检索

大语言模型（LLM）能力很强，但有两个主要限制：

* **上下文有限**：无法一次读入整个语料库。
* **知识不会随时更新**：训练数据只覆盖到某个时间点。

检索在查询时获取相关的外部知识，弥补了这两个限制。这是**检索增强生成（RAG）**的基础：用当前问题所需的信息增强 LLM 的回答。

## 构建知识库 {#building-a-knowledge-base}

**知识库**是检索时使用的文档或结构化数据仓库。

如果需要自建知识库，可以用 LangChain 的文档加载器和向量存储处理自己的数据。

> [!NOTE]
>
> 如果已有知识库，例如 SQL 数据库、文档数据库、CRM 或内部文档系统，**无需重建**。可以采用以下两种方式：
>
> * 把知识库接入为智能体可以调用的**工具**，用于智能体式 RAG。
> * 先查询知识库，再把检索内容作为上下文交给 LLM，即[两步式 RAG](#2-step-rag)。

以下教程演示如何构建可搜索的知识库和最小 RAG 工作流：

> [教程：语义搜索](https://docs.langchain.com/oss/python/langchain/knowledge-base.md)
>
> 了解如何用 LangChain 的文档加载器、嵌入和向量存储，从自己的数据构建可搜索的知识库。
> 在这个教程中，你会为一份 PDF 构建搜索引擎，以便检索与查询相关的段落；然后在其上实现最小 RAG 工作流，了解怎样把外部知识引入 LLM 的推理。

### 从检索到 RAG {#from-retrieval-to-rag}

检索让 LLM 可以在运行时访问相关上下文。多数实际应用还会更进一步，**将检索与生成结合**，让答案有据可查，符合当前上下文。

这就是**检索增强生成（RAG）**的核心思想。检索流程是结合搜索和生成的更大系统的基础。

### 检索流程 {#retrieval-pipeline}

典型的检索工作流程如下：

![检索流程：载入和切分来源文档，存入向量库；查询经嵌入和检索后供模型生成答案](/assets/diagrams/retrieval-pipeline.zh.svg)

<details>
<summary>查看 Mermaid 源码</summary>

```mermaid
%%{init: {'flowchart': {'nodeSpacing': 12, 'rankSpacing': 18, 'padding': 4}, 'themeVariables': {'fontSize': '12px'}}}%%
flowchart TB
  subgraph ingest[" "]
    direction LR
    S(["Sources<br>(Google Drive, Slack, Notion, etc.)"]) --> L[Document Loaders]
    L --> A([Documents])
  end
  A --> B[Split into chunks]
  B --> C[Turn into embeddings]
  C --> D[(Vector Store)]
  Q([User Query]) --> E[Query embedding]
  E --> D
  D --> F[Retriever]
  F --> G[LLM uses retrieved info]
  G --> H([Answer])

  classDef trigger fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
  classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
  classDef output fill:#EBD0F0,stroke:#885270,stroke-width:2px,color:#441E33
  classDef neutral fill:#F2FAFF,stroke:#40668D,stroke-width:2px,color:#2F4B68

  class S,Q trigger
  class L,B,C,E,F,G process
  class D output
  class A,H neutral
```

</details>

各组件相互独立。可以替换加载器、分割器、嵌入模型或向量存储，无需改写应用逻辑。

### 基础组件 {#building-blocks}

> [文档加载器](https://docs.langchain.com/oss/python/integrations/document_loaders.md)
>
> 从 Google Drive、Slack、Notion 等外部来源载入数据，返回标准化的 [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document) 对象。

> [文本分割器](https://docs.langchain.com/oss/python/integrations/splitters.md)
>
> 将大型文档分成可单独检索的小段，使每段都能放入模型的上下文窗口。

> [嵌入模型](https://docs.langchain.com/oss/python/integrations/embeddings.md)
>
> 嵌入模型把文本转换为数字向量，让含义相近的文本在向量空间中的位置也更接近。

> [向量存储](https://docs.langchain.com/oss/python/integrations/vectorstores.md)
>
> 专门用于存储和搜索嵌入向量的数据库。

> [检索器](https://docs.langchain.com/oss/python/integrations/retrievers.md)
>
> 检索器是一种接口，接收非结构化查询并返回文档。

## RAG 架构 {#rag-architectures}

RAG 有多种实现方式，可以根据系统需求选择。下面分别介绍各类架构。

| 架构 | 说明 | 可控性 | 灵活性 | 延迟 | 适用场景 |
| - | - | - | - | - | - |
| **两步式 RAG** | 固定先检索、后生成，简单且可预测 | ✅ 高 | ❌ 低 | ⚡ 快 | 常见问题、文档问答机器人 |
| **智能体式 RAG** | 由 LLM 驱动的智能体在推理时决定何时以及如何检索 | ❌ 低 | ✅ 高 | ⏳ 可变 | 可访问多种工具的研究助手 |
| **混合 RAG** | 结合前两种方式的特点，并增加验证步骤 | ⚖️ 中等 | ⚖️ 中等 | ⏳ 可变 | 需要质量验证的领域问答 |

> [!NOTE]
>
> **延迟**：两步式 RAG 的 LLM 调用次数上限固定，所以在 LLM 推理时间占主导时，延迟通常更可预测。实际延迟还取决于检索本身的性能，例如 API 响应时间、网络延迟和数据库查询用时；这些会随工具及基础设施而变。

### 两步式 RAG {#2-step-rag}

在**两步式 RAG** 中，检索始终先于生成。架构简单可预测，适合必须先检索相关文档才能生成答案的应用。

![两步式 RAG：先检索相关文档，然后生成答案](/assets/diagrams/rag-two-step.zh.svg)

<details>
<summary>查看 Mermaid 源码</summary>

```mermaid
%%{init: {'flowchart': {'nodeSpacing': 12, 'rankSpacing': 18, 'padding': 4}, 'themeVariables': {'fontSize': '12px'}}}%%
graph TB
    A[User Question] --> B["Retrieve Relevant Documents"]
    B --> C["Generate Answer"]
    C --> D[Return Answer to User]

    %% Styling
    classDef startend fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:1.5px,color:#030710

    class A,D startend
    class B,C process
```

</details>

> [教程：语义搜索](https://docs.langchain.com/oss/python/langchain/knowledge-base.md)
>
> 使用文档加载器、嵌入和向量存储构建可搜索的知识库，再在其上运行最小的“先检索、后生成”RAG 工作流。

> [教程：评估 RAG 应用](https://docs.langchain.com/langsmith/evaluate-rag-tutorial.md)
>
> 构建一个简单的“先检索、后生成”RAG 应用，并用 LangSmith 衡量答案的正确性、相关性、对来源的忠实度及检索质量。

### 智能体式 RAG {#agentic-rag}

**智能体式检索增强生成（Agentic RAG）**兼顾检索增强生成和智能体推理的优势。它不固定在回答前检索，而是由 LLM 驱动的智能体逐步推理，在交互过程中决定**何时**及**如何**检索。

> [!TIP]
>
> 智能体只需能访问一种或多种可获取外部知识的**工具**，即可使用 RAG，例如文档加载器、网络 API 或数据库查询工具。

![智能体式 RAG：根据现有信息决定是否继续检索，信息充足后生成答案](/assets/diagrams/rag-agentic.zh.svg)

<details>
<summary>查看 Mermaid 源码</summary>

```mermaid
%%{init: {'flowchart': {'nodeSpacing': 12, 'rankSpacing': 18, 'padding': 4}, 'themeVariables': {'fontSize': '12px'}}}%%
graph TB
    A[User Input / Question] --> B["Agent (LLM)"]
    B --> C{Need external info?}
    C -- Yes --> D["Search using tool(s)"]
    D --> H{Enough to answer?}
    H -- No --> B
    H -- Yes --> I[Generate final answer]
    C -- No --> I
    I --> J[Return to user]

    %% Dark-mode friendly styling
    classDef startend fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef decision fill:#FDF3FF,stroke:#7E65AE,stroke-width:2px,color:#504B5F
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:1.5px,color:#030710

    class A,J startend
    class B,D,I process
    class C,H decision
```

</details>

```python
import requests
from langchain.tools import tool
from langchain.chat_models import init_chat_model
from langchain.agents import create_agent


@tool
def fetch_url(url: str) -> str:
    """Fetch text content from a URL"""
    response = requests.get(url, timeout=10.0)
    response.raise_for_status()
    return response.text

system_prompt = """\
Use fetch_url when you need to fetch information from a web-page; quote relevant snippets.
"""

agent = create_agent(
    model="claude-sonnet-4-6",
    tools=[fetch_url], # A tool for retrieval [!code highlight]
    system_prompt=system_prompt,
)
```

**完整示例：基于 LangGraph 的 llms.txt 实现智能体式 RAG**

这个示例实现了一个**智能体式 RAG 系统**，帮助用户查询 LangGraph 文档。智能体先加载列出可用文档 URL 的 [llms.txt](https://llmstxt.org/)，然后根据用户问题，按需调用 `fetch_documentation` 工具检索和处理相关内容。

```python
import requests
from langchain.agents import create_agent
from langchain.messages import HumanMessage
from langchain.tools import tool
from markdownify import markdownify


ALLOWED_DOMAINS = ["https://docs.langchain.com/"]
LLMS_TXT = 'https://docs.langchain.com/llms.txt'


@tool
def fetch_documentation(url: str) -> str:  # [!code highlight]
    """Fetch and convert documentation from a URL"""
    if not any(url.startswith(domain) for domain in ALLOWED_DOMAINS):
        return (
            "Error: URL not allowed. "
            f"Must start with one of: {', '.join(ALLOWED_DOMAINS)}"
        )
    response = requests.get(url, timeout=10.0)
    response.raise_for_status()
    return markdownify(response.text)


# We will fetch the content of llms.txt, so this can
# be done ahead of time without requiring an LLM request.
llms_txt_content = requests.get(LLMS_TXT).text

# System prompt for the agent
system_prompt = f"""
You are an expert Python developer and technical assistant.
Your primary role is to help users with questions about LangGraph and related tools.

Instructions:

1. If a user asks a question you're unsure about—or one that likely involves API usage,
   behavior, or configuration—you MUST use the `fetch_documentation` tool to consult the relevant docs.
2. When citing documentation, summarize clearly and include relevant context from the content.
3. Do not use any URLs outside of the allowed domain.
4. If a documentation fetch fails, tell the user and proceed with your best expert understanding.

You can access official documentation from the following approved sources:

{llms_txt_content}

You MUST consult the documentation to get up to date documentation
before answering a user's question about LangGraph.

Your answers should be clear, concise, and technically accurate.
"""

tools = [fetch_documentation]

model = init_chat_model("claude-sonnet-4-6", max_tokens=32_000)

agent = create_agent(
    model=model,
    tools=tools,  # [!code highlight]
    system_prompt=system_prompt,  # [!code highlight]
    name="Agentic RAG",
)

response = agent.invoke({
    'messages': [
        HumanMessage(content=(
            "Write a short example of a langgraph agent using the "
            "prebuilt create react agent. the agent should be able "
            "to look up stock pricing information."
        ))
    ]
})

print(response['messages'][-1].content)
```

> [教程：使用 Deep Agents 实现 RAG](https://docs.langchain.com/oss/python/deepagents/rag.md)
>
> 构建文档问答智能体，在查询时检索相关文本片段，将片段写入文件系统，并委派给子智能体分析。

### 混合 RAG {#hybrid-rag}

混合 RAG 结合两步式 RAG 和智能体式 RAG 的特点，引入查询预处理、检索验证和生成后检查等中间环节。系统比固定流程更灵活，又能对执行过程保留一定控制。

常见组成包括：

* **查询增强**：修改输入问题，提高检索质量，例如重写含糊查询、生成多种变体，或为查询补充上下文。
* **检索验证**：判断检索到的文档是否相关、充分。若不满足条件，可调整查询并再次检索。
* **答案验证**：检查生成答案是否准确、完整，以及与来源是否一致。必要时可重新生成或修订。

这种架构通常支持在各环节之间多次迭代：

![混合 RAG：验证检索内容和生成结果，必要时改写查询或换一种方法](/assets/diagrams/rag-hybrid.zh.svg)

<details>
<summary>查看 Mermaid 源码</summary>

```mermaid
%%{init: {'flowchart': {'nodeSpacing': 12, 'rankSpacing': 18, 'padding': 4}, 'themeVariables': {'fontSize': '12px'}}}%%
graph TB
    A[User Question] --> B[Query Enhancement]
    B --> C[Retrieve Documents]
    C --> D{Sufficient Info?}
    D -- No --> E[Refine Query]
    E --> C
    D -- Yes --> F[Generate Answer]
    F --> G{Answer Quality OK?}
    G -- No --> H{Try Different Approach?}
    H -- Yes --> E
    H -- No --> I[Return Best Answer]
    G -- Yes --> I
    I --> J[Return to User]

    classDef startend fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef decision fill:#FDF3FF,stroke:#7E65AE,stroke-width:2px,color:#504B5F
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:1.5px,color:#030710

    class A,J startend
    class B,C,E,F,I process
    class D,G,H decision
```

</details>

这种架构适用于：

* 查询含糊或信息不足的应用。
* 需要验证或质量控制环节的系统。
* 涉及多个信息来源或需要反复改进的工作流。

> [教程：具备自我纠正能力的智能体式 RAG](https://docs.langchain.com/oss/python/langgraph/agentic-rag.md)
>
> 这个**混合 RAG**示例结合了智能体推理、检索和自我纠正。

***

通过 MCP [将本文档连接到所用的智能体](https://docs.langchain.com/use-these-docs.md)，获取即时解答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/retrieval.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
