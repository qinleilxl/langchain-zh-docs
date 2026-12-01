---
source: https://reference.langchain.com/python/langchain-core/runnables/config/get_config_list
title: get_config_list
kind: function
descriptionZh: 由单份配置或配置列表得到配置列表。
qualifiedName: langchain_core.runnables.config.get_config_list
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/config.py#L311
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

由单份配置或配置列表得到配置列表。

此方法适用于重写 `batch()` 或 `abatch()` 的子类。

## 签名 {#signature}

```python
def get_config_list(config: RunnableConfig | Sequence[RunnableConfig] | None, length: int) -> list[RunnableConfig]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="config"></span>`config` | `RunnableConfig \| Sequence[RunnableConfig] \| None` | 是 | 一份配置或配置列表。 |
| <span id="length"></span>`length` | `int` | 是 | 列表长度。 |

## 返回值 {#returns}

`list[RunnableConfig]`

配置列表。

## 异常 {#raises}

如果传入配置序列且其长度与输入数不一致，会抛出 `ValueError`。
