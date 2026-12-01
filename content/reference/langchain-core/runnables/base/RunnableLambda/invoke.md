---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLambda/invoke
title: invoke
kind: method
descriptionZh: 同步调用此 `Runnable`。
qualifiedName: langchain_core.runnables.base.RunnableLambda.invoke
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L5304
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

同步调用此 `Runnable`。

## 签名 {#signature}

```python
def invoke(self, input: Input, config: RunnableConfig | None=None, **kwargs: Any | None) -> Output:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="input"></span>`input` | `Input` | 是 | 此 `Runnable` 所接收的输入。 |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 要使用的配置。 默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any \| None` | 否 | 其他关键字参数。 |

## 返回值 {#returns}

`Output`

此 `Runnable` 产生的输出。
