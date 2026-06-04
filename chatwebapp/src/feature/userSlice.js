import { createSlice } from '@reduxjs/toolkit'

export const userSlice = createSlice({
  name: 'user',
  initialState: {
    name: '',
    room: ''
  },
  reducers: {
    setUser: (state, action) => {
      state.name = action.payload.name
      state.room = action.payload.room
    }
  }
})

export const { setUser } = userSlice.actions

export default userSlice.reducer