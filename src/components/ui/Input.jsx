
import './input.css'

const Input = ({ type, text, error, ...rest }) => (
  <div className='inputGroup'>
    {text && <label className='inputLabel'>{text}</label>}

    <input
      className={type === 'checkbox' ? 'checkInput' : 'formInput'}
      type={type}
      {...rest}
    />

    {error && <p className='inputError'>{error}</p>}
  </div>
)

export default Input
