---
source: "https://reference.langchain.com/python/langchain-text-splitters/html/HTMLHeaderTextSplitter"
title: "HTMLHeaderTextSplitter"
kind: "class"
descriptionZh: "按指定的 HTML 标题将内容切分为带结构的文档。"
status: "translated"
qualifiedName: "langchain_text_splitters.html.HTMLHeaderTextSplitter"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L90"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

按指定的 HTML 标题将内容切分为带结构的文档。

切分器识别指定的标题标签，生成带有层级信息的 `Document` 对象。每个区段的文本都与对应的标题元数据关联。

如果没有找到指定的标题，整段内容会作为一个 `Document` 返回。这样可以按语义标题组织不同结构的 HTML 内容。

可把每个 HTML 元素分别返回为 `Document`，也可以把语义相关的元素合并成块。切分器能处理多级嵌套标题，保留内容的层次关系。

## 签名 {#signature}

~~~python
class HTMLHeaderTextSplitter: ...
~~~

**示例：**

~~~python
from langchain_text_splitters.html_header_text_splitter import (
    HTMLHeaderTextSplitter,
)

# Define headers for splitting on h1 and h2 tags.
headers_to_split_on = [("h1", "Main Topic"), ("h2", "Sub Topic")]

splitter = HTMLHeaderTextSplitter(
    headers_to_split_on=headers_to_split_on,
    return_each_element=False
)

html_content = """
<html>
    <body>
        <h1>Introduction</h1>
        <p>Welcome to the introduction section.</p>
        <h2>Background</h2>
        <p>Some background details here.</p>
        <h1>Conclusion</h1>
        <p>Final thoughts.</p>
    </body>
</html>
"""

documents = splitter.split_text(html_content)

# 'documents' now contains Document objects reflecting the hierarchy:
# - Document with metadata={"Main Topic": "Introduction"} and
#   content="Introduction"
# - Document with metadata={"Main Topic": "Introduction"} and
#   content="Welcome to the introduction section."
# - Document with metadata={"Main Topic": "Introduction",
#   "Sub Topic": "Background"} and content="Background"
# - Document with metadata={"Main Topic": "Introduction",
#   "Sub Topic": "Background"} and content="Some background details here."
# - Document with metadata={"Main Topic": "Conclusion"} and
#   content="Conclusion"
# - Document with metadata={"Main Topic": "Conclusion"} and
#   content="Final thoughts."
~~~

> 原示例使用的导入路径在此版本不存在，请从 `langchain_text_splitters.html` 导入 `HTMLHeaderTextSplitter`。示例设置了 `return_each_element=False`，同一标题层级下的连续正文会聚合，输出不以注释逐项为准。

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(
    self,
    headers_to_split_on: list[tuple[str, str]],
    return_each_element: bool=False,
) -> None: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="headers_to_split_on"></span>`headers_to_split_on` | `list[tuple[str, str]]` | 是 | 定义切分边界的 `(header_tag, header_name)` 列表。例如，`[("h1", "Header 1"), ("h2", "Header 2")]` 表示按 `h1` 和 `h2` 切分，并将标题文本写入 `Document` 的元数据。 |
| <span id="return_each_element"></span>`return_each_element` | `bool` | 否 | 为 `True` 时，将遇到的每个 HTML 元素（如标题和段落）分别作为一个 `Document` 返回；为 `False` 时，合并处在相同标题层级下的内容，减少文档数量。默认：`False`。 |

## 字段 {#properties}

- <span id="member-headers_to_split_on-0"></span>[`headers_to_split_on`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLHeaderTextSplitter/headers_to_split_on)：要追踪的 HTML 标题标签及相应的元数据键，按标题级别从小到大排序。
- <span id="member-header_mapping-1"></span>[`header_mapping`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLHeaderTextSplitter/header_mapping)：从 HTML 标题标签到元数据键的映射，由 `headers_to_split_on` 生成。
- <span id="member-header_tags-2"></span>[`header_tags`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLHeaderTextSplitter/header_tags)：从 `headers_to_split_on` 提取的 HTML 标题标签列表，保留该列表的排序。
- <span id="member-return_each_element-3"></span>[`return_each_element`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLHeaderTextSplitter/return_each_element)：是否把遇到的每个 HTML 元素分别返回为文档。关闭时，切分器按标题层级聚合相邻内容。

## 方法 {#methods}

- <span id="member-split_text-0"></span>[`split_text()`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLHeaderTextSplitter/split_text)：将给定的 HTML 文本切分为 `Document` 对象列表。
- <span id="member-split_text_from_file-1"></span>[`split_text_from_file()`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLHeaderTextSplitter/split_text_from_file)：读取文件中的 HTML，并切分为 `Document` 对象列表。
- <span id="member-split_text_from_url-2"></span>[`split_text_from_url()`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLHeaderTextSplitter/split_text_from_url)：从 URL 获取 HTML，再将内容切分为文档。

## 相关指南 {#related-docs}

- [切分 HTML](https://docs.langchain.com/oss/python/integrations/splitters/split_html)

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L90)
