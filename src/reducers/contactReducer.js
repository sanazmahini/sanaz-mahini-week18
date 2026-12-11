import {
  ADD_CONTACT,
  DELETE_CONTACT,
  EDIT_CONTACT,
  DELETE_SELECTED
} from '../actions/contactActions'

const contactReducer = (state, action) => {

  switch (action.type) {
    case ADD_CONTACT:
      return [...state, action.payload]

    case DELETE_CONTACT:
      return state.filter(item => item.id !== action.payload)

    case EDIT_CONTACT:
      return state.map(item =>
        item.id === action.payload.id ? action.payload : item
      )

    case DELETE_SELECTED:
      return state.filter(
        item => !action.payload.includes(item.id)
      )

    default:
      return state
  }
}

export default contactReducer