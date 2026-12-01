---
source: "https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSemanticPreservingSplitter"
title: "HTMLSemanticPreservingSplitter"
kind: "class"
descriptionZh: "切分 HTML，同时保留内容的语义结构。"
status: "translated"
qualifiedName: "langchain_text_splitters.html.HTMLSemanticPreservingSplitter"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L576"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

切分 HTML，同时保留内容的语义结构。

切分器先按标题将 HTML 分成保留语义结构的文本块；如果文本块超过大小上限，再使用 `RecursiveCharacterTextSplitter` 细分。

切分器保留指定的完整 HTML 元素，并可将链接转换为类似 Markdown 的链接，也可用 Markdown 格式保留图片、视频和音频。为保持语义完整，部分文本块可能超过配置的大小上限。

此类在 `langchain-text-splitters` 0.3.5 中加入。

这是带有 `beta` 标记的接口。解析依赖 Beautiful Soup；启用停用词移除时还需要 NLTK。

## 签名 {#signature}

~~~python
class HTMLSemanticPreservingSplitter(BaseDocumentTransformer): ...
~~~

## 继承 {#extends}

- [`BaseDocumentTransformer`](https://reference.langchain.com/python/langchain-core/documents/transformers/BaseDocumentTransformer)

**示例：**

~~~python
from langchain_text_splitters.html import HTMLSemanticPreservingSplitter

def custom_iframe_extractor(iframe_tag):
    ```
    Custom handler function to extract the 'src' attribute from an <iframe> tag.
    Converts the iframe to a Markdown-like link: [iframe:<src>](src).

    Args:
        iframe_tag (bs4.element.Tag): The <iframe> tag to be processed.

    Returns:
        str: A formatted string representing the iframe in Markdown-like format.
    ```
    iframe_src = iframe_tag.get('src', '')
    return f"[iframe:{iframe_src}]({iframe_src})"

text_splitter = HTMLSemanticPreservingSplitter(
    headers_to_split_on=[("h1", "Header 1"), ("h2", "Header 2")],
    max_chunk_size=500,
    preserve_links=True,
    preserve_images=True,
    custom_handlers={"iframe": custom_iframe_extractor}
)
~~~

> 原示例用 Markdown 围栏标注函数内的说明，直接执行会引发 Python 语法错误。运行时请将函数内的两个围栏改为 Python 三引号。

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(
    self,
    headers_to_split_on: list[tuple[str, str]],
    *,
    max_chunk_size: int=1000,
    chunk_overlap: int=0,
    separators: list[str] | None=None,
    elements_to_preserve: list[str] | None=None,
    preserve_links: bool=False,
    preserve_images: bool=False,
    preserve_videos: bool=False,
    preserve_audio: bool=False,
    custom_handlers: dict[str, Callable[[Tag], str]] | None=None,
    stopword_removal: bool=False,
    stopword_lang: str='english',
    normalize_text: bool=False,
    external_metadata: dict[str, str] | None=None,
    allowlist_tags: list[str] | None=None,
    denylist_tags: list[str] | None=None,
    preserve_parent_metadata: bool=False,
    keep_separator: bool | Literal['start', 'end']=True,
) -> None: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="headers_to_split_on"></span>`headers_to_split_on` | `list[tuple[str, str]]` | 是 | 用于划分内容区段的 HTML 标题标签（如 `h1` 和 `h2`）。 |
| <span id="max_chunk_size"></span>`max_chunk_size` | `int` | 否 | 目标文本块大小上限；有时为保持语义完整，文本块可超过这个限制。默认：`1000`。 |
| <span id="chunk_overlap"></span>`chunk_overlap` | `int` | 否 | 相邻文本块之间重叠的字符数，用于保持上下文连贯。默认：`0`。 |
| <span id="separators"></span>`separators` | `list[str] \| None` | 否 | `RecursiveCharacterTextSplitter` 进一步切分时使用的分隔符。默认：`None`。 |
| <span id="elements_to_preserve"></span>`elements_to_preserve` | `list[str] \| None` | 否 | 切分时须完整保留的 HTML 标签，例如 `table` 和 `ul`。默认：`None`。 |
| <span id="preserve_links"></span>`preserve_links` | `bool` | 否 | 将 `a` 标签转换为 Markdown 链接（`[text](url)`）。默认：`False`。 |
| <span id="preserve_images"></span>`preserve_images` | `bool` | 否 | 将 `img` 标签转换为 Markdown 图片（`![alt](src)`）。默认：`False`。 |
| <span id="preserve_videos"></span>`preserve_videos` | `bool` | 否 | 将 `video` 标签转换为 Markdown 视频链接（`![video](src)`）。默认：`False`。 |
| <span id="preserve_audio"></span>`preserve_audio` | `bool` | 否 | 将 `audio` 标签转换为 Markdown 音频链接（`![audio](src)`）。默认：`False`。 |
| <span id="custom_handlers"></span>`custom_handlers` | `dict[str, Callable[[Tag], str]] \| None` | 否 | 可选的自定义处理函数，按 HTML 标签指定，以便定制内容提取或处理。默认：`None`。 |
| <span id="stopword_removal"></span>`stopword_removal` | `bool` | 否 | 是否从文本中移除停用词。默认：`False`。 |
| <span id="stopword_lang"></span>`stopword_lang` | `str` | 否 | 停用词所属的语言。默认：`'english'`。 |
| <span id="normalize_text"></span>`normalize_text` | `bool` | 否 | 是否对文本做规范化处理，例如转为小写、去掉标点。默认：`False`。 |
| <span id="external_metadata"></span>`external_metadata` | `dict[str, str] \| None` | 否 | 附加到 `Document` 对象的元数据。默认：`None`。 |
| <span id="allowlist_tags"></span>`allowlist_tags` | `list[str] \| None` | 否 | 指定 HTML 中可保留的标签。默认：`None`。 |
| <span id="denylist_tags"></span>`denylist_tags` | `list[str] \| None` | 否 | 指定要从 HTML 中移除的标签。默认：`None`。 |
| <span id="preserve_parent_metadata"></span>`preserve_parent_metadata` | `bool` | 否 | 调用 `transform_documents/atransform_documents()` 时，是否把原文档的元数据传给切分后的文档。默认：`False`。 |
| <span id="keep_separator"></span>`keep_separator` | `bool \| Literal['start', 'end']` | 否 | 分隔符放在文本块开头、末尾，还是不保留。默认：`True`。 |

## 继承的成员 {#inherited-members}

- <span id="inherited-BaseDocumentTransformer-atransform_documents-0"></span>[`atransform_documents()`](https://reference.langchain.com/python/langchain-core/documents/transformers/BaseDocumentTransformer/atransform_documents)

## 方法 {#methods}

- <span id="member-split_text-0"></span>[`split_text()`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSemanticPreservingSplitter/split_text)：按配置将提供的 HTML 文本切分成较小的文档。
- <span id="member-transform_documents-1"></span>[`transform_documents()`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSemanticPreservingSplitter/transform_documents)：将一组文档转换为切分后的文档。

## 相关指南 {#related-docs}

- [切分 HTML](https://docs.langchain.com/oss/python/integrations/splitters/split_html)

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L576)
