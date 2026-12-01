---
title: "Split markdown - text splitter integration"
titleZh: "按标题拆分 Markdown"
source: "https://docs.langchain.com/oss/python/integrations/splitters/markdown_header_metadata_splitter"
status: "translated"
descriptionZh: "使用 LangChain Python 中的文本拆分器拆分 Markdown。"
integration:
  name: Split markdown - text splitter
---

# 按标题拆分 Markdown

许多聊天或问答应用都会在生成嵌入向量并将其写入向量存储之前，先拆分输入文档。

Pinecone 的[这些笔记](https://www.pinecone.io/learn/chunking-strategies/)提供了一些实用建议：

> 在嵌入整段文字或整篇文档时，嵌入过程既会考虑整体上下文，也会考虑文中句子和短语之间的关系。这样得到的向量表示更全面，能够捕捉文本更广泛的含义和主题。

如前所述，拆分时通常希望将共享上下文的文本放在一起。因此，可以考虑保留文档原有结构。例如，Markdown 文件按标题组织，在每个标题对应的范围内划分文本是一种直观做法。可以使用 [MarkdownHeaderTextSplitter](https://reference.langchain.com/python/langchain-text-splitters/markdown/MarkdownHeaderTextSplitter) 按指定的一组标题级别拆分 Markdown 文件。

例如，假设要拆分下面这段 Markdown：
```markdown
md = '# Foo\n\n ## Bar\n\nHi this is Jim  \nHi this is Joe\n\n ## Baz\n\n Hi this is Molly'
```

可以指定用作分隔符的标题级别：
```python
[("#", "Header 1"),("##", "Header 2")]
```

系统会按共同标题对内容进行分组和拆分：
```
{'content': 'Hi this is Jim  \nHi this is Joe', 'metadata': {'Header 1': 'Foo', 'Header 2': 'Bar'}}
{'content': 'Hi this is Molly', 'metadata': {'Header 1': 'Foo', 'Header 2': 'Baz'}}
```

下面看几个示例。

### 基本用法 {#basic-usage}


```python
pip install -qU langchain-text-splitters
```

```python
from langchain_text_splitters import MarkdownHeaderTextSplitter
```

```python
markdown_document = "# Foo\n\n    ## Bar\n\nHi this is Jim\n\nHi this is Joe\n\n ### Boo \n\n Hi this is Lance \n\n ## Baz\n\n Hi this is Molly"

headers_to_split_on = [
    ("#", "Header 1"),
    ("##", "Header 2"),
    ("###", "Header 3"),
]

markdown_splitter = MarkdownHeaderTextSplitter(headers_to_split_on)
md_header_splits = markdown_splitter.split_text(markdown_document)
md_header_splits
```

```text
[Document(metadata={'Header 1': 'Foo', 'Header 2': 'Bar'}, page_content='Hi this is Jim  \nHi this is Joe'),
 Document(metadata={'Header 1': 'Foo', 'Header 2': 'Bar', 'Header 3': 'Boo'}, page_content='Hi this is Lance'),
 Document(metadata={'Header 1': 'Foo', 'Header 2': 'Baz'}, page_content='Hi this is Molly')]
```

```python
type(md_header_splits[0])
```

```text
langchain_core.documents.base.Document
```

默认情况下，`MarkdownHeaderTextSplitter` 会从输出块正文中移除用来拆分的标题。将 `strip_headers = False` 可关闭此行为。

```python
markdown_splitter = MarkdownHeaderTextSplitter(headers_to_split_on, strip_headers=False)
md_header_splits = markdown_splitter.split_text(markdown_document)
md_header_splits
```

```text
[Document(metadata={'Header 1': 'Foo', 'Header 2': 'Bar'}, page_content='# Foo  \n## Bar  \nHi this is Jim  \nHi this is Joe'),
 Document(metadata={'Header 1': 'Foo', 'Header 2': 'Bar', 'Header 3': 'Boo'}, page_content='### Boo  \nHi this is Lance'),
 Document(metadata={'Header 1': 'Foo', 'Header 2': 'Baz'}, page_content='## Baz  \nHi this is Molly')]
```

> [!NOTE]
>
> **默认的 `MarkdownHeaderTextSplitter` 会移除空白和换行。如需保留 Markdown 文档的原始格式，请参阅 [`ExperimentalMarkdownSyntaxTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/markdown/ExperimentalMarkdownSyntaxTextSplitter)。**


### 将 Markdown 的每一行作为单独文档返回 {#how-to-return-markdown-lines-as-separate-documents}

默认情况下，`MarkdownHeaderTextSplitter` 会根据 `headers_to_split_on` 中指定的标题归并各行。通过指定 `return_each_line` 可关闭归并：

```python
markdown_splitter = MarkdownHeaderTextSplitter(
    headers_to_split_on,
    return_each_line=True,
)
md_header_splits = markdown_splitter.split_text(markdown_document)
md_header_splits
```

```text
[Document(metadata={'Header 1': 'Foo', 'Header 2': 'Bar'}, page_content='Hi this is Jim'),
 Document(metadata={'Header 1': 'Foo', 'Header 2': 'Bar'}, page_content='Hi this is Joe'),
 Document(metadata={'Header 1': 'Foo', 'Header 2': 'Bar', 'Header 3': 'Boo'}, page_content='Hi this is Lance'),
 Document(metadata={'Header 1': 'Foo', 'Header 2': 'Baz'}, page_content='Hi this is Molly')]
```

注意，此处的标题信息会保留在各文档的 `metadata` 中。

### 限制文本块大小 {#how-to-constrain-chunk-size}

随后，可以在每个 Markdown 分组内应用所需的文本拆分器。例如，使用 `RecursiveCharacterTextSplitter` 可进一步控制文本块大小。

```python
markdown_document = "# Intro \n\n    ## History \n\n Markdown[9] is a lightweight markup language for creating formatted text using a plain-text editor. John Gruber created Markdown in 2004 as a markup language that is appealing to human readers in its source code form.[9] \n\n Markdown is widely used in blogging, instant messaging, online forums, collaborative software, documentation pages, and readme files. \n\n ## Rise and divergence \n\n As Markdown popularity grew rapidly, many Markdown implementations appeared, driven mostly by the need for \n\n additional features such as tables, footnotes, definition lists,[note 1] and Markdown inside HTML blocks. \n\n #### Standardization \n\n From 2012, a group of people, including Jeff Atwood and John MacFarlane, launched what Atwood characterised as a standardisation effort. \n\n ## Implementations \n\n Implementations of Markdown are available for over a dozen programming languages."

headers_to_split_on = [
    ("#", "Header 1"),
    ("##", "Header 2"),
]

# MD splits
markdown_splitter = MarkdownHeaderTextSplitter(
    headers_to_split_on=headers_to_split_on, strip_headers=False
)
md_header_splits = markdown_splitter.split_text(markdown_document)

# Char-level splits
from langchain_text_splitters import RecursiveCharacterTextSplitter

chunk_size = 250
chunk_overlap = 30
text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=chunk_size, chunk_overlap=chunk_overlap
)

# Split
splits = text_splitter.split_documents(md_header_splits)
splits
```

```text
[Document(metadata={'Header 1': 'Intro', 'Header 2': 'History'}, page_content='# Intro  \n## History  \nMarkdown[9] is a lightweight markup language for creating formatted text using a plain-text editor. John Gruber created Markdown in 2004 as a markup language that is appealing to human readers in its source code form.[9]'),
 Document(metadata={'Header 1': 'Intro', 'Header 2': 'History'}, page_content='Markdown is widely used in blogging, instant messaging, online forums, collaborative software, documentation pages, and readme files.'),
 Document(metadata={'Header 1': 'Intro', 'Header 2': 'Rise and divergence'}, page_content='## Rise and divergence  \nAs Markdown popularity grew rapidly, many Markdown implementations appeared, driven mostly by the need for  \nadditional features such as tables, footnotes, definition lists,[note 1] and Markdown inside HTML blocks.'),
 Document(metadata={'Header 1': 'Intro', 'Header 2': 'Rise and divergence'}, page_content='#### Standardization  \nFrom 2012, a group of people, including Jeff Atwood and John MacFarlane, launched what Atwood characterised as a standardisation effort.'),
 Document(metadata={'Header 1': 'Intro', 'Header 2': 'Implementations'}, page_content='## Implementations  \nImplementations of Markdown are available for over a dozen programming languages.')]
```

## 排查问题：`chunk_overlap` 似乎没有生效 {#troubleshooting-chunk_overlap-doesnt-seem-to-apply}

- 按标题拆分后（例如用 `MarkdownHeaderTextSplitter`），请使用 **`split_documents(docs)`**（而非 `split_text`）。这样只会在**各节内部**产生重叠，也会为相应文本块保留该节的元数据（标题）。
- 仅当**单个章节**超过 `chunk_size` 并被拆成多个块时，才会产生重叠。
- 重叠**不会跨越**章节或文档边界（例如 `# H1` → `## H2`）。
- 如果标题形成了很短的首块，可以将 `strip_headers` 设为 `True`，避免标题行单独成块。
- 如果文本没有换行或空格，请在 `separators` 中保留 `""` 作为后备分隔符，让拆分器仍可进行拆分并应用重叠设置。
