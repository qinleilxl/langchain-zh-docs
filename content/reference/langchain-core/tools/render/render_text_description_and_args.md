---
source: https://reference.langchain.com/python/langchain-core/tools/render/render_text_description_and_args
title: render_text_description_and_args
kind: function
descriptionZh: 将工具名称、描述和参数模式输出为纯文本。
qualifiedName: langchain_core.tools.render.render_text_description_and_args
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/render.py#L41
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将工具名称、描述和参数输出为纯文本。

## 签名 {#signature}

```python
def render_text_description_and_args(tools: list[BaseTool]) -> str:
    ...
```

## 说明 {#description}

输出格式示例：

```txt
search: This tool is used for search, args: {"query": {"type": "string"}}
calculator: This tool is used for math,     args: {"expression": {"type": "string"}}
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="tools"></span>`tools` | `list[BaseTool]` | 是 | 要转成文本的工具列表。 |

## 返回值 {#returns}

`str`

生成的文本。

示例展示的是内容的形态。在这一版本的实现中，名称和描述之间使用 ` - `，并用 `str(tool.args)` 显示参数模式。如果工具提供了 `func`，还会显示函数签名。
