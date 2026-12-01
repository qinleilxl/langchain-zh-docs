---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types
title: with_types
kind: method
descriptionZh: 为 `Runnable` 绑定输入和输出类型，并返回新的 `Runnable`。
qualifiedName: langchain_core.runnables.base.Runnable.with_types
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L2131
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

为 `Runnable` 绑定输入和输出类型，并返回新的 `Runnable`。

## 签名 {#signature}

```python
def with_types(self, *, input_type: type[Input] | None=None, output_type: type[Output] | None=None) -> Runnable[Input, Output]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="input_type"></span>`input_type` | `type[Input] \| None` | 否 | 要绑定到 `Runnable` 的输入类型。 默认值：`None`。 |
| <span id="output_type"></span>`output_type` | `type[Output] \| None` | 否 | 要绑定到 `Runnable` 的输出类型。 默认值：`None`。 |

## 返回值 {#returns}

`Runnable[Input, Output]`

已绑定输入和输出类型的新 `Runnable`。
