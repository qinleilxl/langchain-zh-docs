---
source: "https://reference.langchain.com/python/langsmith/client/Client/upsert_examples_multipart"
title: "upsert_examples_multipart"
kind: "method"
descriptionZh: "使用 multipart 请求新增或更新样例。"
qualifiedName: "langsmith.client.Client.upsert_examples_multipart"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L6614"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

使用 multipart 请求新增或更新样例。

> [!WARNING]
> 自 0.3.9 起弃用。请改用 [`Client.create_examples`](https://reference.langchain.com/python/langsmith/client/Client/create_examples)和[`Client.update_examples`](https://reference.langchain.com/python/langsmith/client/Client/update_examples)。上游文档曾注明计划在 0.4.0 移除此方法，但当前参考版本仍保留该方法。

## 签名 {#signature}

```python
upsert_examples_multipart(
    self,
    *,
    upserts: Optional[list[ls_schemas.ExampleUpsertWithAttachments]] = None,
    dangerously_allow_filesystem: bool = False,
) -> ls_schemas.UpsertExamplesResponse
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="upserts"></span>`upserts` | `Optional[list[ls_schemas.ExampleUpsertWithAttachments]]` | 否 | 要新增或更新的样例列表，可包含附件。默认值：`None`。 |
| <span id="dangerously_allow_filesystem"></span>`dangerously_allow_filesystem` | `bool` | 否 | 是否允许从本地文件系统读取并上传附件。默认值：`False`。 |

## 返回值 {#returns}

`ls_schemas.UpsertExamplesResponse`

LangSmith 返回的批量写入结果。
