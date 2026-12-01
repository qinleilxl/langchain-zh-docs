---
source: https://reference.langchain.com/python/deepagents/backends/utils/file_data_to_string
title: file_data_to_string
kind: function
descriptionZh: 将持久化文件数据中的当前格式或旧格式内容转换为单个字符串。
qualifiedName: deepagents.backends.utils.file_data_to_string
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/utils.py#L498
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

将持久化文件数据中的当前格式或旧格式内容转换为单个字符串。

## 签名 {#signature}

```python
def file_data_to_string(file_data: FileData) -> str: ...
```

## 参数 {#parameters}

- <span id="file_data"></span>`file_data`：文件数据。其内容可以是字符串，也可以是旧版存储的字符串列表。

## 返回值 {#returns}

以一个字符串返回内容。旧版列表的各项以换行符连接。

## 异常 {#raises}

`TypeError`：内容既不是字符串，也不是旧格式的字符串列表。
