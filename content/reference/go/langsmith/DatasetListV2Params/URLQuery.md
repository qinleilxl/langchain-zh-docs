---
title: "URLQuery"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/DatasetListV2Params/URLQuery"
status: "translated"
qualifiedName: "langsmith.DatasetListV2Params.URLQuery"
descriptionZh: "将 `DatasetListV2Params` 序列化为 `url.Values`。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/dataset.go#L746"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r DatasetListV2Params) URLQuery() (v url.Values)
```

## 说明

将 `DatasetListV2Params` 序列化为 `url.Values`。

该方法将筛选、排序和分页设置转换为 URL 查询参数。数组元素以相同参数名重复传递，序列化嵌套键时使用方括号表示法。
