---
source: https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/extras
title: extras
kind: attribute
descriptionZh: 提供商专属的可选工具配置。
qualifiedName: langchain_core.tools.base.BaseTool.extras
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L556
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

工具可选的提供商专属扩展字段。

用于传递标准工具字段无法表示的提供商专属配置。

## 签名 {#signature}

```python
extras: dict[str, Any] | None = None
```

## 说明 {#description}

**示例：**

例如 Anthropic 专属的 [`cache_control`](https://docs.langchain.com/oss/python/integrations/chat/anthropic#prompt-caching)、[`defer_loading`](https://docs.langchain.com/oss/python/integrations/chat/anthropic#tool-search) 或 `input_examples` 字段。

```python
@tool(extras={"defer_loading": True, "cache_control": {"type": "ephemeral"}})
def my_tool(x: str) -> str:
    return x
```

示例中的装饰器参数只展示提供商字段。实际定义工具时，还应提供函数文档字符串或显式传入 `description`。
