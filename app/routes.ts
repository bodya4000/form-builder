import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  index('routes/home.tsx'),
  route('login', 'routes/login.tsx'),
  route('register', 'routes/register.tsx'),
  route('logout', 'routes/logout.tsx'),
  route('admin/forms', 'routes/admin.forms._index.tsx'),
  route('admin/forms/new', 'routes/admin.forms.new.tsx'),
  route('admin/forms/:id', 'routes/admin.forms.$id.tsx'),
  route('api/ai/meta', 'routes/api.ai.meta.ts'),
  route('api/ai/form', 'routes/api.ai.form.ts'),
] satisfies RouteConfig;
