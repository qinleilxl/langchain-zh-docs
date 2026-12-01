---
title: utils/types
kind: module
source: https://reference.langchain.com/javascript/langchain-core/utils/types
descriptionZh: "输入和链数据的通用类型，以及兼容 Zod v3 与 v4 的模式检测、解析和转换工具。"
status: translated
qualifiedName: "@langchain/core/utils/types"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/types/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

解析函数分为两组：`interopParse` 和 `interopParseAsync` 直接返回解析结果，解析失败会抛错；`interopSafeParse` 和 `interopSafeParseAsync` 用结果对象区分成功和失败。四个函数都会拒绝无法识别的 Zod 模式。

公共类型以结构接口表示 Zod v3 和 v4，避免公开签名依赖某个具体的 Zod 类型实例。对象处理函数可读取或扩展字段、将字段设为可选，以及配置对未知键的处理。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/utils/types";
```

## 函数 {#functions}

### [`extendInteropZodObject`](https://reference.langchain.com/javascript/langchain-core/utils/types/extendInteropZodObject) {#member-extendInteropZodObject-0}

为 Zod 对象模式增加字段，支持 Zod v3 和 v4。

### [`getInteropZodDefaultGetter`](https://reference.langchain.com/javascript/langchain-core/utils/types/getInteropZodDefaultGetter) {#member-getInteropZodDefaultGetter-1}

取得返回 Zod v3 或 v4 模式默认值的函数。实现会先用模式解析 `undefined`，成功时返回一个函数，每次调用都给出该次解析的结果；若解析失败或模式无法识别，则返回 `undefined`。因此，没有显式默认值但接受 `undefined` 的模式也可能得到一个函数。

### [`getInteropZodObjectShape`](https://reference.langchain.com/javascript/langchain-core/utils/types/getInteropZodObjectShape) {#member-getInteropZodObjectShape-2}

读取 Zod v3 或 v4 对象模式的字段映射。

### [`getSchemaDescription`](https://reference.langchain.com/javascript/langchain-core/utils/types/getSchemaDescription) {#member-getSchemaDescription-3}

从 Zod v3、Zod v4、Standard Schema 或普通对象的模式定义中读取描述；没有描述时返回 `undefined`。

### [`interopParse`](https://reference.langchain.com/javascript/langchain-core/utils/types/interopParse) {#member-interopParse-4}

使用给定的 Zod v3 或 v4 模式解析输入并返回解析值。若解析失败或模式无法识别，则抛出错误。

### [`interopParseAsync`](https://reference.langchain.com/javascript/langchain-core/utils/types/interopParseAsync) {#member-interopParseAsync-5}

使用给定的 Zod v3 或 v4 模式异步解析输入并返回解析值。若解析失败或模式无法识别，则抛出错误。

### [`interopSafeParse`](https://reference.langchain.com/javascript/langchain-core/utils/types/interopSafeParse) {#member-interopSafeParse-6}

使用 Zod v3 或 v4 模式解析输入，通过结果对象报告成功或失败：成功时提供 `data`，失败时提供 `error`。若模式无法识别，则抛出错误。

### [`interopSafeParseAsync`](https://reference.langchain.com/javascript/langchain-core/utils/types/interopSafeParseAsync) {#member-interopSafeParseAsync-7}

使用 Zod v3 或 v4 模式异步解析输入，通过结果对象报告成功或失败：成功时提供 `data`，失败时提供 `error`。若模式无法识别，则抛出错误。

### [`interopZodObjectMakeFieldsOptional`](https://reference.langchain.com/javascript/langchain-core/utils/types/interopZodObjectMakeFieldsOptional) {#member-interopZodObjectMakeFieldsOptional-8}

返回修改后的对象模式，将满足谓词条件的字段设为可选。支持 Zod v3 和 v4，并保留原模式的版本。

### [`interopZodObjectPartial`](https://reference.langchain.com/javascript/langchain-core/utils/types/interopZodObjectPartial) {#member-interopZodObjectPartial-9}

返回所有字段均为可选的对象模式。支持 Zod v3 和 v4。

### [`interopZodObjectPassthrough`](https://reference.langchain.com/javascript/langchain-core/utils/types/interopZodObjectPassthrough) {#member-interopZodObjectPassthrough-10}

返回允许并保留未知键的对象模式，支持 Zod v3 和 v4。Zod v4 中，`recursive` 为 `true` 时还会递归处理嵌套对象和对象数组；Zod v3 仅处理当前对象。

### [`interopZodObjectStrict`](https://reference.langchain.com/javascript/langchain-core/utils/types/interopZodObjectStrict) {#member-interopZodObjectStrict-11}

返回拒绝未知键的对象模式，支持 Zod v3 和 v4。Zod v4 中，`recursive` 为 `true` 时还会递归处理嵌套对象和对象数组；Zod v3 仅处理当前对象。

### [`interopZodTransformInputSchema`](https://reference.langchain.com/javascript/langchain-core/utils/types/interopZodTransformInputSchema) {#member-interopZodTransformInputSchema-12}

提取 Zod v3 或 v4 转换模式的输入模式。上游摘要称非转换模式会返回 `undefined`，但当前实现保留非转换模式；Zod v4 中设置 `recursive: true` 时还会递归处理对象、数组、可选和可空模式中的内部模式。

### [`isInteropZodError`](https://reference.langchain.com/javascript/langchain-core/utils/types/isInteropZodError) {#member-isInteropZodError-13}

检查值是否为构造函数名称为 `ZodError` 或 `$ZodError` 的 `Error` 实例。

### [`isInteropZodLiteral`](https://reference.langchain.com/javascript/langchain-core/utils/types/isInteropZodLiteral) {#member-isInteropZodLiteral-14}

判断给定值是否为 `InteropZodLiteral`，即 Zod v3 或 v4 的字面量模式。

### [`isInteropZodObject`](https://reference.langchain.com/javascript/langchain-core/utils/types/isInteropZodObject) {#member-isInteropZodObject-15}

判断给定值是否为 `InteropZodObject`，即 Zod v3 或 v4 的对象模式。

### [`isInteropZodSchema`](https://reference.langchain.com/javascript/langchain-core/utils/types/isInteropZodSchema) {#member-isInteropZodSchema-16}

判断给定值是 Zod v3 或 v4 模式，还是普通对象等其他值。

### [`isShapelessZodSchema`](https://reference.langchain.com/javascript/langchain-core/utils/types/isShapelessZodSchema) {#member-isShapelessZodSchema-17}

判断 Zod 模式是否没有预先定义的对象字段。字符串、数字、布尔值和任意值模式都是常见例子；对象模式没有字段时也符合，记录模式因键是动态的而符合。非 Zod 模式返回 `false`。

### [`isSimpleStringZodSchema`](https://reference.langchain.com/javascript/langchain-core/utils/types/isSimpleStringZodSchema) {#member-isSimpleStringZodSchema-18}

判断模式是否为可映射到 `DynamicTool` 的基本字符串模式，对应类型约束 `InteropZodType<string | undefined>`。单独的 `z.string()` 表示无需额外输入校验的通用字符串工具；带有字符串校验的 `z.string().min(1)`、`z.string().email()` 仍返回 `true`。带默认值的 `z.string().default("value")`、使用回退值的 `z.string().catch("default")`、可选或可空字符串（如 `z.string().optional()`）、转换模式（如 `z.string().transform()` 和 `z.object().transform()`）、对象或记录模式（即使为空）及其他非字符串类型均返回 `false`。上游也将 `z.string().brand<"UserId">()` 列为反例；Zod v3 的品牌封装确实返回 `false`，但 Zod v4 的 `brand()` 不改变运行时模式，仍返回 `true`。

### [`isZodArrayV4`](https://reference.langchain.com/javascript/langchain-core/utils/types/isZodArrayV4) {#member-isZodArrayV4-19}

判断给定值是否为 Zod v4 数组模式（`_zod.def.type` 为 `"array"`）。

### [`isZodLiteralV3`](https://reference.langchain.com/javascript/langchain-core/utils/types/isZodLiteralV3) {#member-isZodLiteralV3-20}

判断给定值的 `_def.typeName` 是否为 `"ZodLiteral"`，用来识别 Zod v3 字面量模式。

### [`isZodLiteralV4`](https://reference.langchain.com/javascript/langchain-core/utils/types/isZodLiteralV4) {#member-isZodLiteralV4-21}

判断给定值是否为 Zod v4 字面量模式（`_zod.def.type` 为 `"literal"`）。

### [`isZodNullableV4`](https://reference.langchain.com/javascript/langchain-core/utils/types/isZodNullableV4) {#member-isZodNullableV4-22}

判断给定值是否为 Zod v4 可空模式（`_zod.def.type` 为 `"nullable"`）。

### [`isZodObjectV3`](https://reference.langchain.com/javascript/langchain-core/utils/types/isZodObjectV3) {#member-isZodObjectV3-23}

判断给定值的 `_def.typeName` 是否为 `"ZodObject"`，用来识别 Zod v3 对象模式。

### [`isZodObjectV4`](https://reference.langchain.com/javascript/langchain-core/utils/types/isZodObjectV4) {#member-isZodObjectV4-24}

判断给定值是否为 Zod v4 对象模式（`_zod.def.type` 为 `"object"`）。

### [`isZodOptionalV4`](https://reference.langchain.com/javascript/langchain-core/utils/types/isZodOptionalV4) {#member-isZodOptionalV4-25}

判断给定值是否为 Zod v4 可选模式（`_zod.def.type` 为 `"optional"`）。

### [`isZodSchema`](https://reference.langchain.com/javascript/langchain-core/utils/types/isZodSchema) {#member-isZodSchema-26}

为兼容旧代码保留的 Zod v3 模式检查。收到 Zod v4 模式时会发出警告并返回 `false`。

### [`isZodSchemaV3`](https://reference.langchain.com/javascript/langchain-core/utils/types/isZodSchemaV3) {#member-isZodSchemaV3-27}

判断输入是否具有 Zod v3 模式的结构：包含带 `typeName` 的 `_def`，且没有 `_zod`。

### [`isZodSchemaV4`](https://reference.langchain.com/javascript/langchain-core/utils/types/isZodSchemaV4) {#member-isZodSchemaV4-28}

判断输入是否具有 Zod v4 模式的结构：`_zod` 是包含 `def` 的对象。

## 接口 {#interfaces}

### [`InteropZodError`](https://reference.langchain.com/javascript/langchain-core/utils/types/InteropZodError) {#member-InteropZodError-0}

兼容的 Zod 错误结构，包含由 `InteropZodIssue` 组成的 `issues` 数组。

### [`InteropZodIssue`](https://reference.langchain.com/javascript/langchain-core/utils/types/InteropZodIssue) {#member-InteropZodIssue-1}

单条校验问题，包含错误消息、由字符串或数字组成的路径及其他可选字段。

### [`ZodV3EffectsLike`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodV3EffectsLike) {#member-ZodV3EffectsLike-2}

Zod v3 效果模式所需的结构，将 `_def.typeName` 限定为 `"ZodEffects"`，由 `_def.schema` 给出内部模式。

### [`ZodV3Like`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodV3Like) {#member-ZodV3Like-3}

Zod v3 模式的结构接口，描述输入类型、输出类型、模式定义以及同步和异步解析方法。

### [`ZodV3ObjectLike`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodV3ObjectLike) {#member-ZodV3ObjectLike-4}

Zod v3 对象模式的结构接口，包含字段映射及 `extend()`、`partial()`、`strict()`、`passthrough()` 方法。

### [`ZodV3TypeDef`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodV3TypeDef) {#member-ZodV3TypeDef-5}

Zod v3 模式定义的结构，可包含 `typeName`、`description` 及其他字段。

### [`ZodV4ArrayLike`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodV4ArrayLike) {#member-ZodV4ArrayLike-6}

Zod v4 数组模式的结构，定义类型为 `"array"`，并提供元素模式 `element`。

### [`ZodV4Internals`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodV4Internals) {#member-ZodV4Internals-7}

Zod v4 的内部结构，包含 `def`、`output`、`input`，也允许额外字段。

### [`ZodV4Like`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodV4Like) {#member-ZodV4Like-8}

Zod v4 模式的结构接口，通过 `_zod` 描述定义及输入、输出类型，可包含 `"~standard"`。

### [`ZodV4NullableLike`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodV4NullableLike) {#member-ZodV4NullableLike-9}

Zod v4 可空模式的结构，定义类型为 `"nullable"`，并提供内部模式 `innerType`。

### [`ZodV4ObjectLike`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodV4ObjectLike) {#member-ZodV4ObjectLike-10}

Zod v4 对象模式的结构，定义类型为 `"object"`，字段映射位于 `_zod.def.shape`。

### [`ZodV4OptionalLike`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodV4OptionalLike) {#member-ZodV4OptionalLike-11}

Zod v4 可选模式的结构，定义类型为 `"optional"`，并提供内部模式 `innerType`。

### [`ZodV4PipeLike`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodV4PipeLike) {#member-ZodV4PipeLike-12}

Zod v4 管道模式的结构，定义类型为 `"pipe"`，通过 `_zod.def.in` 提供输入模式。

## 类型别名 {#type-aliases}

### [`ChainValues`](https://reference.langchain.com/javascript/langchain-core/utils/types/ChainValues) {#member-ChainValues-0}

以字符串为键、值类型为 `any` 的链数据记录。

### [`InferInteropZodInput`](https://reference.langchain.com/javascript/langchain-core/utils/types/InferInteropZodInput) {#member-InferInteropZodInput-1}

从 Zod v3 或 v4 的结构类型推断输入类型，也可直接从 `_zod.input` 推断。无法推断时得到 `never`。

### [`InferInteropZodOutput`](https://reference.langchain.com/javascript/langchain-core/utils/types/InferInteropZodOutput) {#member-InferInteropZodOutput-2}

从 Zod v3 或 v4 的结构类型推断输出类型，也可直接从 `_zod.output` 推断。无法推断时得到 `never`。

### [`InputValues`](https://reference.langchain.com/javascript/langchain-core/utils/types/InputValues) {#member-InputValues-3}

输入值记录，键类型由泛型参数指定，默认为 `string`；值类型为 `any`。

### [`InteropZodDefault`](https://reference.langchain.com/javascript/langchain-core/utils/types/InteropZodDefault) {#member-InteropZodDefault-4}

按模式版本选择对应的 `ZodDefaultV3` 或 `ZodDefaultV4`；两种结构都不匹配时为 `never`。

### [`InteropZodLiteral`](https://reference.langchain.com/javascript/langchain-core/utils/types/InteropZodLiteral) {#member-InteropZodLiteral-5}

字面量检测使用的类型别名，其定义是 `ZodV3Like` 和 `ZodV4Like` 的联合。是否为字面量模式由运行时检测判定。

### [`InteropZodObject`](https://reference.langchain.com/javascript/langchain-core/utils/types/InteropZodObject) {#member-InteropZodObject-6}

Zod v3 和 v4 对象模式结构的联合类型。

### [`InteropZodObjectShape`](https://reference.langchain.com/javascript/langchain-core/utils/types/InteropZodObjectShape) {#member-InteropZodObjectShape-7}

提取 Zod 对象模式的字段映射：v3 读取 `shape`，v4 读取 `_zod.def.shape`。

### [`InteropZodOptional`](https://reference.langchain.com/javascript/langchain-core/utils/types/InteropZodOptional) {#member-InteropZodOptional-8}

按模式版本选择对应的 `ZodOptionalV3` 或 `ZodOptionalV4`；两种结构都不匹配时为 `never`。

### [`InteropZodType`](https://reference.langchain.com/javascript/langchain-core/utils/types/InteropZodType) {#member-InteropZodType-9}

Zod v3 和 v4 模式结构的联合类型，可指定输出类型和输入类型。

### [`Mutable`](https://reference.langchain.com/javascript/langchain-core/utils/types/Mutable) {#member-Mutable-10}

移除类型各属性的 `readonly` 修饰符，保留其属性类型。

### [`PartialValues`](https://reference.langchain.com/javascript/langchain-core/utils/types/PartialValues) {#member-PartialValues-11}

部分变量的记录，键类型默认为 `string`；值可为字符串，也可是同步返回字符串或返回 `Promise<string>` 的无参函数。

### [`StringWithAutocomplete`](https://reference.langchain.com/javascript/langchain-core/utils/types/StringWithAutocomplete) {#member-StringWithAutocomplete-12}

字符串类型：编辑器会给出预设值的自动补全建议，也接受其他字符串。

### [`ZodDefaultV3`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodDefaultV3) {#member-ZodDefaultV3-13}

用于表示 Zod v3 默认值模式的结构别名，保留被包装模式的输出类型。

### [`ZodDefaultV4`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodDefaultV4) {#member-ZodDefaultV4-14}

用于表示 Zod v4 默认值模式的结构别名，保留被包装模式的输出类型。

### [`ZodNullableV4`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodNullableV4) {#member-ZodNullableV4-15}

用于表示 Zod v4 可空模式的结构别名，将 `null` 加入被包装模式的输出类型。

### [`ZodObjectMain`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodObjectMain) {#member-ZodObjectMain-16}

`ZodV4ObjectLike` 的类型别名。

### [`ZodObjectV3`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodObjectV3) {#member-ZodObjectV3-17}

`ZodV3ObjectLike` 的类型别名。

### [`ZodObjectV4`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodObjectV4) {#member-ZodObjectV4-18}

`ZodV4ObjectLike` 的类型别名。

### [`ZodObjectV4Classic`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodObjectV4Classic) {#member-ZodObjectV4Classic-19}

`ZodV4ObjectLike` 的类型别名。

### [`ZodOptionalV3`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodOptionalV3) {#member-ZodOptionalV3-20}

用于表示 Zod v3 可选模式的结构别名，将 `undefined` 加入被包装模式的输出类型。

### [`ZodOptionalV4`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodOptionalV4) {#member-ZodOptionalV4-21}

用于表示 Zod v4 可选模式的结构别名，将 `undefined` 加入被包装模式的输出类型。

### [`ZodStringV3`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodStringV3) {#member-ZodStringV3-22}

Zod v3 字符串模式的结构别名，输入和输出类型均为 `string`。

### [`ZodStringV4`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodStringV4) {#member-ZodStringV4-23}

Zod v4 字符串模式的结构别名，输出类型为 `string`，输入类型为 `unknown`。
