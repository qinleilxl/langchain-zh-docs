---
source: "https://reference.langchain.com/python/langchain-text-splitters/markdown/ExperimentalMarkdownSyntaxTextSplitter"
title: "ExperimentalMarkdownSyntaxTextSplitter"
kind: "class"
descriptionZh: "用于处理 Markdown 语法的实验性文本切分器。"
status: "translated"
qualifiedName: "langchain_text_splitters.markdown.ExperimentalMarkdownSyntaxTextSplitter"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L298"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

用于处理 Markdown 语法的实验性文本切分器。

该切分器在提取标题等结构化元数据的同时，尽量原样保留文本中的空白字符。与 `MarkdownHeaderTextSplitter` 相比，它采用了不同的实现，也增加了若干功能。

主要功能：

- 保留 Markdown 的原有空白和格式。
- 提取标题、代码块和水平分隔线等结构信息。
- 单独切出代码块，并在 `"Code"` 元数据键中标明语言。
- 也按水平分隔线（`---`）切分文本。
- 默认按常用规则切分；可以通过 `headers_to_split_on` 覆盖规则。

## 签名 {#signature}

~~~python
class ExperimentalMarkdownSyntaxTextSplitter: ...
~~~

**示例：**

~~~python
headers_to_split_on = [
    ("#", "Header 1"),
    ("##", "Header 2"),
]
splitter = ExperimentalMarkdownSyntaxTextSplitter(
    headers_to_split_on=headers_to_split_on
)
chunks = splitter.split(text)
for chunk in chunks:
    print(chunk)
~~~

> 原示例保留不变。运行时请先导入 `ExperimentalMarkdownSyntaxTextSplitter`、提供 `text`，并调用实际公开的 `split_text(text)` 方法。

该类仍在实验阶段，可能随反馈和后续开发而变化。

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(
    self,
    headers_to_split_on: list[tuple[str, str]] | None=None,
    return_each_line: bool=False,
    strip_headers: bool=True,
) -> None: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="headers_to_split_on"></span>`headers_to_split_on` | `list[tuple[str, str]] \| None` | 否 | 由标题标记和对应的元数据键组成的元组列表。为 `None` 时使用默认的 Markdown 标题标记。默认：`None`。 |
| <span id="return_each_line"></span>`return_each_line` | `bool` | 否 | 是否把每个非空白行单独返回为一个文本块；关闭时将多行合并为较大的块。默认：`False`。 |
| <span id="strip_headers"></span>`strip_headers` | `bool` | 否 | 是否从结果文本块中去除标题行。默认：`True`。 |

## 字段 {#properties}

- <span id="member-chunks-0"></span>[`chunks`](https://reference.langchain.com/python/langchain-text-splitters/markdown/ExperimentalMarkdownSyntaxTextSplitter/chunks)：保存已完成的 `Document` 文本块。每次调用 `split_text()` 时清空，再用本次输入重建。
- <span id="member-current_chunk-1"></span>[`current_chunk`](https://reference.langchain.com/python/langchain-text-splitters/markdown/ExperimentalMarkdownSyntaxTextSplitter/current_chunk)：当前正在构建的 `Document` 文本块；遇到切分边界时，切分器会结束并重建当前块。
- <span id="member-current_header_stack-2"></span>[`current_header_stack`](https://reference.langchain.com/python/langchain-text-splitters/markdown/ExperimentalMarkdownSyntaxTextSplitter/current_header_stack)：当前标题层级栈。每项由 Markdown 标题级别和标题文本组成。
- <span id="member-strip_headers-3"></span>[`strip_headers`](https://reference.langchain.com/python/langchain-text-splitters/markdown/ExperimentalMarkdownSyntaxTextSplitter/strip_headers)：是否从输出文本中去掉识别出的标题行。标题信息仍可通过元数据读取。
- <span id="member-splittable_headers-4"></span>[`splittable_headers`](https://reference.langchain.com/python/langchain-text-splitters/markdown/ExperimentalMarkdownSyntaxTextSplitter/splittable_headers)：从 Markdown 标题标记到元数据键的映射。未配置时，使用 `#` 到 `######` 六级标题。
- <span id="member-return_each_line-5"></span>[`return_each_line`](https://reference.langchain.com/python/langchain-text-splitters/markdown/ExperimentalMarkdownSyntaxTextSplitter/return_each_line)：是否将非空白文本行分别返回为 `Document`，并继承所在文本块的元数据。

## 方法 {#methods}

- <span id="member-split_text-0"></span>[`split_text()`](https://reference.langchain.com/python/langchain-text-splitters/markdown/ExperimentalMarkdownSyntaxTextSplitter/split_text)：将输入文本切分为带结构的文本块。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L298)
