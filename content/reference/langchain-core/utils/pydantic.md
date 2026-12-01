---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/utils/pydantic"
title: "pydantic"
qualifiedName: "langchain_core.utils.pydantic"
descriptionZh: "提供创建模型、识别模型版本、读取字段、生成 JSON Schema 和验证数据的 Pydantic 工具。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/pydantic.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

提供创建模型、识别模型版本、读取字段、生成 JSON Schema 和验证数据的 Pydantic 工具。

## 属性 {#properties}

- <span id="member-PYDANTIC_VERSION-0"></span>[`PYDANTIC_VERSION`](https://reference.langchain.com/python/langchain-core/utils/pydantic/PYDANTIC_VERSION)：解析后的 Pydantic 版本对象，来源是 `pydantic.__version__`。
- <span id="member-PYDANTIC_MAJOR_VERSION-1"></span>[`PYDANTIC_MAJOR_VERSION`](https://reference.langchain.com/python/langchain-core/utils/pydantic/PYDANTIC_MAJOR_VERSION)：已安装的 Pydantic 的主版本号。
- <span id="member-PYDANTIC_MINOR_VERSION-2"></span>[`PYDANTIC_MINOR_VERSION`](https://reference.langchain.com/python/langchain-core/utils/pydantic/PYDANTIC_MINOR_VERSION)：已安装的 Pydantic 的次版本号。
- <span id="member-IS_PYDANTIC_V1-3"></span>[`IS_PYDANTIC_V1`](https://reference.langchain.com/python/langchain-core/utils/pydantic/IS_PYDANTIC_V1)：表示当前版本是否直接使用 Pydantic v1 的兼容标记；在此发行版中恒为 `False`。
- <span id="member-IS_PYDANTIC_V2-4"></span>[`IS_PYDANTIC_V2`](https://reference.langchain.com/python/langchain-core/utils/pydantic/IS_PYDANTIC_V2)：表示当前版本是否使用 Pydantic v2 的兼容标记；在此发行版中恒为 `True`。
- <span id="member-TBaseModel-5"></span>[`TBaseModel`](https://reference.langchain.com/python/langchain-core/utils/pydantic/TBaseModel)：以 `PydanticBaseModel` 为上界的类型变量。
- <span id="member-NO_DEFAULT-6"></span>[`NO_DEFAULT`](https://reference.langchain.com/python/langchain-core/utils/pydantic/NO_DEFAULT)：区分「未提供默认值」和「默认值为 `None`」的内部哨兵对象。

## 函数 {#functions}

- <span id="member-is_pydantic_v1_subclass-0"></span>[`is_pydantic_v1_subclass`](https://reference.langchain.com/python/langchain-core/utils/pydantic/is_pydantic_v1_subclass)：判断指定的类是否继承自 Pydantic v1 兼容层的 `BaseModel`。
- <span id="member-is_pydantic_v2_subclass-1"></span>[`is_pydantic_v2_subclass`](https://reference.langchain.com/python/langchain-core/utils/pydantic/is_pydantic_v2_subclass)：判断指定的类是否继承自 Pydantic v2 的 `BaseModel`。
- <span id="member-is_basemodel_subclass-2"></span>[`is_basemodel_subclass`](https://reference.langchain.com/python/langchain-core/utils/pydantic/is_basemodel_subclass)：判断指定的类是否继承自 Pydantic v2 或 v1 兼容层的 `BaseModel`。
- <span id="member-is_basemodel_instance-3"></span>[`is_basemodel_instance`](https://reference.langchain.com/python/langchain-core/utils/pydantic/is_basemodel_instance)：判断对象是否是 Pydantic v2 模型或 v1 兼容模型的实例。
- <span id="member-pre_init-4"></span>[`pre_init`](https://reference.langchain.com/python/langchain-core/utils/pydantic/pre_init)：将函数装饰为模型初始化前执行的验证器。
- <span id="member-get_fields-5"></span>[`get_fields`](https://reference.langchain.com/python/langchain-core/utils/pydantic/get_fields)：获取 Pydantic 模型的字段名及相应的字段对象。
- <span id="member-model_json_schema-6"></span>[`model_json_schema`](https://reference.langchain.com/python/langchain-core/utils/pydantic/model_json_schema)：返回 Pydantic 模型类的 JSON Schema，兼容 v1 和 v2 模型。
- <span id="member-model_validate-7"></span>[`model_validate`](https://reference.langchain.com/python/langchain-core/utils/pydantic/model_validate)：使用 Pydantic 模型类校验对象，兼容 v1 和 v2 模型。
- <span id="member-create_model-8"></span>[`create_model`](https://reference.langchain.com/python/langchain-core/utils/pydantic/create_model)：根据字段定义创建 Pydantic 模型；新代码应改用 `create_model_v2`。
- <span id="member-create_model_v2-9"></span>[`create_model_v2`](https://reference.langchain.com/python/langchain-core/utils/pydantic/create_model_v2)：根据给定的字段定义创建 Pydantic 模型。
- <span id="member-get_pydantic_major_version-10"></span>[`get_pydantic_major_version`](https://reference.langchain.com/python/langchain-core/utils/pydantic/get_pydantic_major_version)：获取 Pydantic 的主版本号；此函数已弃用。

## 类型别名 {#type-aliases}

- <span id="member-PydanticBaseModel-0"></span>[`PydanticBaseModel`](https://reference.langchain.com/python/langchain-core/utils/pydantic/PydanticBaseModel)：表示两类 Pydantic 模型实例的联合类型：v2 模型和 v1 兼容模型。
- <span id="member-TypeBaseModel-1"></span>[`TypeBaseModel`](https://reference.langchain.com/python/langchain-core/utils/pydantic/TypeBaseModel)：表示两类 Pydantic 模型类的联合类型：v2 模型类和 v1 兼容模型类。

## 内部生成器接口 {#schema-generator}

- [`_IgnoreUnserializable.handle_invalid_for_json_schema`](https://reference.langchain.com/python/langchain-core/utils/pydantic/_IgnoreUnserializable/handle_invalid_for_json_schema)：当 Pydantic 无法将某个核心模式转换为 JSON Schema 时，返回空模式。
