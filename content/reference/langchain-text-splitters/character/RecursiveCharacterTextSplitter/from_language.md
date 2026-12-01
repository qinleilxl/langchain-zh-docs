---
source: "https://reference.langchain.com/python/langchain-text-splitters/character/RecursiveCharacterTextSplitter/from_language"
title: "from_language"
kind: "method"
descriptionZh: "创建适用于指定语言的切分器实例。"
status: "translated"
qualifiedName: "langchain_text_splitters.character.RecursiveCharacterTextSplitter.from_language"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/character.py#L164"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

创建适用于指定语言的切分器实例。

该方法使用这个语言专用的分隔符初始化切分器。

## 签名 {#signature}

~~~python
@classmethod
def from_language(cls, language: Language, **kwargs: Any) -> RecursiveCharacterTextSplitter: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="language"></span>`language` | `Language` | 是 | 切分器所针对的语言。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 用于配置切分器的其他关键字参数。 |

## 返回值 {#returns}

`RecursiveCharacterTextSplitter`

针对指定语言配置的切分器实例。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/character.py#L164)
