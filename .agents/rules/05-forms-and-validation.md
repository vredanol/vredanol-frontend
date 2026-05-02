# Работа с Формами и Валидацией

В проекте используется связка **React Hook Form (RHF)** + **Zod** для управления формами и валидацией данных.

## 1. Схемы валидации (Zod)

- **API Payload:** Если форма отправляет данные в API, схема валидации Zod (например, `loginSchema`) должна объявляться в файле `*.dto.ts` соответствующего метода API (например, `login.dto.ts`).
- Из этой схемы должны выводиться типы ввода формы и контракта API:
  ```typescript
  export const loginSchema = z.object({ ... });
  export type LoginInput = z.infer<typeof loginSchema>; // Для формы
  export type LoginRequest = z.infer<typeof loginSchema>; // Для API
  ```
- **Общие правила:** Для часто используемых полей (email, password) используй готовые общие схемы из `shared/lib/validation`. Например: `email: emailSchema`.

## 2. Инициализация формы (RHF)

- Используй `useForm` из `react-hook-form` вместе с `zodResolver`.
- Оборачивай саму форму в `<FormProvider {...methods}>`, чтобы контекст формы был доступен вложенным полям (так работают кастомные RHF-инпуты проекта).
- Всегда передавай `defaultValues` в `useForm`.

## 3. Использование RHF Компонентов

- Для полей формы используй **только** специальные компоненты-обертки из `shared/ui` с префиксом `rhf-` (например, `RHFInput`, `RHFAvatarPicker`, `RHFCheckbox`, `RHFSelectPopover`).
- Эти компоненты сами подхватывают контекст формы через `useFormContext` или используют `Controller` внутри. Тебе достаточно передать проп `name` и другие стандартные пропсы поля.
- Прокидывай в RHF-компонент дженерик типа формы для строгой типизации поля `name`: `<RHFInput<LoginInput> name="email" ... />`.

## Пример использования

Смотри примеры в кодовой базе: `src/features/auth/ui/login-form/login-form.tsx`.
