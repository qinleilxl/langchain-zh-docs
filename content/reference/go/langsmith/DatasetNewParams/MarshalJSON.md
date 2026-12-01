---
title: "MarshalJSON"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/DatasetNewParams/MarshalJSON"
status: "translated"
qualifiedName: "langsmith.DatasetNewParams.MarshalJSON"
descriptionZh: "将 `DatasetNewParams` 编码为 JSON。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/dataset.go#L533"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r DatasetNewParams) MarshalJSON() (data []byte, err error)
```

## 说明

将 `DatasetNewParams` 编码为 JSON。

返回可用作创建数据集请求体的 JSON 字节；编码失败时返回错误。
