---
source: https://reference.langchain.com/python/langchain-core/tools/simple/Tool/args
title: args
kind: property
descriptionZh: 获取单输入工具的参数模式。
qualifiedName: langchain_core.tools.simple.Tool.args
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/simple.py#L60
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取工具的输入参数。

## 签名 {#signature}

```python
args: dict[str, Any]
```

## 返回值 {#returns}

`dict[str, Any]`

工具的输入参数。

已设置 `args_schema` 时，沿用基类的参数属性；未设置时，为兼容旧版而将输入视为名为 `tool_input` 的单个字符串。
