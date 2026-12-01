---
source: https://reference.langchain.com/python/langchain-core/tools/base/ToolException
title: ToolException
kind: class
descriptionZh: 可通过工具的错误处理配置返回给智能体的工具执行异常。
qualifiedName: langchain_core.tools.base.ToolException
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L372
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

工具执行出错时抛出的异常。

借助此异常，工具可报告错误而不必停止智能体。

错误按工具的 `handle_tool_error` 设置处理，处理结果作为观测结果返回给智能体。

## 签名 {#signature}

```python
ToolException()
```

## 继承关系 {#extends}

- `Exception`

默认不会吞掉异常。要把异常变成工具输出，请设置 [`BaseTool.handle_tool_error`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/handle_tool_error)。
