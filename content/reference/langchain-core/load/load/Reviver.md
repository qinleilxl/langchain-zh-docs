---
title: "Reviver"
kind: "class"
descriptionZh: "从 JSON 反序列化记录还原 LangChain 对象的可调用对象。"
qualifiedName: "langchain_core.load.load.Reviver"
source: "https://reference.langchain.com/python/langchain-core/load/load/Reviver"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/load.py#L339"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从 JSON 反序列化记录还原 LangChain 对象的可调用对象。

它提供与 `json.loads()` 的 `object_hook` 相适配的接口；LangChain 的 `load()` 会遍历已解析的数据，逐个交给它处理。只会实例化允许名单中的类。直接使用时也应遵循[反序列化的安全要求](https://reference.langchain.com/python/langchain-core/load/load#threat-model)，不要对不可信数据启用 `'core'` 或 `'all'`。

## 签名 {#signature}

~~~python
Reviver(
    allowed_objects: Iterable[AllowedObject]
    | Literal["all", "core", "messages"]
    | None = None,
    secrets_map: dict[str, str] | None = None,
    valid_namespaces: list[str] | None = None,
    secrets_from_env: bool = False,
    additional_import_mappings: dict[tuple[str, ...], tuple[str, ...]]
    | None = None,
    *,
    ignore_unserializable_fields: bool = False,
    init_validator: InitValidator | None = default_init_validator,
) -> None
~~~

## 参数 {#parameters}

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

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(
    self,
    allowed_objects: Iterable[AllowedObject]
    | Literal["all", "core", "messages"]
    | None = None,
    secrets_map: dict[str, str] | None = None,
    valid_namespaces: list[str] | None = None,
    secrets_from_env: bool = False,  # noqa: FBT001,FBT002
    additional_import_mappings: dict[tuple[str, ...], tuple[str, ...]]
    | None = None,
    *,
    ignore_unserializable_fields: bool = False,
    init_validator: InitValidator | None = default_init_validator,
) -> None
~~~

## 属性 {#properties}

- <span id="member-secrets_from_env-0"></span>[`secrets_from_env`](https://reference.langchain.com/python/langchain-core/load/load/Reviver/secrets_from_env)：是否允许从环境变量读取密钥。
- <span id="member-secrets_map-1"></span>[`secrets_map`](https://reference.langchain.com/python/langchain-core/load/load/Reviver/secrets_map)：由调用者显式提供的密钥映射。
- <span id="member-valid_namespaces-2"></span>[`valid_namespaces`](https://reference.langchain.com/python/langchain-core/load/load/Reviver/valid_namespaces)：反序列化时允许的顶层命名空间。
- <span id="member-additional_import_mappings-3"></span>[`additional_import_mappings`](https://reference.langchain.com/python/langchain-core/load/load/Reviver/additional_import_mappings)：调用者提供的额外类路径映射。
- <span id="member-import_mappings-4"></span>[`import_mappings`](https://reference.langchain.com/python/langchain-core/load/load/Reviver/import_mappings)：还原对象时使用的类路径映射。
- <span id="member-allowed_class_paths-5"></span>[`allowed_class_paths`](https://reference.langchain.com/python/langchain-core/load/load/Reviver/allowed_class_paths)：允许实例化的类路径元组集合。
- <span id="member-ignore_unserializable_fields-6"></span>[`ignore_unserializable_fields`](https://reference.langchain.com/python/langchain-core/load/load/Reviver/ignore_unserializable_fields)：是否忽略不可序列化的占位记录。
- <span id="member-init_validator-7"></span>[`init_validator`](https://reference.langchain.com/python/langchain-core/load/load/Reviver/init_validator)：在实例化之前运行的可选校验回调。
