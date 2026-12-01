---
source: https://reference.langchain.com/python/langchain-core/runnables/config/ContextThreadPoolExecutor/submit
title: submit
kind: method
descriptionZh: 将函数提交给执行器。
qualifiedName: langchain_core.runnables.config.ContextThreadPoolExecutor.submit
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/config.py#L610
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将函数提交给执行器。

## 签名 {#signature}

```python
def submit(self, func: Callable[P, T], *args: P.args, **kwargs: P.kwargs) -> Future[T]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="func"></span>`func` | `Callable[P, T]` | 是 | 要提交的函数。 |
| <span id="args"></span>`*args` | `P.args` | 否 | 传给函数的位置参数。 |
| <span id="kwargs"></span>`**kwargs` | `P.kwargs` | 否 | 传给函数的关键字参数。 |

## 返回值 {#returns}

`Future[T]`

代表该函数执行结果的 `Future`。
