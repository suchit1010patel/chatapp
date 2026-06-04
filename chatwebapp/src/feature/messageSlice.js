import {createSlice} from '@reduxjs/toolkit'

/* msg format: { id: string, text: string, sender: string, timestamp: Date } */

export const messageSlice = createSlice({
    name: 'message',
    initialState: {
        messages: []
    },
    reducers: {
        addMessage: (state, action) => {
            state.messages.push(action.payload)
        },
        setMessages: (state, action) => {
            state.messages = action.payload
        }
    }
})

export const { addMessage, setMessages } = messageSlice.actions

export default messageSlice.reducer