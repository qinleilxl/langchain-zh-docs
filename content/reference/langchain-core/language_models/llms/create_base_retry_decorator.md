---
source: https://reference.langchain.com/python/langchain-core/language_models/llms/create_base_retry_decorator
title: create_base_retry_decorator
kind: function
descriptionZh: 为给定 LLM 和一组错误类型创建重试装饰器。
qualifiedName: langchain_core.language_models.llms.create_base_retry_decorator
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/llms.py#L77
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

为给定 LLM 和一组错误类型创建重试装饰器。

## 签名 {#signature}

```python
def create_base_retry_decorator(
    error_types: list[type[BaseException]],
    max_retries: int=1,
    run_manager: AsyncCallbackManagerForLLMRun | CallbackManagerForLLMRun | None=None,
) -> Callable[[Any], Any]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="error_types"></span>`error_types` | `list[type[BaseException]]` | 是 | 遇到后需要重试的错误类型列表。 |
| <span id="max_retries"></span>`max_retries` | `int` | 否 | 重试次数。 默认值：`1`。 |
| <span id="run_manager"></span>`run_manager` | `AsyncCallbackManagerForLLMRun \| CallbackManagerForLLMRun \| None` | 否 | 此次运行的回调管理器。 默认值：`None`。 |

## 返回值 {#returns}

`Callable[[Any], Any]`

重试装饰器。

## 异常说明 {#raises}

上游源码的文档字符串列出了一种 `ValueError`（`cache=True` 且未设置缓存）。不过，此函数不接收 `cache` 参数，实现也不访问缓存；处理全局缓存的异常来自同一模块的缓存函数。
