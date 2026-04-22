# AI Assistant Instructions

## Import Path Guidelines

**ALWAYS use absolute imports with `@` prefix instead of relative imports like `../` or `./`**

### Correct Imports:

```javascript
// ✅ CORRECT - Use @ prefix for absolute imports
import { Something } from "@/modules/moduleName/file";
import { Icon } from "@/assets/icons";
import { Component } from "@common/components";
import { Hook } from "@/modules/system/hooks/file";
```

### Incorrect Imports:

```javascript
// ❌ INCORRECT - Never use relative paths
import { Something } from "../../../modules/moduleName/file";
import { Icon } from "../../../../assets/icons";
import { Component } from "../../../common/components";
import { Hook } from "../../../../system/hooks/file";
```

### Standard Aliases:

- `@/` - Root of src directory (e.g., `@/modules/...`, `@/assets/...`)
- `@common/` or `@common/` - Common components directory (check project config)

### Why:

- Makes code more readable and maintainable
- Easier to move files around without breaking imports
- Prevents confusion with deep relative paths
- Aligns with modern JavaScript/TypeScript best practices

**Last Updated:** This file was created to track coding standards for AI assistants.
