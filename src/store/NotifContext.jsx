import { createContext, useContext } from 'react'

const NotifContext = createContext({ pushNotif: () => {} })
export default NotifContext
export const useNotif = () => useContext(NotifContext)
