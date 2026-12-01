---
title: New
kind: method
source: https://reference.langchain.com/go/langsmith/RunService/New
status: translated
qualifiedName: langsmith.RunService.New
descriptionZh: 将一条运行加入采集队列。
version: 0.32.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/run.go#L49
licenseSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE
---

将单条运行提交到采集队列。请求体必须是符合 Run 模式的 JSON 运行对象。

## 签名

```go
func (r *RunService) New(ctx context.Context, body RunNewParams, opts ...option.RequestOption) (res *RunNewResponse, err error)
```

## 参数

- `ctx`（`context.Context`）：请求上下文，用于取消请求和传递截止时间。
- `body`（`RunNewParams`）：要采集的运行对象，放在 `RunNewParams.RunIngest` 中。
- `opts`（`...option.RequestOption`）：可选的单次请求配置，在服务级选项之后应用。

## 请求

发送 `POST /api/v1/runs`。SDK 将 `RunNewParams.RunIngest` 直接编码为顶层 JSON 对象。

## 返回值

成功时返回 `*RunNewResponse`。请求失败时通过 `err` 返回错误。

所属服务：[`RunService`](https://reference.langchain.com/go/langsmith/RunService)。
