---
source: "https://reference.langchain.com/python/langchain-text-splitters/character/RecursiveCharacterTextSplitter/get_separators_for_language"
title: "get_separators_for_language"
kind: "method"
descriptionZh: "取得指定语言的分隔符列表。"
status: "translated"
qualifiedName: "langchain_text_splitters.character.RecursiveCharacterTextSplitter.get_separators_for_language"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/character.py#L182"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

取得指定语言的分隔符列表。

不支持的语言会引发 `ValueError`。

## 签名 {#signature}

~~~python
@staticmethod
def get_separators_for_language(language: Language) -> list[str]: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="language"></span>`language` | `Language` | 是 | 要查询分隔符的语言。 |

## 返回值 {#returns}

`list[str]`

适用于指定语言的分隔符列表。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/character.py#L182)
