---
title: "UnmarshalJSON"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/DatasetVersion/UnmarshalJSON"
status: "translated"
qualifiedName: "langsmith.DatasetVersion.UnmarshalJSON"
descriptionZh: "将 JSON 字节解码为 `DatasetVersion`。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/dataset.go#L438"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *DatasetVersion) UnmarshalJSON(data []byte) (err error)
```

## 说明

将 JSON 字节解码为 `DatasetVersion`。

此方法将输入解析到接收者指向的数据集版本结构体中；解码失败时返回错误。SDK 同时保留原始 JSON 和字段解码元数据，可通过结构体的 `JSON` 字段访问。

## 参数 {#parameters}

### `data` {#data}

`[]byte`：要解码的 JSON 字节。
