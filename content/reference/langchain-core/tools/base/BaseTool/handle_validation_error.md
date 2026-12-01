---
source: https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/handle_validation_error
title: handle_validation_error
kind: attribute
descriptionZh: 配置如何处理 Pydantic 输入校验异常。
qualifiedName: langchain_core.tools.base.BaseTool.handle_validation_error
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L543
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

设置如何处理抛出的 `ValidationError`。

## 签名 {#signature}

```python
handle_validation_error: bool | str | Callable[[ValidationError | ValidationErrorV1], str] | None = False
```

设为 `False` 或 `None` 时，校验异常会向上传播；设为 `True` 时，生成默认错误消息。也可提供固定错误文本，或提供接收该异常并返回错误文本的可调用对象。
