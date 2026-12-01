---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/clone_public_dataset"
title: "clone_public_dataset"
qualifiedName: "langsmith.client.Client.clone_public_dataset"
descriptionZh: "将公开数据集复制到自己的 LangSmith 租户。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L6004"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

将公开数据集复制到自己的 LangSmith 租户。

此操作是幂等的。如果当前租户已存在同名数据集，不会再次复制，也不会覆盖它。

## 签名 {#signature}

```python
clone_public_dataset(
    self,
    token_or_url: str,
    *,
    source_api_url: Optional[str] = None,
    dataset_name: Optional[str] = None,
) -> ls_schemas.Dataset
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="token_or_url"></span>`token_or_url` | `str` | 是 | 要复制的公开数据集的共享令牌或链接。 |
| <span id="source_api_url"></span>`source_api_url` | `Optional[str]` | 否 | 托管源数据集的 LangSmith API 地址。未指定时，使用当前客户端的 API 地址作为默认值。默认值：`None`。 |
| <span id="dataset_name"></span>`dataset_name` | `Optional[str]` | 否 | 在当前租户中创建的数据集名称。未指定时，沿用公开数据集的名称。默认值：`None`。 |

## 返回值 {#returns}

`ls_schemas.Dataset`

复制后创建的数据集；如果已经有同名数据集，则返回该数据集。
