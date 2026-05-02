import React, { useEffect } from 'react'
import { supabase } from '../config/supabase'

function Home() {
    useEffect( () => {
        const getCurrentUser = async () => {
            const {data , error} = await supabase.auth.getUser()
            
        }
    })
  return (
    <>
    <h2>Hello World.</h2>
    </>
  )
}

export default Home