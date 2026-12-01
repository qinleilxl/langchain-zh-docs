---
title: "DatasetNewParams"
kind: "struct"
source: "https://reference.langchain.com/go/langsmith/DatasetNewParams"
status: "translated"
qualifiedName: "langsmith.DatasetNewParams"
descriptionZh: "定义通过 `DatasetService.New` 创建数据集时的请求体。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/dataset.go#L518"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
type DatasetNewParams struct
```

## 说明

定义通过 `DatasetService.New` 创建数据集时的请求体。

`Name` 是必填字段。可同时提供数据集 ID、创建时间、类型、说明、资源标签值、样例的输入与输出 JSON Schema，以及转换规则。

## 字段

### `Name` {#member-Name-0}

[`param.Field[string]`](https://reference.langchain.com/go/langsmith/Field)：新数据集的名称，必填。

### `ID` {#member-ID-1}

[`param.Field[string]`](https://reference.langchain.com/go/langsmith/Field)：新数据集的 UUID。

### `CreatedAt` {#member-CreatedAt-2}

[`param.Field[time.Time]`](https://reference.langchain.com/go/langsmith/Field)：新数据集的创建时间。

### `DataType` {#member-DataType-3}

[`param.Field[DataType]`](https://reference.langchain.com/go/langsmith/Field)：新数据集的类型，可用值为 `kv`、`llm` 和 `chat`。

### `Description` {#member-Description-4}

[`param.Field[string]`](https://reference.langchain.com/go/langsmith/Field)：新数据集的说明。

### `ExternallyManaged` {#member-ExternallyManaged-5}

[`param.Field[bool]`](https://reference.langchain.com/go/langsmith/Field)：指定数据集是否由外部系统管理。

### `Extra` {#member-Extra-6}

[`param.Field[map[string]interface{}]`](https://reference.langchain.com/go/langsmith/Field)：随创建请求提交的附加数据，以 JSON 对象表示。

### `InputsSchemaDefinition` {#member-InputsSchemaDefinition-7}

[`param.Field[map[string]interface{}]`](https://reference.langchain.com/go/langsmith/Field)：样例输入所需遵循的 JSON Schema。

### `OutputsSchemaDefinition` {#member-OutputsSchemaDefinition-8}

[`param.Field[map[string]interface{}]`](https://reference.langchain.com/go/langsmith/Field)：样例输出所需遵循的 JSON Schema。

### `TagValueIDs` {#member-TagValueIDs-9}

[`param.Field[[]string]`](https://reference.langchain.com/go/langsmith/Field)：创建时关联的资源标签值 UUID 列表。

### `Transformations` {#member-Transformations-10}

[`param.Field[[]DatasetTransformationParam]`](https://reference.langchain.com/go/langsmith/Field)：应用于样例的转换规则，每条规则包含目标路径和转换类型。

## 方法

### [`MarshalJSON`](https://reference.langchain.com/go/langsmith/DatasetNewParams/MarshalJSON) {#member-MarshalJSON-0}

```go
func (r DatasetNewParams) MarshalJSON() (data []byte, err error)
```

将 `DatasetNewParams` 编码为 JSON。
