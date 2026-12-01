---
title: "UpdateMetadata"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/DatasetExampleService/UpdateMetadata"
status: "translated"
qualifiedName: "langsmith.DatasetExampleService.UpdateMetadata"
descriptionZh: "按指定顺序对同一数据集内的多个样例应用相同的元数据变更。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/datasetexample.go#L66"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *DatasetExampleService) UpdateMetadata(ctx context.Context, datasetID string, body DatasetExampleUpdateMetadataParams, opts ...option.RequestOption) (res *DatasetExampleUpdateMetadataResponse, err error)
```

## 说明

按指定顺序对同一数据集内的多个样例应用相同的元数据变更。

不属于该数据集或已删除的样例会被跳过。其余样例在同一次操作中一起更新；如果更新失败，这些样例均不会修改。

API 返回 HTTP 207，并按提交顺序为每个样例 ID 返回一条状态：成功更新时为 `UPDATED`，跳过时为 `NOT_FOUND`。未被操作指定的元数据键保留原值。

要将样例加入某个数据集划分，或从中移除，请针对 `dataset_split` 键使用 `ARRAY_ADD` 或 `ARRAY_REMOVE`。调用此方法需要更新数据集的权限。

最多可提交 10,000 个样例 ID 和 50 项操作，其中数组操作最多 10 项。

`SET` 替换指定键的值；`ARRAY_ADD` 和 `ARRAY_REMOVE` 分别向数组添加值和移除值。对缺失或不是数组的值执行数组操作时，通常从空数组开始；`dataset_split` 则以基础划分为起点。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：请求上下文，可用于控制取消和截止时间。

### `datasetID` {#datasetID}

`string`：待更新样例所属的数据集 ID。

### `body` {#body}

[`DatasetExampleUpdateMetadataParams`](https://reference.langchain.com/go/langsmith/DatasetExampleUpdateMetadataParams)：要更新的样例 ID 列表及按顺序执行的元数据操作。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅用于本次请求的选项，应用在服务级选项之后。
