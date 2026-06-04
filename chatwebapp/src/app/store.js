import { configureStore } from '@reduxjs/toolkit'
import messageReducer from '../feature/messageSlice'
import userReducer from '../feature/userSlice'

export default configureStore({
  reducer: {
    message: messageReducer,
    user: userReducer
  }
})