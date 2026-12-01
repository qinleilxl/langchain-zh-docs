---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/coro_with_context
title: coro_with_context
kind: function
descriptionZh: 使用指定上下文等待协程执行。
qualifiedName: langchain_core.runnables.utils.coro_with_context
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L143
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

使用指定上下文等待协程执行。

## 签名 {#signature}

```python
def coro_with_context(coro: Awaitable[_T], context: Context, *, create_task: bool=False) -> Awaitable[_T]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="coro"></span>`coro` | `Awaitable[_T]` | 是 | 要等待的协程。 |
| <span id="context"></span>`context` | `Context` | 是 | 要使用的上下文。 |
| <span id="create_task"></span>`create_task` | `bool` | 否 | 保留此参数是为了兼容。此辅助函数总是创建任务。 默认值：`False`。 |

## 返回值 {#returns}

`Awaitable[_T]`

在指定上下文中运行协程的可等待对象。
