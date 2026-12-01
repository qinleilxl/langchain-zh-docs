---
title: "DatasetVersion"
kind: "struct"
source: "https://reference.langchain.com/go/langsmith/DatasetVersion"
status: "translated"
qualifiedName: "langsmith.DatasetVersion"
descriptionZh: "表示 LangSmith 数据集的一个版本。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/dataset.go#L424"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
type DatasetVersion struct
```

## 说明

表示 LangSmith 数据集的一个版本。

该结构体记录版本对应的时间和指向此版本的标签。获取指定版本、列出版本或设置版本标签时，响应中会使用这一结构。

## 字段

### `AsOf` {#member-AsOf-0}

`time.Time`：版本对应的时间戳，JSON 字段为 `as_of`。

### `Tags` {#member-Tags-1}

`[]string`：指向该版本的标签列表，可能为 `null`。

### `JSON` {#member-JSON-2}

`datasetVersionJSON`：SDK 保留的 JSON 解码元数据；可通过 `RawJSON()` 读取原始 JSON。

## 方法

### [`UnmarshalJSON`](https://reference.langchain.com/go/langsmith/DatasetVersion/UnmarshalJSON) {#member-UnmarshalJSON-0}

```go
func (r *DatasetVersion) UnmarshalJSON(data []byte) (err error)
```

将 JSON 字节解码为 `DatasetVersion`。
