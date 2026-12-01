---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableField
title: ConfigurableField
kind: class
descriptionZh: 用户可以设置的可配置字段。
qualifiedName: langchain_core.runnables.utils.ConfigurableField
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L576
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用户可以设置的可配置字段。

## 签名 {#signature}

```python
class ConfigurableField(NamedTuple):
    id: str
    name: str | None = None
    description: str | None = None
    annotation: Any | None = None
    is_shared: bool = False
```

## 继承关系 {#extends}

- `NamedTuple`

## 属性 {#properties}

- <span id="member-id-0"></span>[`id`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableField/id)：此字段的唯一标识符。
- <span id="member-name-1"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableField/name)：此配置字段的名称。
- <span id="member-description-2"></span>[`description`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableField/description)：此字段的说明文字。
- <span id="member-annotation-3"></span>[`annotation`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableField/annotation)：此字段的类型注解。
- <span id="member-is_shared-4"></span>[`is_shared`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableField/is_shared)：表示该字段是否可以共享。
