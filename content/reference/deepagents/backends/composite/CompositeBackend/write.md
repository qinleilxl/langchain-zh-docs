---
source: https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/write
title: write
kind: method
descriptionZh: 按路径选择后端，并交由该后端写入文件。
qualifiedName: deepagents.backends.composite.CompositeBackend.write
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/composite.py#L708
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

按路径选择后端，并交由该后端写入文件。

底层后端决定同名文件是否允许覆盖。

## 签名 {#signature}

```python
def write(
    self,
    file_path: str,
    content: str,
) -> WriteResult: ...
```

## 参数 {#parameters}

- <span id="file_path"></span>`file_path`：以 `/` 开头的绝对文件路径。
- <span id="content"></span>`content`：要写入的文本内容。

## 返回值 {#returns}

返回 `WriteResult`。成功时用 `path` 返回调用方传入的路径；失败时用 `error` 报告错误，例如底层不允许覆盖已有文件。
