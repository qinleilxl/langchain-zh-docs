---
title: NewClient
kind: function
source: https://reference.langchain.com/go/langsmith/NewClient
status: translated
qualifiedName: langsmith.NewClient
descriptionZh: 使用环境中的默认选项创建 LangSmith Go 客户端。
version: 0.32.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/client.go#L91
licenseSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE
---

使用环境中的默认选项创建 LangSmith 客户端。传入的选项在默认选项之后应用，客户端会将所有选项传给它创建的服务和发起的请求。

## 签名

```go
func NewClient(opts ...option.RequestOption) (r *Client)
```

## 参数

- `opts`（`...option.RequestOption`）：可传入零个或多个选项。默认选项会读取 `LANGSMITH_API_KEY`、`LANGSMITH_TENANT_ID`、`LANGSMITH_WORKSPACE_ID` 和 `LANGSMITH_ENDPOINT`。
- 若要核对配置的应用顺序，请参阅同一版本的 [`DefaultClientOptions`](https://reference.langchain.com/go/langsmith/DefaultClientOptions)。

## 返回值

`r *Client`：已创建并初始化各项服务的 [`Client`](https://reference.langchain.com/go/langsmith/Client) 指针。
