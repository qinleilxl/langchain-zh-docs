---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/json_schema/dereference_refs"
title: "dereference_refs"
qualifiedName: "langchain_core.utils.json_schema.dereference_refs"
descriptionZh: "解析 JSON Schema 中的 $ref，并用引用指向的定义替换引用。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/json_schema.py#L188"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

解析 JSON Schema 中的 `$ref`，并用引用指向的定义替换引用。

支持仅含 `$ref` 的对象，也支持同时含 `$ref` 和其他属性的对象。遇到循环引用时，会在再次遇到正在解析的引用处停止展开，并保留其他属性。如果引用目标和当前对象含有同名属性，以当前对象的属性为准。

**默认保留 `$defs`：** 展开遍历过程中遇到的引用，但默认不深入遍历 `$defs` 定义区本身。

## 签名 {#signature}

~~~python
dereference_refs(
    schema_obj: dict[str, Any],
    *,
    full_schema: dict[str, Any] | None = None,
    skip_keys: Sequence[str] | None = None,
) -> dict[str, Any]
~~~

## 参数 {#parameters}

- <span id="schema_obj"></span>`schema_obj`（`dict[str, Any]`）：待处理的完整 JSON Schema 或其中的一个片段。
- <span id="full_schema"></span>`full_schema`（`dict[str, Any] | None`）：用于查找引用目标的完整模式。未提供时默认使用 `schema_obj`；当片段可以自行解析所有引用时，不必另传完整模式。
- <span id="skip_keys"></span>`skip_keys`（`Sequence[str] | None`）：遍历时要跳过的键。默认值 `None` 表示保留 `$defs` 原样；提供序列时只跳过列出的键，传入空列表 `[]` 则连 `$defs` 也会遍历。

## 返回值 {#returns}

`dict[str, Any]`：包含已展开引用的新字典。不会修改输入的 `schema_obj`。

## 异常 {#raises}

引用不是以 `#` 开头的本地片段时，抛出 `ValueError`；找不到引用目标时，抛出 `KeyError`。

## 示例 {#examples}

### 解析基本引用 {#example-1}

~~~pycon
>>> schema = {
...     "type": "object",
...     "properties": {"name": {"$ref": "#/$defs/string_type"}},
...     "$defs": {"string_type": {"type": "string"}},
... }
>>> result = dereference_refs(schema)
>>> result["properties"]["name"]  # {"type": "string"}
~~~

### 保留引用对象的附加属性 {#example-2}

~~~pycon
>>> schema = {
...     "properties": {
...         "name": {"$ref": "#/$defs/base", "description": "User name"}
...     },
...     "$defs": {"base": {"type": "string", "minLength": 1}},
... }
>>> result = dereference_refs(schema)
>>> result["properties"]["name"]
# {"type": "string", "minLength": 1, "description": "User name"}
~~~

### 处理循环引用 {#example-3}

~~~pycon
>>> schema = {
...     "properties": {"user": {"$ref": "#/$defs/User"}},
...     "$defs": {
...         "User": {
...             "type": "object",
...             "properties": {"friend": {"$ref": "#/$defs/User"}},
...         }
...     },
... }
>>> result = dereference_refs(schema)  # Won't cause infinite recursion
~~~
