---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/id/UUID
title: UUID
kind: class
descriptionZh: 支持较新版本布局的 UUID 对象，继承自标准库的 uuid.UUID。
qualifiedName: langgraph.checkpoint.base.id.UUID
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/id.py#L15
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

支持较新版本布局的 UUID 对象，继承自标准库的 `uuid.UUID`。

可以用十六进制字符串、字节、字段元组或 128 位整数构造。使用整数且指定版本时，此实现接受版本 6 到 8，并设置变体和版本位。

## 签名 {#signature}

```python
class UUID(uuid.UUID)
```

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    hex: str | None = None,
    bytes: bytes | None = None,
    bytes_le: bytes | None = None,
    fields: tuple[int, int, int, int, int, int] | None = None,
    int: int | None = None,
    version: int | None = None,
    *,
    is_safe: uuid.SafeUUID = uuid.SafeUUID.unknown,
) -> None
```

## 属性 {#properties}

- <span id="member-subsec-0"></span><span id="inherited-UUID-subsec-0"></span>[`subsec`](https://reference.langchain.com/python/langgraph.checkpoint/base/id/UUID/subsec)：从 UUID 整数的指定位置读出子秒字段。
- <span id="member-time-1"></span><span id="inherited-UUID-time-1"></span>[`time`](https://reference.langchain.com/python/langgraph.checkpoint/base/id/UUID/time)：按 UUID 版本解码时间字段。
