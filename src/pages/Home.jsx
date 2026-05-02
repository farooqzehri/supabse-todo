import React, { useEffect } from 'react'
import { supabase } from '../config/supabase'
import { Link, useNavigate } from 'react-router-dom'


function Home() {
    const navigate = useNavigate()
    useEffect( () => {
        const getCurrentUser = async () => {
            const {data , error} = await supabase.auth.getUser()
            if (error) {
                console.log(error.message);
                navigate('/login')
                return                
            }
            console.log("user-data :" , data.user);
            
        }
        getCurrentUser()
    } , [])

    const logout = async () => {
        await supabase.auth.signOut()
        navigate('/login')
    }
  return (
    <>
    <button onClick={logout}>logout</button>
    <Link to={'/about'}>about</Link>
    <Link to={'/todo'}>Todo</Link>
    <h2>Hello World.</h2>
    </>
  )
}

export default Home