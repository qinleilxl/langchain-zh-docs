---
source: https://reference.langchain.com/python/langchain-core/runnables/config/patch_config
title: patch_config
kind: function
descriptionZh: 使用新值更新配置。
qualifiedName: langchain_core.runnables.config.patch_config
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/config.py#L357
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

使用新值更新配置。

## 签名 {#signature}

```python
def patch_config(config: RunnableConfig | None, *, callbacks: BaseCallbackManager | None=None, recursion_limit: int | None=None, max_concurrency: int | None=None, run_name: str | None=None, configurable: dict[str, Any] | None=None) -> RunnableConfig:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 是 | 要更新的配置。 |
| <span id="callbacks"></span>`callbacks` | `BaseCallbackManager \| None` | 否 | 要设置的回调。 默认值：`None`。 |
| <span id="recursion_limit"></span>`recursion_limit` | `int \| None` | 否 | 要设置的递归上限。 默认值：`None`。 |
| <span id="max_concurrency"></span>`max_concurrency` | `int \| None` | 否 | 要设置的最大并发数。 默认值：`None`。 |
| <span id="run_name"></span>`run_name` | `str \| None` | 否 | 要设置的运行名称。 默认值：`None`。 |
| <span id="configurable"></span>`configurable` | `dict[str, Any] \| None` | 否 | 要设置的可配置字段值。 默认值：`None`。 |

## 返回值 {#returns}

`RunnableConfig`

更新后的配置。
