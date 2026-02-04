```
src/
├── app.module.ts
├── main.ts

├── config/                     // Global configuration layer
│   ├── env.helper.ts
│   ├── database.config.ts
│   ├── jwt.config.ts
│   └── index.ts

├── common/                     // Cross-cutting concerns
│   ├── guards/
│   │   └── jwt-auth.guard.ts   // GLOBAL guard
│   ├── decorators/
│   │   └── current-user.decorator.ts
│   ├── interceptors/
│   │   └── response.interceptor.ts
│   ├── filters/
│   │   └── http-exception.filter.ts
│   └── constants/
│       └── app.constants.ts

├── database/                   // TypeORM isolated
│   ├── database.module.ts
│   └── entities/
│       ├── user.entity.ts
│       ├── refresh-token.entity.ts
│       └── task.entity.ts

├── auth/                       // Auth = business logic
│   ├── auth.module.ts
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   ├── dto/
│   │   ├── login.dto.ts
│   │   └── signup.dto.ts
│   └── strategies/
│       └── jwt.strategy.ts

├── users/
│   ├── users.module.ts
│   ├── users.controller.ts
│   └── users.service.ts

├── tasks/
│   ├── tasks.module.ts
│   ├── tasks.controller.ts
│   └── tasks.service.ts

```


```js
.env

PORT=
DATABASE_URL=
JWT_SECRET=
JWT_REFRESH_SECRET=

```