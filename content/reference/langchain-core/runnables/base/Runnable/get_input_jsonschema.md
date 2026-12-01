---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema
title: get_input_jsonschema
kind: method
descriptionZh: 获取表示 `Runnable` 输入的 JSON Schema。
qualifiedName: langchain_core.runnables.base.Runnable.get_input_jsonschema
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L484
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取表示 `Runnable` 输入的 JSON Schema。

## 签名 {#signature}

```python
def get_input_jsonschema(self, config: RunnableConfig | None=None) -> dict[str, Any]:
    ...
```

## 说明 {#description}

**示例：**

```python
from langchain_core.runnables import RunnableLambda

def add_one(x: int) -> int:
    return x + 1

runnable = RunnableLambda(add_one)

print(runnable.get_input_jsonschema())
```

**新增于 `langchain-core` 0.3.0**

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 生成模式时使用的配置。 默认值：`None`。 |

## 返回值 {#returns}

`dict[str, Any]`

表示 `Runnable` 输入的 JSON Schema。
