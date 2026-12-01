---
source: https://reference.langchain.com/python/langchain-core/runnables/config/get_executor_for_config
title: get_executor_for_config
kind: function
descriptionZh: 获取配置对应的执行器。
qualifiedName: langchain_core.runnables.config.get_executor_for_config
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/config.py#L659
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取配置对应的执行器。

## 签名 {#signature}

```python
def get_executor_for_config(config: RunnableConfig | None) -> Generator[Executor, None, None]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 是 | 要使用的配置。 |

## 生成值 {#yields}

在上下文管理器内提供配置所对应的执行器。
