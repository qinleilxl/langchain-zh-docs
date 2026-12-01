---
source: https://reference.langchain.com/python/langchain-core/runnables/config/set_config_context
title: set_config_context
kind: function
descriptionZh: 设置子级 Runnable 的配置和追踪上下文。
qualifiedName: langchain_core.runnables.config.set_config_context
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/config.py#L223
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

设置子级 Runnable 的配置和追踪上下文。

## 签名 {#signature}

```python
def set_config_context(config: RunnableConfig) -> Generator[Context, None, None]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="config"></span>`config` | `RunnableConfig` | 是 | 要设置的配置。 |

## 生成值 {#yields}

提供已设置子级配置和追踪上下文的 `Context` 对象，退出上下文管理器时，在该对象中重置子级配置并清除追踪上下文。
