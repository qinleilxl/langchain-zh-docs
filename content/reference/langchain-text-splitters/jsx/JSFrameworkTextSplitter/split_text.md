---
source: "https://reference.langchain.com/python/langchain-text-splitters/jsx/JSFrameworkTextSplitter/split_text"
title: "split_text"
kind: "method"
descriptionZh: "按组件和 JavaScript 语法边界切分文本。"
status: "translated"
qualifiedName: "langchain_text_splitters.jsx.JSFrameworkTextSplitter.split_text"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/jsx.py#L48"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

按组件和 JavaScript 语法边界切分文本。

此方法按以下步骤切分文本：

1. 用正则表达式提取不重复的组件起始标签。
2. 将提取出的标签与 JavaScript 分隔符一起组成分隔符列表。
3. 调用父类的方法，按这些分隔符切分文本。

## 签名 {#signature}

~~~python
def split_text(self, text: str) -> list[str]: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="text"></span>`text` | `str` | 是 | 包含待切分代码的字符串。 |

## 返回值 {#returns}

`list[str]`

按组件和 JavaScript 语法边界切分得到的文本块列表。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/jsx.py#L48)
