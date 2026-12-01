---
title: "Clone"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/DatasetService/Clone"
status: "translated"
qualifiedName: "langsmith.DatasetService.Clone"
descriptionZh: "将样例从源数据集复制到已有的目标数据集。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/dataset.go#L120"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *DatasetService) Clone(ctx context.Context, body DatasetCloneParams, opts ...option.RequestOption) (res *[]DatasetCloneResponse, err error)
```

## 说明

将样例从源数据集复制到已有的目标数据集。

每个副本都会获得新的 ID，并保留源样例的输入、输出、元数据以及来源运行记录的 ID。启用 Blob 存储时，附件也会一同复制。对同一批样例执行两次复制会生成两批副本。

需要对源数据集和目标数据集均拥有 `datasets:clone` 权限。响应包含每个新样例的 ID、所属数据集 ID、创建时间、修改时间和来源运行记录 ID。

未指定样例 ID 时，如果找不到源数据集或目标数据集，API 可能返回空列表，而不是报错。

源数据集不变，目标数据集中的现有样例也会保留。默认复制源版本中的全部样例并保留其划分；可通过 `split` 给全部副本统一指定一个或多个划分。

指定了样例 ID 但没有复制到任何样例（例如 ID 均不匹配，或源数据集、目标数据集不存在）时，API 返回 HTTP 404。添加资源标签需要 `datasets:tag_on_create` 权限，最多可指定 100 个标签值 ID。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：请求上下文，可用于控制取消和截止时间。

### `body` {#body}

[`DatasetCloneParams`](https://reference.langchain.com/go/langsmith/DatasetCloneParams)：源数据集和目标数据集的 ID，以及可选的版本时间、样例 ID、划分和要关联的资源标签值 ID。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅用于本次请求的选项，应用在服务级选项之后。
