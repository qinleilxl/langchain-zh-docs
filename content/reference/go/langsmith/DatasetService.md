---
title: "DatasetService"
kind: "struct"
source: "https://reference.langchain.com/go/langsmith/DatasetService"
status: "translated"
qualifiedName: "langsmith.DatasetService"
descriptionZh: "提供访问 LangSmith 数据集 API 的方法和子服务。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/dataset.go#L32"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
type DatasetService struct
```

## 说明

提供访问 LangSmith 数据集 API 的方法和子服务。

可创建、查询、更新、删除、复制、导入和导出数据集，也可通过子服务访问样例、版本、运行记录、共享、对比实验及数据集划分。

与客户端不同，此服务不会自动读取环境变量。请使用 `NewDatasetService` 创建服务实例，无需直接构造该结构体。

## 字段

### `Options` {#member-Options-0}

[`[]option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：服务级请求选项，应用于此服务发出的每次请求。

### `Examples` {#member-Examples-1}

[`*DatasetExampleService`](https://reference.langchain.com/go/langsmith/DatasetExampleService)：用于软删除数据集样例或批量更新样例元数据的子服务。

### `Versions` {#member-Versions-2}

[`*DatasetVersionService`](https://reference.langchain.com/go/langsmith/DatasetVersionService)：用于列出数据集版本和比较版本差异的子服务。

### `Runs` {#member-Runs-3}

[`*DatasetRunService`](https://reference.langchain.com/go/langsmith/DatasetRunService)：用于访问数据集关联运行记录的子服务。

### `ExperimentRuns` {#member-ExperimentRuns-4}

[`*DatasetExperimentRunService`](https://reference.langchain.com/go/langsmith/DatasetExperimentRunService)：用于查询数据集样例及其对应实验运行记录的子服务。

### `Share` {#member-Share-5}

[`*DatasetShareService`](https://reference.langchain.com/go/langsmith/DatasetShareService)：用于管理数据集共享状态的子服务。

### `Comparative` {#member-Comparative-6}

[`*DatasetComparativeService`](https://reference.langchain.com/go/langsmith/DatasetComparativeService)：用于访问数据集对比实验的子服务。

### `Splits` {#member-Splits-7}

[`*DatasetSplitService`](https://reference.langchain.com/go/langsmith/DatasetSplitService)：用于管理数据集划分（split）的子服务。

## 方法

### [`New`](https://reference.langchain.com/go/langsmith/DatasetService/New) {#member-New-0}

```go
func (r *DatasetService) New(ctx context.Context, body DatasetNewParams, opts ...option.RequestOption) (res *Dataset, err error)
```

创建一个数据集。

### [`Get`](https://reference.langchain.com/go/langsmith/DatasetService/Get) {#member-Get-1}

```go
func (r *DatasetService) Get(ctx context.Context, datasetID string, opts ...option.RequestOption) (res *Dataset, err error)
```

按 ID 获取指定的数据集。

### [`Update`](https://reference.langchain.com/go/langsmith/DatasetService/Update) {#member-Update-2}

```go
func (r *DatasetService) Update(ctx context.Context, datasetID string, body DatasetUpdateParams, opts ...option.RequestOption) (res *DatasetUpdateResponse, err error)
```

更新指定数据集的属性。

### [`Delete`](https://reference.langchain.com/go/langsmith/DatasetService/Delete) {#member-Delete-3}

```go
func (r *DatasetService) Delete(ctx context.Context, datasetID string, opts ...option.RequestOption) (res *DatasetDeleteResponse, err error)
```

按 ID 删除指定的数据集。

### [`Clone`](https://reference.langchain.com/go/langsmith/DatasetService/Clone) {#member-Clone-4}

```go
func (r *DatasetService) Clone(ctx context.Context, body DatasetCloneParams, opts ...option.RequestOption) (res *[]DatasetCloneResponse, err error)
```

将样例从源数据集复制到已有的目标数据集。

### [`ListV1`](https://reference.langchain.com/go/langsmith/DatasetService/ListV1) {#member-ListV1-5}

```go
func (r *DatasetService) ListV1(ctx context.Context, query DatasetListV1Params, opts ...option.RequestOption) (res *pagination.OffsetPaginationTopLevelArray[Dataset], err error)
```

按查询条件和所有者列出数据集，返回一页结果。

### [`ListV1AutoPaging`](https://reference.langchain.com/go/langsmith/DatasetService/ListV1AutoPaging) {#member-ListV1AutoPaging-6}

```go
func (r *DatasetService) ListV1AutoPaging(ctx context.Context, query DatasetListV1Params, opts ...option.RequestOption) *pagination.OffsetPaginationTopLevelArrayAutoPager[Dataset]
```

按查询条件和所有者自动翻页遍历数据集。

### [`ListV2`](https://reference.langchain.com/go/langsmith/DatasetService/ListV2) {#member-ListV2-7}

```go
func (r *DatasetService) ListV2(ctx context.Context, query DatasetListV2Params, opts ...option.RequestOption) (res *pagination.ItemsCursorGetPagination[Dataset], err error)
```

按查询参数筛选和排序，返回工作区内一页数据集。

### [`ListV2AutoPaging`](https://reference.langchain.com/go/langsmith/DatasetService/ListV2AutoPaging) {#member-ListV2AutoPaging-8}

```go
func (r *DatasetService) ListV2AutoPaging(ctx context.Context, query DatasetListV2Params, opts ...option.RequestOption) *pagination.ItemsCursorGetPaginationAutoPager[Dataset]
```

自动翻页遍历工作区内符合筛选和排序条件的数据集。

### [`GetCsv`](https://reference.langchain.com/go/langsmith/DatasetService/GetCsv) {#member-GetCsv-9}

```go
func (r *DatasetService) GetCsv(ctx context.Context, datasetID string, query DatasetGetCsvParams, opts ...option.RequestOption) (res *DatasetGetCsvResponse, err error)
```

以 CSV 格式下载数据集。

### [`GetJSONL`](https://reference.langchain.com/go/langsmith/DatasetService/GetJSONL) {#member-GetJSONL-10}

```go
func (r *DatasetService) GetJSONL(ctx context.Context, datasetID string, query DatasetGetJSONLParams, opts ...option.RequestOption) (res *DatasetGetJSONLResponse, err error)
```

以 JSONL 格式下载数据集。

### [`GetOpenAI`](https://reference.langchain.com/go/langsmith/DatasetService/GetOpenAI) {#member-GetOpenAI-11}

```go
func (r *DatasetService) GetOpenAI(ctx context.Context, datasetID string, query DatasetGetOpenAIParams, opts ...option.RequestOption) (res *DatasetGetOpenAIResponse, err error)
```

以 OpenAI Evals JSONL 格式下载数据集。

### [`GetOpenAIFt`](https://reference.langchain.com/go/langsmith/DatasetService/GetOpenAIFt) {#member-GetOpenAIFt-12}

```go
func (r *DatasetService) GetOpenAIFt(ctx context.Context, datasetID string, query DatasetGetOpenAIFtParams, opts ...option.RequestOption) (res *DatasetGetOpenAIFtResponse, err error)
```

以适用于 OpenAI 微调的 JSONL 格式下载数据集。

### [`GetVersion`](https://reference.langchain.com/go/langsmith/DatasetService/GetVersion) {#member-GetVersion-13}

```go
func (r *DatasetService) GetVersion(ctx context.Context, datasetID string, query DatasetGetVersionParams, opts ...option.RequestOption) (res *DatasetVersion, err error)
```

按时间或确切的版本标签获取数据集版本。

### [`UpdateTags`](https://reference.langchain.com/go/langsmith/DatasetService/UpdateTags) {#member-UpdateTags-14}

```go
func (r *DatasetService) UpdateTags(ctx context.Context, datasetID string, body DatasetUpdateTagsParams, opts ...option.RequestOption) (res *DatasetVersion, err error)
```

设置数据集的版本标签，使其指向指定版本。

### [`Upload`](https://reference.langchain.com/go/langsmith/DatasetService/Upload) {#member-Upload-15}

```go
func (r *DatasetService) Upload(ctx context.Context, body DatasetUploadParams, opts ...option.RequestOption) (res *Dataset, err error)
```

上传 CSV 或 JSONL 文件并据此创建数据集。

### [`List`](https://reference.langchain.com/go/langsmith/DatasetService/List) {#member-List-16}

```go
func (r *DatasetService) List(ctx context.Context, body DatasetListParams, opts ...option.RequestOption) (res *pagination.OffsetPaginationTopLevelArray[Dataset], err error)
```

按查询条件和所有者列出数据集，返回一页结果。

### [`ListAutoPaging`](https://reference.langchain.com/go/langsmith/DatasetService/ListAutoPaging) {#member-ListAutoPaging-17}

```go
func (r *DatasetService) ListAutoPaging(ctx context.Context, body DatasetListParams, opts ...option.RequestOption) *pagination.OffsetPaginationTopLevelArrayAutoPager[Dataset]
```

按查询条件和所有者自动翻页遍历数据集。
