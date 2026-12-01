---
title: "GetVersion"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/DatasetService/GetVersion"
status: "translated"
qualifiedName: "langsmith.DatasetService.GetVersion"
descriptionZh: "按时间或确切的版本标签获取数据集版本。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/dataset.go#L232"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *DatasetService) GetVersion(ctx context.Context, datasetID string, query DatasetGetVersionParams, opts ...option.RequestOption) (res *DatasetVersion, err error)
```

## 说明

按时间或确切的版本标签获取数据集版本。

通过 `as_of` 指定时间，或通过 `tag` 指定要精确匹配的版本标签。成功时返回 `DatasetVersion`。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：请求上下文，可用于控制取消和截止时间。

### `datasetID` {#datasetID}

`string`：要查询版本的数据集 ID。

### `query` {#query}

[`DatasetGetVersionParams`](https://reference.langchain.com/go/langsmith/DatasetGetVersionParams)：用于查找版本的时间 `as_of` 或确切标签 `tag`。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅用于本次请求的选项，应用在服务级选项之后。
