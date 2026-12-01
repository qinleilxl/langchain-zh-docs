---
source: https://reference.langchain.com/python/langchain-core/runnables/config/get_async_callback_manager_for_config
title: get_async_callback_manager_for_config
kind: function
descriptionZh: 获取配置对应的异步回调管理器。
qualifiedName: langchain_core.runnables.config.get_async_callback_manager_for_config
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/config.py#L582
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取配置对应的异步回调管理器。

## 签名 {#signature}

```python
def get_async_callback_manager_for_config(config: RunnableConfig) -> AsyncCallbackManager:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="config"></span>`config` | `RunnableConfig` | 是 | 要使用的配置。 |

## 返回值 {#returns}

`AsyncCallbackManager`

异步回调管理器。
