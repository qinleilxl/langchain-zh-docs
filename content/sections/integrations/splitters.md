---
title: "Text splitter integrations"
titleZh: "文本切分器集成"
source: "https://docs.langchain.com/oss/python/integrations/splitters/index"
status: "translated"
descriptionZh: "使用 LangChain 集成文本切分器。"
---

# 文本切分器集成

```bash pip
pip install -U langchain-text-splitters
```

```bash uv
uv add langchain-text-splitters
```



**文本切分器**把较大的文档拆成小块。每个块可以单独检索，并能放进模型的上下文窗口。

文档切分有多种策略，各有优点。


> **集成组件**
>
> 箭头表示常见的检索流程。加粗的组件是本页的主题。
>
> **典型检索流程**：[文档加载器](/oss/python/integrations/document_loaders) → **文本切分器（当前页）** → [嵌入模型](/oss/python/integrations/embeddings) → [向量存储](/oss/python/integrations/vectorstores) → [检索器](/oss/python/integrations/retrievers) → [对话模型](/oss/python/integrations/chat)
>
> **智能体能力**：[工具](/oss/python/integrations/tools) · [中间件](/oss/python/integrations/middleware)
>
> **执行与状态**：[沙箱](/oss/python/integrations/sandboxes) · [后端](/oss/python/integrations/backends) · [检查点存储器](/oss/python/integrations/checkpointers) · [长期记忆存储](/oss/python/integrations/long-term-memory)


> [!TIP]
>
> 大多数情况下，建议先用 [`RecursiveCharacterTextSplitter`](/oss/integrations/splitters/recursive_text_splitter)。它在保留上下文和控制块大小之间取得了良好平衡。默认设置即可处理大部分用例，只有需要为特定应用优化效果时才考虑调整。


## 按文本结构切分 {#text-structure-based}

文本本身具有段落、句子和词语等层级。利用这种结构制定切分策略，可以让文本衔接自然、块内语义连贯，还能适应不同的文本粒度。LangChain 的 `RecursiveCharacterTextSplitter` 就采用了这一思路：

- [`RecursiveCharacterTextSplitter`](/oss/integrations/splitters/recursive_text_splitter)尽量保持段落等较大单元完整。
- 如果一个单元超过块大小限制，就下探到句子等下一层级。
- 必要时逐层向下，直至按词切分。

使用示例：


```python
from langchain_text_splitters import RecursiveCharacterTextSplitter

text_splitter = RecursiveCharacterTextSplitter(chunk_size=100, chunk_overlap=0)
texts = text_splitter.split_text(document)
```

**可用的文本切分器**：
- [递归切分文本](/oss/integrations/splitters/recursive_text_splitter)

## 按长度切分 {#length-based}

一种直观的方法是按长度切分文档。这种简单有效的策略能确保每个块不超过指定大小。按长度切分的主要优点：

- 实现简单
- 块大小一致
- 能轻松适配不同模型的要求

按长度切分可分为两种：

- 按令牌数切分：按令牌数量拆分文本，适合处理语言模型的输入。
- 按字符数切分：按字符数量拆分文本，有助于统一不同类型文本的块大小。

使用 LangChain 的 `CharacterTextSplitter` 按令牌数切分的示例：


```python
from langchain_text_splitters import CharacterTextSplitter

text_splitter = CharacterTextSplitter.from_tiktoken_encoder(
    encoding_name="cl100k_base", chunk_size=100, chunk_overlap=0
)
texts = text_splitter.split_text(document)
```

**可用的文本切分器**：
- [按令牌数切分](/oss/integrations/splitters/split_by_token)
- [按字符数切分](/oss/integrations/splitters/character_text_splitter)

## 按文档结构切分 {#document-structure-based}

HTML、Markdown 和 JSON 文件等文档有自己的结构。这类文档通常更适合按结构切分，因为这样分出的块能自然对应文档的组织方式。主要优点：

- 保留文档的逻辑结构
- 保留块内上下文
- 可以提高检索、摘要等下游任务的效果


按结构切分的示例：

- Markdown：按标题切分，例如 `#`、`##`、`###`
- HTML：按标签切分
- JSON：按对象或数组元素切分
- 代码：按函数、类或逻辑块切分

**可用的文本切分器**：
- [切分 Markdown](/oss/integrations/splitters/markdown_header_metadata_splitter)
- [切分 JSON](/oss/integrations/splitters/recursive_json_splitter)
- [切分代码](/oss/integrations/splitters/code_splitter)
- [切分 HTML](/oss/integrations/splitters/split_html)
