---
title: "UpdateTags"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/DatasetService/UpdateTags"
status: "translated"
qualifiedName: "langsmith.DatasetService.UpdateTags"
descriptionZh: "设置数据集的版本标签，使其指向指定版本。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/dataset.go#L249"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *DatasetService) UpdateTags(ctx context.Context, datasetID string, body DatasetUpdateTagsParams, opts ...option.RequestOption) (res *DatasetVersion, err error)
```

## 说明

设置数据集的版本标签，使其指向指定版本。

此方法将 `tag` 指向 `as_of` 指定的版本。标签不存在时创建；已有同名标签时移动到该版本。其他标签不受影响。

需要更新数据集的权限。成功时返回版本时间及该版本的全部标签。如果将保留名称 `latest` 用作要设置的标签，API 返回 HTTP 400；找不到数据集或 `as_of` 引用的标签时返回 HTTP 404。

`as_of` 可以是 ISO 8601 时间戳，也可以是现有标签名。将 `latest` 用作 `as_of` 时，它指向最近一次样例修改；数据集没有样例时返回 HTTP 404。

API 不会校验时间戳是否与历史版本完全对应。标签覆盖所指定时间及之前的样例修改；若指定未来时间，在该时间到来前产生的新修改也会纳入。若需要日后按标签精确查到版本，请使用已有版本的确切时间；标签时间与任何版本都不匹配时，按标签查询会返回 HTTP 404。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：请求上下文，可用于控制取消和截止时间。

### `datasetID` {#datasetID}

`string`：要设置版本标签的数据集 ID。

### `body` {#body}

[`DatasetUpdateTagsParams`](https://reference.langchain.com/go/langsmith/DatasetUpdateTagsParams)：必填的目标版本 `as_of` 和要设置的标签名称 `tag`。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅用于本次请求的选项，应用在服务级选项之后。
