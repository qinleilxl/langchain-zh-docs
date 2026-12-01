---
title: "Update"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/DatasetService/Update"
status: "translated"
qualifiedName: "langsmith.DatasetService.Update"
descriptionZh: "更新指定数据集的属性。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/dataset.go#L88"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *DatasetService) Update(ctx context.Context, datasetID string, body DatasetUpdateParams, opts ...option.RequestOption) (res *DatasetUpdateResponse, err error)
```

## 说明

更新指定数据集的属性。

只修改请求中指定的字段；省略的字段保持原值。

设置 JSON Schema 或转换规则时，API 会按更新后的定义检查所有现有样例。如果任何样例不符合要求、数据集不是键值对类型，或者某条转换规则指向未定义 JSON Schema 的输入或输出，API 返回 HTTP 400，数据集不会发生变化。

`X-Updated-Examples-Count` 响应头记录通过 `patch_examples` 更新的样例数量。数据集不存在时返回 HTTP 404，新名称已被使用时返回 HTTP 409。

`patch_examples` 按样例 ID 指定更新，与数据集更新在同一事务中执行。仅当请求同时设置输入或输出 JSON Schema，或设置转换规则，且修改后至少仍有一个 JSON Schema 时，才应用这些样例更新；否则忽略。此处的附件操作不会生效。

设置元数据会整体替换原有 JSON 对象，不会合并键；发送空对象可清空元数据。设置转换规则也会整体替换原列表，且不会对现有样例应用新规则。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：请求上下文，可用于控制取消和截止时间。

### `datasetID` {#datasetID}

`string`：要更新的数据集 ID。

### `body` {#body}

[`DatasetUpdateParams`](https://reference.langchain.com/go/langsmith/DatasetUpdateParams)：要修改的字段，可包含名称、说明、基准实验、元数据、JSON Schema、转换规则及样例修补内容。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅用于本次请求的选项，应用在服务级选项之后。
