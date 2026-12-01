---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/input/get_colored_text"
title: "get_colored_text"
qualifiedName: "langchain_core.utils.input.get_colored_text"
descriptionZh: "为文本添加指定颜色的 ANSI 转义序列。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/input.py#L38"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

为文本添加指定颜色的 ANSI 转义序列。

此函数只生成字符串。在支持 ANSI 样式的输出界面中，字符串还会以粗体和斜体显示。

## 签名 {#signature}

~~~python
get_colored_text(text: str, color: str) -> str
~~~

## 参数 {#parameters}

- <span id="text"></span>`text`（`str`）：要添加样式的文本。
- <span id="color"></span>`color`（`str`）：支持的颜色：`blue`、`yellow`、`pink`、`green` 或 `red`。

## 返回值 {#returns}

`str`：带样式控制序列的文本。

## 异常 {#raises}

颜色名称不受支持时抛出 `KeyError`。
