---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/input/print_text"
title: "print_text"
qualifiedName: "langchain_core.utils.input.print_text"
descriptionZh: "输出文本，支持可选颜色和自定义结束字符。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/input.py#L64"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

输出文本，支持可选颜色和自定义结束字符。

提供颜色时先添加样式。指定文件对象时，将文本写入该对象并刷新缓冲；未指定则写到标准输出。

## 签名 {#signature}

~~~python
print_text(
    text: str, color: str | None = None, end: str = "", file: TextIO | None = None
) -> None
~~~

## 参数 {#parameters}

- <span id="text"></span>`text`（`str`）：要输出的文本。
- <span id="color"></span>`color`（`str | None`）：可选的颜色名称，默认值为 `None`。
- <span id="end"></span>`end`（`str`）：文本之后追加的字符串。默认是空字符串，因此不会自动换行。
- <span id="file"></span>`file`（`TextIO | None`）：接收输出的文本文件对象，默认值为 `None`。

## 返回值 {#returns}

`None`。
