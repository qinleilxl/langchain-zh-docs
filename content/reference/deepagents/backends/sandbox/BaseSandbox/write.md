---
source: https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/write
title: write
kind: method
descriptionZh: 向沙箱中的文件写入 UTF-8 文本。
qualifiedName: deepagents.backends.sandbox.BaseSandbox.write
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/sandbox.py#L1784
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

向沙箱中的文件写入 UTF-8 文本。文件不存在时创建，已经存在时覆盖；实现会先在沙箱中检查并准备父目录，再通过 `upload_files()` 传输数据。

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
- <span id="content"></span>`content`：要写入的 UTF-8 文本。

## 返回值 {#returns}

返回 `WriteResult`。成功时提供 `path`，失败时提供 `error`。
