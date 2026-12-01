---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldSpec
title: ConfigurableFieldSpec
kind: class
descriptionZh: 描述用户可配置字段的规范。
qualifiedName: langchain_core.runnables.utils.ConfigurableFieldSpec
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L656
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

描述用户可配置字段的规范。

## 签名 {#signature}

```python
class ConfigurableFieldSpec(NamedTuple):
    id: str
    annotation: Any
    name: str | None = None
    description: str | None = None
    default: Any = None
    is_shared: bool = False
    dependencies: list[str] | None = None
```

## 继承关系 {#extends}

- `NamedTuple`

## 属性 {#properties}

- <span id="member-id-0"></span>[`id`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldSpec/id)：此字段的唯一标识符。
- <span id="member-annotation-1"></span>[`annotation`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldSpec/annotation)：此字段的类型注解。
- <span id="member-name-2"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldSpec/name)：此配置字段的名称。
- <span id="member-description-3"></span>[`description`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldSpec/description)：此字段的说明文字。
- <span id="member-default-4"></span>[`default`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldSpec/default)：此字段使用的默认值。
- <span id="member-is_shared-5"></span>[`is_shared`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldSpec/is_shared)：表示该字段是否可以共享。
- <span id="member-dependencies-6"></span>[`dependencies`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldSpec/dependencies)：此字段所依赖的其他字段。
