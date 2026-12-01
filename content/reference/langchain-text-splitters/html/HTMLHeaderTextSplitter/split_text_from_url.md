---
source: "https://reference.langchain.com/python/langchain-text-splitters/html/HTMLHeaderTextSplitter/split_text_from_url"
title: "split_text_from_url"
kind: "method"
descriptionZh: "从 URL 获取 HTML，再将内容切分为文档。"
status: "translated"
qualifiedName: "langchain_text_splitters.html.HTMLHeaderTextSplitter.split_text_from_url"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L196"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

从 URL 获取 HTML，再将内容切分为文档。

## 签名 {#signature}

~~~python
def split_text_from_url(self, url: str, timeout: int=10, **kwargs: Any) -> list[Document]: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="url"></span>`url` | `str` | 是 | 要获取内容的 URL。 |
| <span id="timeout"></span>`timeout` | `int` | 否 | 请求的超时时间，单位为秒。默认：`10`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 为保持调用兼容性而保留的关键字参数。此版本不会把它们传给 HTTP 客户端。 |

## 返回值 {#returns}

`list[Document]`

切分后的 `Document` 对象列表。

每个 `Document` 的 `page_content` 保存提取出的文本，`metadata` 则记录各级标题及其文本。

## 弃用说明 {#deprecated}

从 1.1.2 开始弃用，将在 2.0.0 中移除。请自行从 URL 获取 HTML 内容，然后传给 `split_text`。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L196)
