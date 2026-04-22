import { useEffect } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { toast } from 'react-toastify'
import { FormField } from './form_field'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function RegistrationForm({ onSuccess }) {
  const {
    register,
    handleSubmit,
    reset,
    getValues,
    trigger,
    control,
    formState: { errors },
  } = useForm({
    mode: 'onTouched',
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirm_password: '',
    },
  })

  const passwordValue = useWatch({
    control,
    name: 'password',
  })

  useEffect(() => {
    if (getValues('confirm_password')) {
      trigger('confirm_password')
    }
  }, [getValues, passwordValue, trigger])

  const onSubmit = (data) => {
    onSuccess(data)
    toast.success('Регистрация выполнена успешно')
    reset()
  }

  return (
    <form className="register_form" onSubmit={handleSubmit(onSubmit)}>
      <div className="register_header">
        <h2 className="register_heading">Создать аккаунт</h2>
        <p className="register_text">
          Все поля обязательны. Email должен быть валидным, а пароли должны
          совпадать.
        </p>
      </div>

      <div className="register_grid">
        <FormField
          id="name"
          label="Имя"
          placeholder="Введите имя"
          autoComplete="name"
          register={register}
          error={errors.name}
          rules={{
            required: 'Введите имя',
          }}
        />

        <FormField
          id="email"
          label="Email"
          type="email"
          placeholder="example@mail.com"
          autoComplete="email"
          register={register}
          error={errors.email}
          rules={{
            required: 'Введите email',
            pattern: {
              value: emailPattern,
              message: 'Введите корректный email',
            },
          }}
        />

        <div className="register_field_wide">
          <FormField
            id="password"
            label="Пароль"
            type="password"
            placeholder="Минимум 6 символов"
            autoComplete="new-password"
            register={register}
            error={errors.password}
            rules={{
              required: 'Введите пароль',
              minLength: {
                value: 6,
                message: 'Пароль должен содержать минимум 6 символов',
              },
            }}
          />
        </div>

        <div className="register_field_wide">
          <FormField
            id="confirm_password"
            label="Подтверждение пароля"
            type="password"
            placeholder="Повторите пароль"
            autoComplete="new-password"
            register={register}
            error={errors.confirm_password}
            rules={{
              required: 'Подтвердите пароль',
              validate: (value) =>
                value === getValues('password') || 'Пароли должны совпадать',
            }}
          />
        </div>
      </div>

      <div className="register_actions">
        <p className="register_note">
          После отправки форма очищается автоматически.
        </p>
        <button className="register_button" type="submit">
          Зарегистрироваться
        </button>
      </div>
    </form>
  )
}
