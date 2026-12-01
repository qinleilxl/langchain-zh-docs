---
title: NewRunService
kind: function
source: https://reference.langchain.com/go/langsmith/NewRunService
status: translated
qualifiedName: langsmith.NewRunService
descriptionZh: 创建运行记录服务，并为该服务的请求配置通用选项。
version: 0.32.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/run.go#L39
licenseSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE
---

创建一个新的运行记录服务，将指定选项应用到它发出的每个请求。这些选项在父客户端的选项（如果有）之后应用，在单个请求的专用选项之前应用。

## 签名

```go
func NewRunService(opts ...option.RequestOption) (r *RunService)
```

## 参数

- `opts`（`...option.RequestOption`）：可传入零个或多个请求选项。

## 返回值

`r *RunService`：已创建的 [`RunService`](https://reference.langchain.com/go/langsmith/RunService) 指针，包含已初始化的 `Streaming` 和 `Share` 子服务。
