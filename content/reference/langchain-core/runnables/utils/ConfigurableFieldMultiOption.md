---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldMultiOption
title: ConfigurableFieldMultiOption
kind: class
descriptionZh: 用户可以配置的多选字段，支持多个默认值。
qualifiedName: langchain_core.runnables.utils.ConfigurableFieldMultiOption
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L625
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用户可以配置的多选字段，支持多个默认值。

## 签名 {#signature}

```python
class ConfigurableFieldMultiOption(NamedTuple):
    id: str
    options: Mapping[str, Any]
    default: Sequence[str]
    name: str | None = None
    description: str | None = None
    is_shared: bool = False
```

## 继承关系 {#extends}

- `NamedTuple`

## 属性 {#properties}

- <span id="member-id-0"></span>[`id`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldMultiOption/id)：此字段的唯一标识符。
- <span id="member-options-1"></span>[`options`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldMultiOption/options)：此字段可供选择的选项。
- <span id="member-default-2"></span>[`default`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldMultiOption/default)：此字段的默认值序列。
- <span id="member-name-3"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldMultiOption/name)：此配置字段的名称。
- <span id="member-description-4"></span>[`description`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldMultiOption/description)：此字段的说明文字。
- <span id="member-is_shared-5"></span>[`is_shared`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldMultiOption/is_shared)：表示该字段是否可以共享。
