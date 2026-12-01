---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/encrypted/EncryptedSerializer
title: EncryptedSerializer
kind: class
descriptionZh: 利用加密协议对序列化后的字节进行加密，并在读取时解密。
qualifiedName: langgraph.checkpoint.serde.encrypted.EncryptedSerializer
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/encrypted.py#L8
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

利用加密协议对序列化后的字节进行加密，并在读取时解密。

写入时把加密算法名称追加到类型标签；读取已有的未加密记录时直接交给底层序列化器。

## 签名 {#signature}

```python
EncryptedSerializer(
    cipher: CipherProtocol,
    serde: SerializerProtocol = JsonPlusSerializer(),
)
```

## 继承关系 {#extends}

[`SerializerProtocol`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerProtocol)

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self, cipher: CipherProtocol, serde: SerializerProtocol = JsonPlusSerializer()
) -> None
```

- `cipher`：指定负责加密、解密的对象。
- `serde`：指定底层序列化器，默认为 `JsonPlusSerializer()`。

## 属性 {#properties}

- <span id="member-cipher-0"></span>[`cipher`](https://reference.langchain.com/python/langgraph.checkpoint/serde/encrypted/EncryptedSerializer/cipher)：负责加密和解密的 `CipherProtocol` 实例。
- <span id="member-serde-1"></span>[`serde`](https://reference.langchain.com/python/langgraph.checkpoint/serde/encrypted/EncryptedSerializer/serde)：在加密前序列化对象、在解密后还原对象的 `SerializerProtocol` 实例。

## 方法 {#methods}

- <span id="member-dumps_typed-0"></span>[`dumps_typed()`](https://reference.langchain.com/python/langgraph.checkpoint/serde/encrypted/EncryptedSerializer/dumps_typed)：先将对象序列化，再加密序列化字节。
- <span id="member-loads_typed-1"></span>[`loads_typed()`](https://reference.langchain.com/python/langgraph.checkpoint/serde/encrypted/EncryptedSerializer/loads_typed)：解密后反序列化数据；未加密的记录直接交给底层序列化器。
- <span id="member-from_pycryptodome_aes-2"></span>[`from_pycryptodome_aes()`](https://reference.langchain.com/python/langgraph.checkpoint/serde/encrypted/EncryptedSerializer/from_pycryptodome_aes)：通过 PyCryptodome 的 AES 实现创建 `EncryptedSerializer`。

## 相关文档 {#related-docs}

- [检查点保存器](https://docs.langchain.com/oss/python/langgraph/checkpointers)
