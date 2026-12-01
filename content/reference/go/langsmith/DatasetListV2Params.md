---
title: "DatasetListV2Params"
kind: "struct"
source: "https://reference.langchain.com/go/langsmith/DatasetListV2Params"
status: "translated"
qualifiedName: "langsmith.DatasetListV2Params"
descriptionZh: "定义通过 `DatasetService.ListV2` 和 `DatasetService.ListV2AutoPaging` 列出数据集时的筛选、排序和分页参数。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/dataset.go#L712"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
type DatasetListV2Params struct
```

## 说明

定义通过 `DatasetService.ListV2` 和 `DatasetService.ListV2AutoPaging` 列出数据集时的筛选、排序和分页参数。

首次请求时省略 `Cursor`。继续分页时，将上次响应的 `next_cursor` 作为 `Cursor`，筛选条件和排序保持不变。

在分页过程中，如果用于排序的字段值发生变化，同一数据集可能出现在两页中，也可能被跳过。需要稳定地遍历结果时，请按 `created_at` 排序。

## 字段

### `ID` {#member-ID-0}

[`param.Field[[]string]`](https://reference.langchain.com/go/langsmith/Field)：仅返回 UUID 在此列表中的数据集。在 URL 中可重复传入 `id` 以指定多个 ID。

### `Cursor` {#member-Cursor-1}

[`param.Field[string]`](https://reference.langchain.com/go/langsmith/Field)：上一页响应中的 `next_cursor`；查询第一页时省略。

### `DataType` {#member-DataType-2}

[`param.Field[[]DataType]`](https://reference.langchain.com/go/langsmith/Field)：仅返回指定类型的数据集。在 URL 中可重复传入 `data_type` 以指定多个类型。

### `Exclude` {#member-Exclude-3}

[`param.Field[[]DatasetListV2ParamsExclude]`](https://reference.langchain.com/go/langsmith/Field)：指定从每个结果中省去的字段。排除 `example_count` 时，API 返回 `null`，可缩短响应时间。

### `ExcludeCorrectionsDatasets` {#member-ExcludeCorrectionsDatasets-4}

[`param.Field[bool]`](https://reference.langchain.com/go/langsmith/Field)：排除用于存放评估器纠正数据的数据集。

### `Metadata` {#member-Metadata-5}

[`param.Field[string]`](https://reference.langchain.com/go/langsmith/Field)：以 JSON 对象字符串指定筛选条件。仅返回元数据包含该对象中所有键值对的数据集。

### `Name` {#member-Name-6}

[`param.Field[string]`](https://reference.langchain.com/go/langsmith/Field)：只返回名称与指定值完全一致的数据集。

### `NameContains` {#member-NameContains-7}

[`param.Field[string]`](https://reference.langchain.com/go/langsmith/Field)：只返回名称中包含指定文本的数据集，匹配时不区分大小写。

### `PageSize` {#member-PageSize-8}

[`param.Field[int64]`](https://reference.langchain.com/go/langsmith/Field)：每页最多返回的数据集数量。

### `SortBy` {#member-SortBy-9}

[`param.Field[SortByDatasetColumn]`](https://reference.langchain.com/go/langsmith/Field)：排序字段，可用值为 `name`、`created_at`、`last_session_start_time`、`example_count`、`session_count` 和 `modified_at`。`last_session_start_time` 是最近一次在该数据集上运行的实验的开始时间；该值缺失的数据集在升序和降序中均排在最后。

### `SortOrder` {#member-SortOrder-10}

[`param.Field[DatasetListV2ParamsSortOrder]`](https://reference.langchain.com/go/langsmith/Field)：排序方向，`asc` 为升序，`desc` 为降序。

### `TagValueID` {#member-TagValueID-11}

[`param.Field[[]string]`](https://reference.langchain.com/go/langsmith/Field)：仅返回同时具有这些资源标签值 ID 的数据集。

## 方法

### [`URLQuery`](https://reference.langchain.com/go/langsmith/DatasetListV2Params/URLQuery) {#member-URLQuery-0}

```go
func (r DatasetListV2Params) URLQuery() (v url.Values)
```

将 `DatasetListV2Params` 序列化为 `url.Values`。
