---
source: "https://reference.langchain.com/python/langchain-text-splitters/markdown/ExperimentalMarkdownSyntaxTextSplitter/split_text"
title: "split_text"
kind: "method"
descriptionZh: "将输入文本切分为带结构的文本块。"
status: "translated"
qualifiedName: "langchain_text_splitters.markdown.ExperimentalMarkdownSyntaxTextSplitter.split_text"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L372"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

将输入文本切分为带结构的文本块。

该方法逐行处理输入，识别标题、代码块和水平分隔线等模式，据此切分为结构化的文本块。

如果启用 `return_each_line`，每个非空白行都会作为单独的 `Document` 返回。

## 签名 {#signature}

~~~python
def split_text(self, text: str) -> list[Document]: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="text"></span>`text` | `str` | 是 | 待切分的输入文本。 |

## 返回值 {#returns}

`list[Document]`

用来表示切分后各结构化文本块的 `Document` 对象列表。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L372)
