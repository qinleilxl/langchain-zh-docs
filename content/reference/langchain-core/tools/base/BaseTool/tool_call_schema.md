---
source: https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/tool_call_schema
title: tool_call_schema
kind: property
descriptionZh: 供语言模型调用工具的模式，排除注入参数。
qualifiedName: langchain_core.tools.base.BaseTool.tool_call_schema
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L678
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取工具调用的模式，其中不包含注入参数。

## 签名 {#signature}

```python
tool_call_schema: ArgsSchema
```

## 返回值 {#returns}

`ArgsSchema`

供语言模型发起工具调用使用的模式。

对 Pydantic 模型生成的模式按工具实例缓存；重新赋值 `name`、`description` 或 `args_schema` 会使缓存失效。
