---
source: https://reference.langchain.com/python/deepagents/backends/utils/update_file_data
title: update_file_data
kind: function
descriptionZh: 替换 FileData 的内容，保留原有创建时间戳。
qualifiedName: deepagents.backends.utils.update_file_data
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/utils.py#L538
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

替换 `FileData` 的内容，保留原有创建时间戳。

## 签名 {#signature}

```python
def update_file_data(file_data: FileData, content: str) -> FileData: ...
```

## 参数 {#parameters}

- <span id="file_data"></span>`file_data`：已有的 `FileData` 字典。
- <span id="content"></span>`content`：要保存的新文本。

## 返回值 {#returns}

返回更新后的 `FileData` 字典。
