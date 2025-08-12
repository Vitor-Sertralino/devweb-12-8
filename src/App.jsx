import './styles.css'

import loginImage from './assets/login-img.svg'

function Formulario() {
  return (
    <>
      <form className='formulario'>
        <div className='formulario-img'>
          <img src={loginImage} alt="" srcSet=''/>
        </div>
        <label htmlFor="email">Email</label>
        <input type="email" id="" required/>

        <label htmlFor="password">Senha</label>
        <input type="password" id="" required/>

        <MyButton />
      </form>
    </>
  )
}

function MyButton() {
  return (
    <button className="botao">Cadastrar</button>
  )
}

function App() {

  return (
    <>
      <Formulario />
    </>
  )
}

export default App
