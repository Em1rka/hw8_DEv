const fieldLabels = {
  name: 'Имя',
  email: 'Email',
  password: 'Пароль',
  confirm_password: 'Подтверждение пароля',
}

export function ResultCard({ submittedUser }) {
  return (
    <aside className="result_card">
      <div>
        <span
          className={
            submittedUser ? 'result_status' : 'result_status result_status_wait'
          }
        >
          {submittedUser ? 'success' : 'waiting'}
        </span>

        <h2 className="result_title">Результат отправки</h2>
        <p className="result_text">
          Здесь будут показаны данные после успешной регистрации.
        </p>
      </div>

      {submittedUser ? (
        <dl className="result_list">
          {Object.entries(submittedUser).map(([key, value]) => (
            <div className="result_row" key={key}>
              <dt className="result_label">{fieldLabels[key]}</dt>
              <dd className="result_value">{value}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="result_empty">
          Форма еще не отправлена. Заполните поля и нажмите кнопку.
        </p>
      )}
    </aside>
  )
}
