import { useState } from 'react'
import { ToastContainer } from 'react-toastify'
import { RegistrationForm } from './components/registration_form'
import { ResultCard } from './components/result_card'
import 'react-toastify/dist/ReactToastify.css'
import './App.css'

function App() {
  const [submittedUser, setSubmittedUser] = useState(null)

  return (
    <>
      <main className="page">
        <section className="page_shell">
          <div className="page_intro">
            <h1 className="page_title">Форма регистрации пользователя</h1>
            <p className="page_text">
              Заполните поля, проверьте ошибки и отправьте форму. После
              успешной отправки данные появятся ниже.
            </p>
          </div>

          <div className="page_content">
            <RegistrationForm onSuccess={setSubmittedUser} />
            <ResultCard submittedUser={submittedUser} />
          </div>
        </section>
      </main>

      <ToastContainer
        position="top-right"
        autoClose={2500}
        hideProgressBar={false}
        closeButton={false}
        newestOnTop
      />
    </>
  )
}

export default App
