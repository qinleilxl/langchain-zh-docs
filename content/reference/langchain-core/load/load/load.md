---
title: "load"
kind: "function"
descriptionZh: "从已解析的 JSON 值还原 LangChain 对象。"
qualifiedName: "langchain_core.load.load.load"
source: "https://reference.langchain.com/python/langchain-core/load/load/load"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/load.py#L686"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从已解析的 JSON 值还原 LangChain 对象。

如果数据已由 `json.load()` 或 `orjson.loads()` 等函数解析，可调用此函数。只有允许名单中的类可以实例化，默认名单涵盖映射中的 Core 类型，如消息、文档和提示模板。

**安全警告：不要反序列化不可信输入。** 序列化数据是可影响程序行为的配置，不能当作普通文本处理。即使类在允许名单中，其构造函数和校验器仍可产生副作用；自定义连接配置还可能导致服务端请求伪造（SSRF）。如果无法避免处理不可信的聊天消息数据，仅允许 `allowed_objects='messages'` 或明确列出所需的消息类，并保持 `secrets_from_env=False`。详见[威胁模型](https://reference.langchain.com/python/langchain-core/load/load#threat-model)。

## 签名 {#signature}

~~~python
@beta()
def load(
    obj: Any,
    *,
    allowed_objects: Iterable[AllowedObject]
    | Literal["all", "core", "messages"]
    | None = None,
    secrets_map: dict[str, str] | None = None,
    valid_namespaces: list[str] | None = None,
    secrets_from_env: bool = False,
    additional_import_mappings: dict[tuple[str, ...], tuple[str, ...]] | None = None,
    ignore_unserializable_fields: bool = False,
    init_validator: InitValidator | None = default_init_validator,
) -> Any
~~~

## 示例 {#example}

先将本地的 `AIMessage` 序列化，再以三种方式还原同一条消息。额外导入映射仅应用于可信配置。

~~~python
from langchain_core.load import load, dumpd
from langchain_core.messages import AIMessage

msg = AIMessage(content="Hello")
data = dumpd(msg)

# Deserialize using default allowlist
loaded = load(data)

# Or with explicit allowlist
loaded = load(data, allowed_objects=[AIMessage])

# Or extend defaults with additional mappings
loaded = load(
    data,
    additional_import_mappings={
        ("my_pkg", "MyClass"): ("my_pkg", "module", "MyClass"),
    },
)
~~~

## 参数 {#parameters}

- <span id="obj"></span>`obj: Any`：已解析的 Python 值。
- <span id="allowed_objects"></span>`allowed_objects: Iterable[AllowedObject] | Literal['all', 'core', 'messages'] | None`（默认 `None`）：允许反序列化的类。此版本省略该参数时使用 `'core'`，并发出提示，说明默认行为将在未来版本变更。

  - 显式传入类列表：只允许指定的 `Serializable` 子类。对于不可信的聊天消息数据，应只列出所需的消息类。
  - `'messages'`：仅允许目前支持的聊天消息类，例如 `AIMessage` 和 `HumanMessage`，不包含已被取代的旧版聊天和函数消息类。
  - `'core'`：根据[序列化映射](https://reference.langchain.com/python/langchain-core/load/mapping)仅允许实现位于 `langchain_core` 的类，包括消息、文档和提示模板。不适用于不可信数据。
  - `'all'`：允许序列化映射中的所有类，包括合作方的聊天模型与 LLM；也会使用它们的构造参数。不适用于不可信数据。
  - `[]`：不允许实例化任何类；遇到构造记录时会报错。
- <span id="secrets_map"></span>`secrets_map: dict[str, str] | None`（默认 `None`）：从密钥标识符到密钥值的映射。只应提供对象实际需要的密钥。找不到标识符时，仅在 `secrets_from_env=True` 的情况下查询环境变量。
- <span id="valid_namespaces"></span>`valid_namespaces: list[str] | None`（默认 `None`）：在默认信任的命名空间之外，额外允许导入的顶层命名空间。
- <span id="secrets_from_env"></span>`secrets_from_env: bool`（默认 `False`）：是否从环境变量读取密钥。开启后，不可信的序列化数据可能导致敏感环境变量泄露；仅在完全信任数据来源时考虑启用，其他情况应保持默认值 `False`。
- <span id="additional_import_mappings"></span>`additional_import_mappings: dict[tuple[str, ...], tuple[str, ...]] | None`（默认 `None`）：额外的命名空间映射，可以添加条目，也可以覆盖默认映射。使用默认允许名单或任何预设模式时，会将映射两端的类路径都加入允许名单；自定义映射仅应用于可信配置。
- <span id="ignore_unserializable_fields"></span>`ignore_unserializable_fields: bool`（默认 `False`）：是否忽略标记为 `not_implemented` 的不可序列化对象。启用后用 `None` 替代；否则抛出 `NotImplementedError`。
- <span id="init_validator"></span>`init_validator: InitValidator | None`（默认 `default_init_validator`）：实例化之前调用的可选校验函数。它接收 `(class_path, kwargs)`，分别表示类路径元组和构造函数的关键字参数。通过校验应返回 `None`，拒绝时应抛出异常。默认校验函数会阻止 Jinja2 模板。

## 返回值 {#returns}

`Any`：还原后的 LangChain 对象，或保留原容器结构的 Python 值。

## 异常 {#raises}

`ValueError`：构造记录的类不在允许名单中、类路径不被信任，或嵌套超过 200 层。
