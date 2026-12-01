---
source: "https://reference.langchain.com/python/langchain-text-splitters/character/CharacterTextSplitter/split_text"
title: "split_text"
kind: "method"
descriptionZh: "将文本切分为若干块；如果分隔表达式使用零宽断言，不会额外插入分隔符。"
status: "translated"
qualifiedName: "langchain_text_splitters.character.CharacterTextSplitter.split_text"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/character.py#L27"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

将文本切分为若干块；如果分隔表达式使用零宽断言，不会额外插入分隔符。

## 签名 {#signature}

~~~python
def split_text(self, text: str) -> list[str]: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="text"></span>`text` | `str` | 是 | 待切分的文本。 |

## 返回值 {#returns}

`list[str]`

切分后的文本块列表。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/character.py#L27)
