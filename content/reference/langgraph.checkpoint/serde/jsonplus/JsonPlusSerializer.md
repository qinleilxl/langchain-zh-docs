---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/JsonPlusSerializer
title: JsonPlusSerializer
kind: class
descriptionZh: 基于 ormsgpack 的序列化器，支持可选的备用序列化方式。
qualifiedName: langgraph.checkpoint.serde.jsonplus.JsonPlusSerializer
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/jsonplus.py#L104
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

基于 `ormsgpack` 的序列化器，支持可选的备用序列化方式。

> [!WARNING]
> 此序列化器设计用于 `BaseCheckpointSaver`，由 Pregel 循环调用。请勿用它处理不可信的 Python 对象。如果攻击者可以直接写入检查点数据库，反序列化时可能触发代码执行。
>
> 设置环境变量 `LANGGRAPH_STRICT_MSGPACK=true`，可将 MessagePack 反序列化限制在内置的安全类型允许名单内。也可以在构造时显式传入 `allowed_msgpack_modules`。

## 签名 {#signature}

```python
JsonPlusSerializer(
    *,
    pickle_fallback: bool = False,
    allowed_json_modules: Iterable[tuple[str, ...]] | Literal[True] | None = None,
    allowed_msgpack_modules: AllowedMsgpackModules | Literal[True] | None = _lg_msgpack._SENTINEL,
    __unpack_ext_hook__: Callable[[int, bytes], Any] | None = None,
)
```

## 继承关系 {#extends}

[`SerializerProtocol`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerProtocol)

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    *,
    pickle_fallback: bool = False,
    allowed_json_modules: Iterable[tuple[str, ...]] | Literal[True] | None = None,
    allowed_msgpack_modules: (
        AllowedMsgpackModules | Literal[True] | None
    ) = _lg_msgpack._SENTINEL,
    __unpack_ext_hook__: Callable[[int, bytes], Any] | None = None,
) -> None
```

- `pickle_fallback`：是否在 MessagePack 编码失败时改用 `pickle`，并允许读取 `pickle` 格式的数据。默认为 `False`。
- `allowed_json_modules`：为旧版 JSON 记录配置允许还原的 Python 类型。即使不指定，内置的安全类型仍可还原。
- `allowed_msgpack_modules`：为 MessagePack 配置允许还原的 Python 类型。省略时采用环境变量决定的默认设置。
- `__unpack_ext_hook__`：可选的自定义 MessagePack 扩展类型解码回调。

## 属性 {#properties}

- <span id="member-pickle_fallback-0"></span>[`pickle_fallback`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/JsonPlusSerializer/pickle_fallback)：是否允许在 MessagePack 无法编码时使用 `pickle`，以及读取已有的 `pickle` 格式记录。

## 方法 {#methods}

- <span id="member-with_msgpack_allowlist-0"></span>[`with_msgpack_allowlist()`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/JsonPlusSerializer/with_msgpack_allowlist)：将补充条目合并到 MessagePack 允许名单，并返回采用合并结果的序列化器。
- <span id="member-dumps_typed-1"></span>[`dumps_typed()`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/JsonPlusSerializer/dumps_typed)：序列化对象并返回格式标签和数据。
- <span id="member-loads_typed-2"></span>[`loads_typed()`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/JsonPlusSerializer/loads_typed)：根据格式标签将数据还原为对象。

## 相关文档 {#related-docs}

- [检查点保存器](https://docs.langchain.com/oss/python/langgraph/checkpointers)
