import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware((context, next) => {
  context.locals.role = context.cookies.get('ute_role')?.value ?? 'managerDesarrollo';
  context.locals.funcionarioId = Number(context.cookies.get('ute_funcionario_id')?.value ?? '1');
  context.locals.userName = decodeURIComponent(
    context.cookies.get('ute_user_name')?.value ?? 'Rossi%20V%C3%A1zquez%2C%20Franco',
  );
  return next();
});
