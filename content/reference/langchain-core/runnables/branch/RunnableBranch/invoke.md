---
source: https://reference.langchain.com/python/langchain-core/runnables/branch/RunnableBranch/invoke
title: invoke
kind: method
descriptionZh: 判断输入符合哪个条件，执行首个匹配分支或默认分支。
qualifiedName: langchain_core.runnables.branch.RunnableBranch.invoke
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/branch.py#L184
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

先计算条件，再把运行交给选中的分支或默认分支。

## 签名 {#signature}

```python
def invoke(self, input: Input, config: RunnableConfig | None=None, **kwargs: Any) -> Output:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="input"></span>`input` | `Input` | 是 | 传给 `Runnable` 的输入。 |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 此 `Runnable` 的配置。 默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给 `Runnable` 的其他关键字参数。 |

## 返回值 {#returns}

`Output`

所执行分支的输出。
