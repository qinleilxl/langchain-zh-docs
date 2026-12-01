---
title: "Split HTML - text splitter integration"
titleZh: "拆分 HTML"
source: "https://docs.langchain.com/oss/python/integrations/splitters/split_html"
status: "translated"
descriptionZh: "使用 LangChain Python 中的文本拆分器拆分 HTML。"
integration:
  name: Split HTML - text splitter
---

# 拆分 HTML

对自然语言处理、搜索索引等文本处理任务来说，将 HTML 文档拆成大小合适的块非常重要。本指南介绍 LangChain 提供的三种 HTML 文本拆分器：

- [**HTMLHeaderTextSplitter**](#using-htmlheadertextsplitter)
- [**HTMLSectionSplitter**](#using-htmlsectionsplitter)
- [**HTMLSemanticPreservingSplitter**](#using-htmlsemanticpreservingsplitter)

这三种拆分器各有特点和适用场景。本指南将说明它们的区别、各自适合解决的问题，以及具体用法。

```
pip install -qU langchain-text-splitters
```

## 拆分器概览 {#overview-of-the-splitters}

### [HTMLHeaderTextSplitter](#using-htmlheadertextsplitter) {#htmlheadertextsplitter}

> [!INFO]
>
> **适合需要根据标题保留文档层级结构的场景。**


**说明**：按 HTML 标题标签（如 `<h1>`、`<h2>`、`<h3>` 等）拆分文本，为每个块添加与之相关的标题元数据。

**功能**：
- 在 HTML 元素层级拆分文本。
- 保留文档结构中包含的丰富上下文信息。
- 可逐个返回元素，也可将元数据相同的元素合并为一个块。

___


### [HTMLSectionSplitter](#using-htmlsectionsplitter) {#htmlsectionsplitter}

> [!INFO]
>
> 适合将 HTML 文档划分为较大的区段，例如 `<section>`、`<div>` 或自定义区段。


**说明**：与 HTMLHeaderTextSplitter 类似，但重点是按指定标签将 HTML 划分为区段。

**功能**：
- 用 XSLT 转换识别和划分区段。
- 在内部对较大区段使用 `RecursiveCharacterTextSplitter`。
- 结合字号判断区段边界。
___

### [HTMLSemanticPreservingSplitter](#using-htmlsemanticpreservingsplitter) {#htmlsemanticpreservingsplitter}

> [!INFO]
>
> **适合必须保证结构化元素不被拆进多个块、从而保留相关上下文的场景。**


**说明**：将 HTML 拆成适合处理的块，同时保留表格、列表等重要 HTML 元素的语义结构。

**功能**：
- 保留表格、列表以及其他指定的 HTML 元素。
- 支持为指定的 HTML 标签添加自定义处理器。
- 保留文档的语义。
- 内置文本规范化和停用词移除功能。

___

### 选择合适的拆分器 {#choosing-the-right-splitter}

- **使用 `HTMLHeaderTextSplitter` 的场景**：需要按标题层级拆分 HTML 文档，并保留标题元数据。
- **使用 `HTMLSectionSplitter` 的场景**：需要将文档划分为更大、更宽泛的区段，可依据自定义标签或字号。
- **使用 `HTMLSemanticPreservingSplitter` 的场景**：需要拆分文档并保留表格、列表等语义元素，确保这些元素不被拆散，且其上下文得到保留。

| 功能 | `HTMLHeaderTextSplitter` | `HTMLSectionSplitter` | `HTMLSemanticPreservingSplitter` |
|--------------------------------------------|------------------------|---------------------|-------------------------------|
| 按标题拆分 | 是 | 是 | 是 |
| 保留语义元素（表格、列表） | 否 | 否 | 是 |
| 添加标题元数据 | 是 | 是 | 是 |
| 支持自定义 HTML 标签处理器 | 否 | 否 | 是 |
| 保留媒体（图像、视频） | 否 | 否 | 是 |
| 根据字号识别区段 | 否 | 是 | 否 |
| 使用 XSLT 转换 | 否 | 是 | 否 |

## 示例 HTML 文档 {#example-html-document}

以下面的 HTML 文档为例：


```python
html_string = """
<!DOCTYPE html>
  <html lang='en'>
  <head>
    <meta charset='UTF-8'>
    <meta name='viewport' content='width=device-width, initial-scale=1.0'>
    <title>Fancy Example HTML Page</title>
  </head>
  <body>
    <h1>Main Title</h1>
    <p>This is an introductory paragraph with some basic content.</p>

    <h2>Section 1: Introduction</h2>
    <p>This section introduces the topic. Below is a list:</p>
    <ul>
      <li>First item</li>
      <li>Second item</li>
      <li>Third item with <strong>bold text</strong> and <a href='#'>a link</a></li>
    </ul>

    <h3>Subsection 1.1: Details</h3>
    <p>This subsection provides additional details. Here's a table:</p>
    <table border='1'>
      <thead>
        <tr>
          <th>Header 1</th>
          <th>Header 2</th>
          <th>Header 3</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Row 1, Cell 1</td>
          <td>Row 1, Cell 2</td>
          <td>Row 1, Cell 3</td>
        </tr>
        <tr>
          <td>Row 2, Cell 1</td>
          <td>Row 2, Cell 2</td>
          <td>Row 2, Cell 3</td>
        </tr>
      </tbody>
    </table>

    <h2>Section 2: Media Content</h2>
    <p>This section contains an image and a video:</p>
      <img src='example_image_link.mp4' alt='Example Image'>
      <video controls width='250' src='example_video_link.mp4' type='video/mp4'>
      Your browser does not support the video tag.
    </video>

    <h2>Section 3: Code Example</h2>
    <p>This section contains a code block:</p>
    <pre><code data-lang="html">
    &lt;div&gt;
      &lt;p&gt;This is a paragraph inside a div.&lt;/p&gt;
    &lt;/div&gt;
    </code></pre>

    <h2>Conclusion</h2>
    <p>This is the conclusion of the document.</p>
  </body>
  </html>
"""
```

## 使用 HTMLHeaderTextSplitter {#using-htmlheadertextsplitter}

[HTMLHeaderTextSplitter](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLHeaderTextSplitter) 是一种能感知文档结构的[文本拆分器](/oss/integrations/splitters)。它在 HTML 元素层级拆分文本，并为块添加相关标题的元数据。它可以逐一返回元素，也可以合并元数据相同的元素，目的是尽可能将语义上相关的文字放在一起，并保留文档结构包含的上下文信息。你还可以在拆分流水线中把它和其他拆分器组合使用。

它与用于 Markdown 文件的 [MarkdownHeaderTextSplitter](/oss/integrations/splitters/markdown_header_metadata_splitter) 类似。

若要指定按哪些标题拆分，请像下面这样在创建 `HTMLHeaderTextSplitter` 实例时设置 `headers_to_split_on`。


```python
from langchain_text_splitters import HTMLHeaderTextSplitter

headers_to_split_on = [
    ("h1", "Header 1"),
    ("h2", "Header 2"),
    ("h3", "Header 3"),
]

html_splitter = HTMLHeaderTextSplitter(headers_to_split_on)
html_header_splits = html_splitter.split_text(html_string)
html_header_splits
```


```text
[Document(metadata={'Header 1': 'Main Title'}, page_content='This is an introductory paragraph with some basic content.'),
 Document(metadata={'Header 1': 'Main Title', 'Header 2': 'Section 1: Introduction'}, page_content='This section introduces the topic. Below is a list:  \nFirst item Second item Third item with bold text and a link'),
 Document(metadata={'Header 1': 'Main Title', 'Header 2': 'Section 1: Introduction', 'Header 3': 'Subsection 1.1: Details'}, page_content="This subsection provides additional details. Here's a table:"),
 Document(metadata={'Header 1': 'Main Title', 'Header 2': 'Section 2: Media Content'}, page_content='This section contains an image and a video:'),
 Document(metadata={'Header 1': 'Main Title', 'Header 2': 'Section 3: Code Example'}, page_content='This section contains a code block:'),
 Document(metadata={'Header 1': 'Main Title', 'Header 2': 'Conclusion'}, page_content='This is the conclusion of the document.')]
```


若要逐个返回元素及其关联标题，请在创建 `HTMLHeaderTextSplitter` 实例时设置 `return_each_element=True`：


```python
html_splitter = HTMLHeaderTextSplitter(
    headers_to_split_on,
    return_each_element=True,
)
html_header_splits_elements = html_splitter.split_text(html_string)
```

对比上面按标题归并元素的输出：


```python
for element in html_header_splits[:2]:
    print(element)
```
```python
page_content='This is an introductory paragraph with some basic content.' metadata={'Header 1': 'Main Title'}
page_content='This section introduces the topic. Below is a list:
First item Second item Third item with bold text and a link' metadata={'Header 1': 'Main Title', 'Header 2': 'Section 1: Introduction'}
```
现在，每个元素都作为一个独立的 `Document` 返回：


```python
for element in html_header_splits_elements[:3]:
    print(element)
```
```python
page_content='This is an introductory paragraph with some basic content.' metadata={'Header 1': 'Main Title'}
page_content='This section introduces the topic. Below is a list:' metadata={'Header 1': 'Main Title', 'Header 2': 'Section 1: Introduction'}
page_content='First item Second item Third item with bold text and a link' metadata={'Header 1': 'Main Title', 'Header 2': 'Section 1: Introduction'}
```
### 从 URL 或 HTML 文件拆分 {#how-to-split-from-a-url-or-html-file}

要直接从 URL 读取，请将 URL 字符串传给 `split_text_from_url` 方法。

同样，可将本地 HTML 文件传给 `split_text_from_file` 方法。


```python
url = "https://plato.stanford.edu/entries/goedel/"

headers_to_split_on = [
    ("h1", "Header 1"),
    ("h2", "Header 2"),
    ("h3", "Header 3"),
    ("h4", "Header 4"),
]

html_splitter = HTMLHeaderTextSplitter(headers_to_split_on)

# for local file use html_splitter.split_text_from_file(<path_to_file>)
html_header_splits = html_splitter.split_text_from_url(url)
```

### 限制文本块大小 {#how-to-constrain-chunk-sizes}

可以把按 HTML 标题拆分的 `HTMLHeaderTextSplitter` 与按字符长度限制块大小的拆分器（如 `RecursiveCharacterTextSplitter`）组合。

调用第二个拆分器的 `.split_documents` 方法即可：


```python
from langchain_text_splitters import RecursiveCharacterTextSplitter

chunk_size = 500
chunk_overlap = 30
text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=chunk_size, chunk_overlap=chunk_overlap
)

# Split
splits = text_splitter.split_documents(html_header_splits)
splits[80:85]
```


```text
[Document(metadata={'Header 1': 'Kurt Gödel', 'Header 2': '2. Gödel’s Mathematical Work', 'Header 3': '2.2 The Incompleteness Theorems', 'Header 4': '2.2.1 The First Incompleteness Theorem'}, page_content='We see that Gödel first tried to reduce the consistency problem for analysis to that of arithmetic. This seemed to require a truth definition for arithmetic, which in turn led to paradoxes, such as the Liar paradox (“This sentence is false”) and Berry’s paradox (“The least number not defined by an expression consisting of just fourteen English words”). Gödel then noticed that such paradoxes would not necessarily arise if truth were replaced by provability. But this means that arithmetic truth'),
 Document(metadata={'Header 1': 'Kurt Gödel', 'Header 2': '2. Gödel’s Mathematical Work', 'Header 3': '2.2 The Incompleteness Theorems', 'Header 4': '2.2.1 The First Incompleteness Theorem'}, page_content='means that arithmetic truth and arithmetic provability are not co-extensive — whence the First Incompleteness Theorem.'),
 Document(metadata={'Header 1': 'Kurt Gödel', 'Header 2': '2. Gödel’s Mathematical Work', 'Header 3': '2.2 The Incompleteness Theorems', 'Header 4': '2.2.1 The First Incompleteness Theorem'}, page_content='This account of Gödel’s discovery was told to Hao Wang very much after the fact; but in Gödel’s contemporary correspondence with Bernays and Zermelo, essentially the same description of his path to the theorems is given. (See Gödel 2003a and Gödel 2003b respectively.) From those accounts we see that the undefinability of truth in arithmetic, a result credited to Tarski, was likely obtained in some form by Gödel by 1931. But he neither publicized nor published the result; the biases logicians'),
 Document(metadata={'Header 1': 'Kurt Gödel', 'Header 2': '2. Gödel’s Mathematical Work', 'Header 3': '2.2 The Incompleteness Theorems', 'Header 4': '2.2.1 The First Incompleteness Theorem'}, page_content='result; the biases logicians had expressed at the time concerning the notion of truth, biases which came vehemently to the fore when Tarski announced his results on the undefinability of truth in formal systems 1935, may have served as a deterrent to Gödel’s publication of that theorem.'),
 Document(metadata={'Header 1': 'Kurt Gödel', 'Header 2': '2. Gödel’s Mathematical Work', 'Header 3': '2.2 The Incompleteness Theorems', 'Header 4': '2.2.2 The proof of the First Incompleteness Theorem'}, page_content='We now describe the proof of the two theorems, formulating Gödel’s results in Peano arithmetic. Gödel himself used a system related to that defined in Principia Mathematica, but containing Peano arithmetic. In our presentation of the First and Second Incompleteness Theorems we refer to Peano arithmetic as P, following Gödel’s notation.')]
```


### 局限性 {#limitations}

不同 HTML 文档的结构可能差异很大。虽然 `HTMLHeaderTextSplitter` 会尝试为每个文本块附加所有相关标题，但有时也会遗漏。该算法假定标题总位于关联文本“上方”的节点，例如前面的同级节点、祖先节点或两者的组合。下例新闻页面（以撰写本文时的结构为准）把顶层标题标记为 h1，但它位于一个*独立*子树中，并不在预期的文字元素*上方*。因此，文本块元数据中没有出现 h1 元素或其关联文本；在适用的地方，仍能看到 h2 元素和其关联文本：


```python
url = "https://www.cnn.com/2023/09/25/weather/el-nino-winter-us-climate/index.html"

headers_to_split_on = [
    ("h1", "Header 1"),
    ("h2", "Header 2"),
]

html_splitter = HTMLHeaderTextSplitter(headers_to_split_on)
html_header_splits = html_splitter.split_text_from_url(url)
print(html_header_splits[1].page_content[:500])
```
```text
No two El Niño winters are the same, but many have temperature and precipitation trends in common.
Average conditions during an El Niño winter across the continental US.
One of the major reasons is the position of the jet stream, which often shifts south during an El Niño winter. This shift typically brings wetter and cooler weather to the South while the North becomes drier and warmer, according to NOAA.
Because the jet stream is essentially a river of air that storms flow through, they c
```
## 使用 HTMLSectionSplitter {#using-htmlsectionsplitter}

与 [HTMLHeaderTextSplitter](#using-htmlheadertextsplitter) 类似，`HTMLSectionSplitter` 是一种能感知结构的[文本拆分器](/oss/integrations/splitters)。它在元素层级拆分文本，为各块添加相关标题的元数据，让你按区段拆分 HTML。

它可以逐一返回元素，也可以合并元数据相同的元素，目的是尽可能将语义上相关的文字放在一起，并保留文档结构中的上下文信息。

使用 `xslt_path` 提供转换 HTML 的 XSLT 文件绝对路径，使拆分器能按指定标签检测区段。默认使用 `data_connection/document_transformers` 目录中的 `converting_to_header.xslt`。该文件把 HTML 转换成更容易识别区段的格式和布局。例如，可以按照字号把 `span` 元素转成标题标签，让它们成为可识别的区段。

### 拆分 HTML 字符串 {#how-to-split-html-strings}


```python
from langchain_text_splitters import HTMLSectionSplitter

headers_to_split_on = [
    ("h1", "Header 1"),
    ("h2", "Header 2"),
]

html_splitter = HTMLSectionSplitter(headers_to_split_on)
html_header_splits = html_splitter.split_text(html_string)
html_header_splits
```


```text
[Document(metadata={'Header 1': 'Main Title'}, page_content='Main Title \n This is an introductory paragraph with some basic content.'),
 Document(metadata={'Header 2': 'Section 1: Introduction'}, page_content="Section 1: Introduction \n This section introduces the topic. Below is a list: \n \n First item \n Second item \n Third item with  bold text  and  a link \n \n \n Subsection 1.1: Details \n This subsection provides additional details. Here's a table: \n \n \n \n Header 1 \n Header 2 \n Header 3 \n \n \n \n \n Row 1, Cell 1 \n Row 1, Cell 2 \n Row 1, Cell 3 \n \n \n Row 2, Cell 1 \n Row 2, Cell 2 \n Row 2, Cell 3"),
 Document(metadata={'Header 2': 'Section 2: Media Content'}, page_content='Section 2: Media Content \n This section contains an image and a video: \n \n \n      Your browser does not support the video tag.'),
 Document(metadata={'Header 2': 'Section 3: Code Example'}, page_content='Section 3: Code Example \n This section contains a code block: \n \n    <div>\n      <p>This is a paragraph inside a div.</p>\n    </div>'),
 Document(metadata={'Header 2': 'Conclusion'}, page_content='Conclusion \n This is the conclusion of the document.')]
```


### 限制文本块大小 {#how-to-constrain-chunk-sizes-2}

可以把 `HTMLSectionSplitter` 与其他文本拆分器组合成一条拆分流水线。当区段大于块大小时，它会在内部调用 `RecursiveCharacterTextSplitter`。它还会根据指定的字号阈值判断文本是否形成区段。


```python
from langchain_text_splitters import RecursiveCharacterTextSplitter

headers_to_split_on = [
    ("h1", "Header 1"),
    ("h2", "Header 2"),
    ("h3", "Header 3"),
]

html_splitter = HTMLSectionSplitter(headers_to_split_on)

html_header_splits = html_splitter.split_text(html_string)

chunk_size = 50
chunk_overlap = 5
text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=chunk_size, chunk_overlap=chunk_overlap
)

# Split
splits = text_splitter.split_documents(html_header_splits)
splits
```


```text
[Document(metadata={'Header 1': 'Main Title'}, page_content='Main Title'),
 Document(metadata={'Header 1': 'Main Title'}, page_content='This is an introductory paragraph with some'),
 Document(metadata={'Header 1': 'Main Title'}, page_content='some basic content.'),
 Document(metadata={'Header 2': 'Section 1: Introduction'}, page_content='Section 1: Introduction'),
 Document(metadata={'Header 2': 'Section 1: Introduction'}, page_content='This section introduces the topic. Below is a'),
 Document(metadata={'Header 2': 'Section 1: Introduction'}, page_content='is a list:'),
 Document(metadata={'Header 2': 'Section 1: Introduction'}, page_content='First item \n Second item'),
 Document(metadata={'Header 2': 'Section 1: Introduction'}, page_content='Third item with  bold text  and  a link'),
 Document(metadata={'Header 3': 'Subsection 1.1: Details'}, page_content='Subsection 1.1: Details'),
 Document(metadata={'Header 3': 'Subsection 1.1: Details'}, page_content='This subsection provides additional details.'),
 Document(metadata={'Header 3': 'Subsection 1.1: Details'}, page_content="Here's a table:"),
 Document(metadata={'Header 3': 'Subsection 1.1: Details'}, page_content='Header 1 \n Header 2 \n Header 3'),
 Document(metadata={'Header 3': 'Subsection 1.1: Details'}, page_content='Row 1, Cell 1 \n Row 1, Cell 2'),
 Document(metadata={'Header 3': 'Subsection 1.1: Details'}, page_content='Row 1, Cell 3 \n \n \n Row 2, Cell 1'),
 Document(metadata={'Header 3': 'Subsection 1.1: Details'}, page_content='Row 2, Cell 2 \n Row 2, Cell 3'),
 Document(metadata={'Header 2': 'Section 2: Media Content'}, page_content='Section 2: Media Content'),
 Document(metadata={'Header 2': 'Section 2: Media Content'}, page_content='This section contains an image and a video:'),
 Document(metadata={'Header 2': 'Section 2: Media Content'}, page_content='Your browser does not support the video'),
 Document(metadata={'Header 2': 'Section 2: Media Content'}, page_content='tag.'),
 Document(metadata={'Header 2': 'Section 3: Code Example'}, page_content='Section 3: Code Example'),
 Document(metadata={'Header 2': 'Section 3: Code Example'}, page_content='This section contains a code block: \n \n    <div>'),
 Document(metadata={'Header 2': 'Section 3: Code Example'}, page_content='<p>This is a paragraph inside a div.</p>'),
 Document(metadata={'Header 2': 'Section 3: Code Example'}, page_content='</div>'),
 Document(metadata={'Header 2': 'Conclusion'}, page_content='Conclusion'),
 Document(metadata={'Header 2': 'Conclusion'}, page_content='This is the conclusion of the document.')]
```


## 使用 HTMLSemanticPreservingSplitter {#using-htmlsemanticpreservingsplitter}

`HTMLSemanticPreservingSplitter` 用来把 HTML 内容划分为适合处理的文本块，同时保留表格、列表等重要 HTML 元素的语义结构。这样可避免这些元素被拆到不同块中，从而防止表头、列表标题等相关上下文丢失。

此拆分器的核心目标是让各块保留有用的上下文。常规的递归拆分方法（如使用 `HTMLHeaderTextSplitter`）可能在表格、列表等结构化元素中间切开，导致上下文丢失，得到不合适的文本块。

如果 HTML 内容含有表格或列表等结构化元素，需要确保这些元素保持完整，就很适合用 `HTMLSemanticPreservingSplitter`。它还可为指定的 HTML 标签定义自定义处理器，因此适合处理复杂的 HTML 文档。

**重要**：`max_chunk_size` 不是绝对上限。为保证须保留的内容不被拆开，计算大小时会先将它排除。将这些内容重新加入后，块大小仍可能超过 `max_chunk_size`。这是为了保留原文档的结构。

> [!INFO]
>
>
> 注意：
>
> 1. 我们定义了自定义处理器，以重新格式化代码块的内容。
> 2. 我们为指定的 HTML 元素设置排除列表，在预处理阶段移除这些元素及其内容。
> 3. 我们故意将块大小设得较小，以演示这些元素不会被拆分。
>



```python
# BeautifulSoup is required to use the custom handlers
from bs4 import Tag
from langchain_text_splitters import HTMLSemanticPreservingSplitter

headers_to_split_on = [
    ("h1", "Header 1"),
    ("h2", "Header 2"),
]


def code_handler(element: Tag) -> str:
    data_lang = element.get("data-lang")
    code_format = f"<code:{data_lang}>{element.get_text()}</code>"

    return code_format


splitter = HTMLSemanticPreservingSplitter(
    headers_to_split_on=headers_to_split_on,
    separators=["\n\n", "\n", ". ", "! ", "? "],
    max_chunk_size=50,
    preserve_images=True,
    preserve_videos=True,
    elements_to_preserve=["table", "ul", "ol", "code"],
    denylist_tags=["script", "style", "head"],
    custom_handlers={"code": code_handler},
)

documents = splitter.split_text(html_string)
documents
```


```text
[Document(metadata={'Header 1': 'Main Title'}, page_content='This is an introductory paragraph with some basic content.'),
 Document(metadata={'Header 2': 'Section 1: Introduction'}, page_content='This section introduces the topic'),
 Document(metadata={'Header 2': 'Section 1: Introduction'}, page_content='. Below is a list: First item Second item Third item with bold text and a link Subsection 1.1: Details This subsection provides additional details'),
 Document(metadata={'Header 2': 'Section 1: Introduction'}, page_content=". Here's a table: Header 1 Header 2 Header 3 Row 1, Cell 1 Row 1, Cell 2 Row 1, Cell 3 Row 2, Cell 1 Row 2, Cell 2 Row 2, Cell 3"),
 Document(metadata={'Header 2': 'Section 2: Media Content'}, page_content='This section contains an image and a video: ![image:example_image_link.mp4](example_image_link.mp4) ![video:example_video_link.mp4](example_video_link.mp4)'),
 Document(metadata={'Header 2': 'Section 3: Code Example'}, page_content='This section contains a code block: <code:html> <div> <p>This is a paragraph inside a div.</p> </div> </code>'),
 Document(metadata={'Header 2': 'Conclusion'}, page_content='This is the conclusion of the document.')]
```


### 保留表格和列表 {#preserving-tables-and-lists}
这个示例演示 `HTMLSemanticPreservingSplitter` 如何在 HTML 文档中保留一张表格和一份长列表。将块大小设为 50 个字符，展示即便这些元素超过指定上限，拆分器仍然会保留它们的完整结构。


```python
from langchain_text_splitters import HTMLSemanticPreservingSplitter

html_string = """
<!DOCTYPE html>
<html>
    <body>
        <div>
            <h1>Section 1</h1>
            <p>This section contains an important table and list that should not be split across chunks.</p>
            <table>
                <tr>
                    <th>Item</th>
                    <th>Quantity</th>
                    <th>Price</th>
                </tr>
                <tr>
                    <td>Apples</td>
                    <td>10</td>
                    <td>$1.00</td>
                </tr>
                <tr>
                    <td>Oranges</td>
                    <td>5</td>
                    <td>$0.50</td>
                </tr>
                <tr>
                    <td>Bananas</td>
                    <td>50</td>
                    <td>$1.50</td>
                </tr>
            </table>
            <h2>Subsection 1.1</h2>
            <p>Additional text in subsection 1.1 that is separated from the table and list.</p>
            <p>Here is a detailed list:</p>
            <ul>
                <li>Item 1: Description of item 1, which is quite detailed and important.</li>
                <li>Item 2: Description of item 2, which also contains significant information.</li>
                <li>Item 3: Description of item 3, another item that we don't want to split across chunks.</li>
            </ul>
        </div>
    </body>
</html>
"""

headers_to_split_on = [("h1", "Header 1"), ("h2", "Header 2")]

splitter = HTMLSemanticPreservingSplitter(
    headers_to_split_on=headers_to_split_on,
    max_chunk_size=50,
    elements_to_preserve=["table", "ul"],
)

documents = splitter.split_text(html_string)
print(documents)
```
```text
[Document(metadata={'Header 1': 'Section 1'}, page_content='This section contains an important table and list'), Document(metadata={'Header 1': 'Section 1'}, page_content='that should not be split across chunks.'), Document(metadata={'Header 1': 'Section 1'}, page_content='Item Quantity Price Apples 10 $1.00 Oranges 5 $0.50 Bananas 50 $1.50'), Document(metadata={'Header 2': 'Subsection 1.1'}, page_content='Additional text in subsection 1.1 that is'), Document(metadata={'Header 2': 'Subsection 1.1'}, page_content='separated from the table and list. Here is a'), Document(metadata={'Header 2': 'Subsection 1.1'}, page_content="detailed list: Item 1: Description of item 1, which is quite detailed and important. Item 2: Description of item 2, which also contains significant information. Item 3: Description of item 3, another item that we don't want to split across chunks.")]
```
#### 说明 {#explanation}
在本例中，`HTMLSemanticPreservingSplitter` 确保完整保留表格和无序列表（`<ul>`），分别置于各自的块中。即便块大小设为 50 个字符，拆分器也能识别这些不应拆分的元素，保留其完整内容。

处理数据表格或列表时，这一点尤其重要，因为拆分内容可能丢失上下文或造成歧义。生成的 [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document) 对象保留了这些元素的完整结构，从而保留信息的相关上下文。

### 使用自定义处理器 {#using-a-custom-handler}
`HTMLSemanticPreservingSplitter` 允许为指定的 HTML 元素定义自定义处理器。一些平台使用 `BeautifulSoup` 无法直接解析的自定义 HTML 标签，此时可用自定义处理器加入必要的格式化逻辑。

对于 `<iframe>` 标签或某些“data-”元素等需要特殊处理的元素，这么做尤其有用。在本例中，我们为 iframe 创建一个自定义处理器，将它转换成 Markdown 风格的链接。


```python
def custom_iframe_extractor(iframe_tag):
    iframe_src = iframe_tag.get("src", "")
    return f"[iframe:{iframe_src}]({iframe_src})"


splitter = HTMLSemanticPreservingSplitter(
    headers_to_split_on=headers_to_split_on,
    max_chunk_size=50,
    separators=["\n\n", "\n", ". "],
    elements_to_preserve=["table", "ul", "ol"],
    custom_handlers={"iframe": custom_iframe_extractor},
)

html_string = """
<!DOCTYPE html>
<html>
    <body>
        <div>
            <h1>Section with Iframe</h1>
            <iframe src="https://example.com/embed"></iframe>
            <p>Some text after the iframe.</p>
            <ul>
                <li>Item 1: Description of item 1, which is quite detailed and important.</li>
                <li>Item 2: Description of item 2, which also contains significant information.</li>
                <li>Item 3: Description of item 3, another item that we don't want to split across chunks.</li>
            </ul>
        </div>
    </body>
</html>
"""

documents = splitter.split_text(html_string)
print(documents)
```
```text
[Document(metadata={'Header 1': 'Section with Iframe'}, page_content='[iframe:https://example.com/embed](https://example.com/embed) Some text after the iframe'), Document(metadata={'Header 1': 'Section with Iframe'}, page_content=". Item 1: Description of item 1, which is quite detailed and important. Item 2: Description of item 2, which also contains significant information. Item 3: Description of item 3, another item that we don't want to split across chunks.")]
```
#### 说明 {#explanation-2}
在这个示例中，我们为 `iframe` 标签定义了自定义处理器，将其转换为 Markdown 风格的链接。拆分器处理 HTML 内容时，会调用此处理器转换 `iframe` 标签，同时保留表格、列表等其他元素。生成的 [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document) 对象展示了根据自定义逻辑处理 iframe 的结果。

**重要**：要保留链接等内容，不要将 `.` 作为分隔符，也不要留空分隔符列表。`RecursiveCharacterTextSplitter` 会按句点拆分，这可能截断链接。请改用包含 `. ` 的分隔符列表。

### 用自定义处理器和大语言模型分析图像 {#using-a-custom-handler-to-analyze-an-image-with-an-llm}

自定义处理器也可以替换任意元素的默认处理逻辑。一个很好的例子是在切分文档的过程中，直接对文档内的图像做语义分析。

拆分器发现标签时会调用我们的函数。因此，可以替换 `<img>` 标签的处理逻辑，并关闭 `preserve_images`，把希望嵌入文本块的内容插到其中。

```python
"""This example assumes you have helper methods `load_image_from_url` and an LLM agent `llm` that can process image data."""

from langchain_classic.agents import AgentExecutor

# This example needs to be replaced with your own agent
llm = AgentExecutor(...)


# This method is a placeholder for loading image data from a URL and is not implemented here
def load_image_from_url(image_url: str) -> bytes:
    # Assuming this method fetches the image data from the URL
    return b"image_data"


html_string = """
<!DOCTYPE html>
<html>
    <body>
        <div>
            <h1>Section with Image and Link</h1>
            <p>
                <img src="https://example.com/image.jpg" alt="An example image" />
                Some text after the image.
            </p>
            <ul>
                <li>Item 1: Description of item 1, which is quite detailed and important.</li>
                <li>Item 2: Description of item 2, which also contains significant information.</li>
                <li>Item 3: Description of item 3, another item that we don't want to split across chunks.</li>
            </ul>
        </div>
    </body>
</html>
"""


def custom_image_handler(img_tag) -> str:
    img_src = img_tag.get("src", "")
    img_alt = img_tag.get("alt", "No alt text provided")

    image_data = load_image_from_url(img_src)
    semantic_meaning = llm.invoke(image_data)

    markdown_text = f"[Image Alt Text: {img_alt} | Image Source: {img_src} | Image Semantic Meaning: {semantic_meaning}]"

    return markdown_text


splitter = HTMLSemanticPreservingSplitter(
    headers_to_split_on=headers_to_split_on,
    max_chunk_size=50,
    separators=["\n\n", "\n", ". "],
    elements_to_preserve=["ul"],
    preserve_images=False,
    custom_handlers={"img": custom_image_handler},
)

documents = splitter.split_text(html_string)

print(documents)
```

```
[Document(metadata={'Header 1': 'Section with Image and Link'}, page_content='[Image Alt Text: An example image | Image Source: https://example.com/image.jpg | Image Semantic Meaning: semantic-meaning] Some text after the image'),
Document(metadata={'Header 1': 'Section with Image and Link'}, page_content=". Item 1: Description of item 1, which is quite detailed and important. Item 2: Description of item 2, which also contains significant information. Item 3: Description of item 3, another item that we don't want to split across chunks.")]
```

#### 说明 {#explanation-3}

自定义处理器从 HTML 的 `<img>` 元素提取指定字段后，就可以用智能体进一步处理这些数据，并把结果直接插入文本块。必须将 `preserve_images` 设置为 `False`；否则，拆分器仍会按默认方式处理 `<img>` 字段。
