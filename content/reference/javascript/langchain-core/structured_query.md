---
title: structured_query
kind: module
source: https://reference.langchain.com/javascript/langchain-core/structured_query
descriptionZh: "结构化查询、比较和逻辑表达式，以及将它们转换为过滤器的工具。"
status: translated
qualifiedName: "@langchain/core/structured_query"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/structured_query/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

模型可以把自然语言转换为结构化查询，其中包含逻辑运算、字段比较和过滤条件。访问器及转换器帮助把这些表达式转换为不同检索后端能使用的过滤器。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/structured_query";
```

## 函数 {#functions}

### [`castValue`](https://reference.langchain.com/javascript/langchain-core/structured_query/castValue) {#member-castValue-0}

将可能以字符串或数字表示的值转换为实际适用的类型。模型可能会把整数或浮点数作为字符串返回，而很多向量数据库不接受以字符串表示的数字作为比较值，因此需要转换回数字。

### [`isBoolean`](https://reference.langchain.com/javascript/langchain-core/structured_query/isBoolean) {#member-isBoolean-1}

判断给定值是否为布尔值。

### [`isFilterEmpty`](https://reference.langchain.com/javascript/langchain-core/structured_query/isFilterEmpty) {#member-isFilterEmpty-2}

判断过滤器是否为空。过滤器可以是函数、对象、字符串或 `undefined`。

### [`isFloat`](https://reference.langchain.com/javascript/langchain-core/structured_query/isFloat) {#member-isFloat-3}

判断给定值是否为浮点数。

### [`isInt`](https://reference.langchain.com/javascript/langchain-core/structured_query/isInt) {#member-isInt-4}

判断给定值是否为整数。

### [`isObject`](https://reference.langchain.com/javascript/langchain-core/structured_query/isObject) {#member-isObject-5}

判断给定值是否为对象且不是数组。

### [`isString`](https://reference.langchain.com/javascript/langchain-core/structured_query/isString) {#member-isString-6}

判断给定值是否为无法解析为数字的字符串。

## 类 {#classes}

### [`BaseTranslator`](https://reference.langchain.com/javascript/langchain-core/structured_query/BaseTranslator) {#member-BaseTranslator-0}

供具体转换器继承的抽象基类，定义 `formatFunction` 和 `mergeFilters` 两个抽象方法。

### [`BasicTranslator`](https://reference.langchain.com/javascript/langchain-core/structured_query/BasicTranslator) {#member-BasicTranslator-1}

继承 `BaseTranslator`，实现其抽象方法。还声明 `VisitOperationOutput`、`VisitComparisonOutput` 和 `VisitStructuredQueryOutput` 类型，分别用于 `visitOperation`、`visitComparison` 和 `visitStructuredQuery` 的返回值。

### [`Comparison`](https://reference.langchain.com/javascript/langchain-core/structured_query/Comparison) {#member-Comparison-2}

表示比较条件的过滤指令，继承 `FilterDirective`。

### [`Expression`](https://reference.langchain.com/javascript/langchain-core/structured_query/Expression) {#member-Expression-3}

表示表达式的抽象基类。子类必须实现 `exprName` 属性和 `accept` 方法。

### [`FilterDirective`](https://reference.langchain.com/javascript/langchain-core/structured_query/FilterDirective) {#member-FilterDirective-4}

表示过滤指令的抽象类，继承 `Expression`。

### [`FunctionalTranslator`](https://reference.langchain.com/javascript/langchain-core/structured_query/FunctionalTranslator) {#member-FunctionalTranslator-5}

继承 `BaseTranslator`，将结构化查询转换为函数式过滤器。

### [`Operation`](https://reference.langchain.com/javascript/langchain-core/structured_query/Operation) {#member-Operation-6}

表示运算过滤指令，继承 `FilterDirective`。

### [`StructuredQuery`](https://reference.langchain.com/javascript/langchain-core/structured_query/StructuredQuery) {#member-StructuredQuery-7}

表示结构化查询表达式，继承 `Expression`。

### [`Visitor`](https://reference.langchain.com/javascript/langchain-core/structured_query/Visitor) {#member-Visitor-8}

访问表达式的抽象类。子类必须实现 `visitOperation`、`visitComparison` 和 `visitStructuredQuery` 方法。

## 类型别名 {#type-aliases}

### [`AND`](https://reference.langchain.com/javascript/langchain-core/structured_query/AND) {#member-AND-0}

逻辑「与」运算符。

### [`Comparator`](https://reference.langchain.com/javascript/langchain-core/structured_query/Comparator) {#member-Comparator-1}

比较运算符，可以是 `EQ`、`NE`、`LT`、`GT`、`LTE` 或 `GTE`。

### [`EQ`](https://reference.langchain.com/javascript/langchain-core/structured_query/EQ) {#member-EQ-2}

等于比较运算符。

### [`FunctionFilter`](https://reference.langchain.com/javascript/langchain-core/structured_query/FunctionFilter) {#member-FunctionFilter-3}

文档过滤函数的类型。接收一个 `Document`，返回布尔值。

### [`GT`](https://reference.langchain.com/javascript/langchain-core/structured_query/GT) {#member-GT-4}

大于比较运算符。

### [`GTE`](https://reference.langchain.com/javascript/langchain-core/structured_query/GTE) {#member-GTE-5}

大于等于比较运算符。

### [`LT`](https://reference.langchain.com/javascript/langchain-core/structured_query/LT) {#member-LT-6}

小于比较运算符。

### [`LTE`](https://reference.langchain.com/javascript/langchain-core/structured_query/LTE) {#member-LTE-7}

小于等于比较运算符。

### [`NE`](https://reference.langchain.com/javascript/langchain-core/structured_query/NE) {#member-NE-8}

不等于比较运算符。

### [`NOT`](https://reference.langchain.com/javascript/langchain-core/structured_query/NOT) {#member-NOT-9}

逻辑「非」运算符。

### [`Operator`](https://reference.langchain.com/javascript/langchain-core/structured_query/Operator) {#member-Operator-10}

逻辑运算符，可以是 `AND`、`OR` 或 `NOT`。

### [`OR`](https://reference.langchain.com/javascript/langchain-core/structured_query/OR) {#member-OR-11}

逻辑「或」运算符。

### [`TranslatorOpts`](https://reference.langchain.com/javascript/langchain-core/structured_query/TranslatorOpts) {#member-TranslatorOpts-12}

`BasicTranslator` 的选项对象，可指定允许的逻辑运算符和比较运算符。

### [`VisitorComparisonResult`](https://reference.langchain.com/javascript/langchain-core/structured_query/VisitorComparisonResult) {#member-VisitorComparisonResult-13}

访问比较表达式的结果。

### [`VisitorOperationResult`](https://reference.langchain.com/javascript/langchain-core/structured_query/VisitorOperationResult) {#member-VisitorOperationResult-14}

访问运算表达式的结果。

### [`VisitorResult`](https://reference.langchain.com/javascript/langchain-core/structured_query/VisitorResult) {#member-VisitorResult-15}

访问运算表达式或比较表达式的结果。

### [`VisitorStructuredQueryResult`](https://reference.langchain.com/javascript/langchain-core/structured_query/VisitorStructuredQueryResult) {#member-VisitorStructuredQueryResult-16}

访问结构化查询表达式的结果。

## 变量 {#variables}

### `Comparators` {#member-Comparators-0}

模块支持的比较运算符集合。

### `Operators` {#member-Operators-1}

模块支持的逻辑运算符集合。
