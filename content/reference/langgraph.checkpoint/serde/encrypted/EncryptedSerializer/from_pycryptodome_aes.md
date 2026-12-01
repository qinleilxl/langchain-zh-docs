---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/encrypted/EncryptedSerializer/from_pycryptodome_aes
title: from_pycryptodome_aes
kind: method
descriptionZh: 通过 PyCryptodome 的 AES 实现创建 EncryptedSerializer。
qualifiedName: langgraph.checkpoint.serde.encrypted.EncryptedSerializer.from_pycryptodome_aes
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/encrypted.py#L38
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

通过 PyCryptodome 的 AES 实现创建 `EncryptedSerializer`。

`serde` 是底层序列化器。额外的关键字参数会传给 `Crypto.Cipher.AES.new()`，其中 `key` 作为 AES 密钥单独传入。未传 `key` 时，从环境变量 `LANGGRAPH_AES_KEY` 读取密钥；编码后长度须为 16、24 或 32 字节。未指定 `mode` 时默认使用 `AES.MODE_EAX`。

未安装 PyCryptodome 时抛出 `ImportError`；缺少环境变量或环境变量的值长度无效时抛出 `ValueError`。

## 签名 {#signature}

```python
@classmethod
def from_pycryptodome_aes(
    cls, serde: SerializerProtocol = JsonPlusSerializer(), **kwargs: Any
) -> "EncryptedSerializer": ...
```
