---
source: https://reference.langchain.com/python/deepagents/backends/utils/slice_read_response
title: slice_read_response
kind: function
descriptionZh: 截取文件数据指定行范围的原始内容。
qualifiedName: deepagents.backends.utils.slice_read_response
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/utils.py#L623
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

截取文件数据指定行范围的原始内容。

`ReadResult.file_data` 保存未经格式化的窗口，行号由下游中间件添加。两个边界先经 `normalize_read_bounds()` 处理，因此偏移量为负数时从首行读，负的行数上限按 0 处理。

## 签名 {#signature}

```python
def slice_read_response(
    file_data: FileData,
    offset: int,
    limit: int,
) -> ReadResult: ...
```

## 参数 {#parameters}

- <span id="file_data"></span>`file_data`：`FileData` 字典。
- <span id="offset"></span>`offset`：行偏移量，从 0 起算。
- <span id="limit"></span>`limit`：最多读取的行数。

## 返回值 {#returns}

返回 `ReadResult`，包含所截取的内容和分页元数据（`total_lines`、`start_line`、`end_line`、`next_offset`）。内容为空或纯空白，或归一化后的 `limit` 为 0 时，不设置分页字段。内容非空且 `limit` 为 0 的结果另外设置 `no_lines_requested`，便于中间件将未读取窗口与真正的空文件区分开。偏移量超出文件长度时设置 `error`。
