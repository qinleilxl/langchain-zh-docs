---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/utils/convert_to_secret_str"
title: "convert_to_secret_str"
qualifiedName: "langchain_core.utils.utils.convert_to_secret_str"
descriptionZh: "将字符串包装为 Pydantic 的秘密字符串，或保留传入的 SecretStr。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/utils.py#L313"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将字符串包装为 Pydantic 的秘密字符串，或保留传入的 SecretStr。

## 签名 {#signature}

~~~python
convert_to_secret_str(value: SecretStr | str) -> SecretStr
~~~

## 参数 {#parameters}

- <span id="value"></span>`value`（`SecretStr | str`）：普通字符串或已有的 `SecretStr` 对象。

## 返回值 {#returns}

`SecretStr`：已有对象原样返回，普通字符串则包装为新的秘密值对象。
