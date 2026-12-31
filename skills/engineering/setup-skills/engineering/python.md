# Python

How the principles in [codebase-design.md](./codebase-design.md) apply in Python.

- Use `Protocol` for Module interfaces, seams, dependency contracts, and policy/business-rule variation points; a callable `Protocol` can let plain functions satisfy the interface without forcing class-shaped implementations.
- Use `dataclass` for simple internal data/config, `pydantic.BaseModel` at validation or serialization boundaries, and `TypedDict` for plain JSON-like dict shapes when validation is not the point.
- Important Python interfaces should live in typed code with docstrings close to the seam, written so they can be rendered by MKDocs/mkdocstrings where practical.
