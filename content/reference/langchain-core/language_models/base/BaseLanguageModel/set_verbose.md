---
source: https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/set_verbose
title: set_verbose
kind: method
descriptionZh: 如果 verbose 为 `None`，则为其设置值。
qualifiedName: langchain_core.language_models.base.BaseLanguageModel.set_verbose
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/base.py#L291
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

如果 verbose 为 `None`，则为其设置值。

允许用户为 verbose 传入 `None`，以使用全局设置。

## 签名 {#signature}

```python
def set_verbose(cls, verbose: bool | None) -> bool: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="verbose"></span>`verbose` | `bool \| None` | 是 | 要应用的详细输出设置。 |

## 返回值 {#returns}

`bool`

要应用的详细输出设置。
