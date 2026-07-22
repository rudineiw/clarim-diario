import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header/Header'
import Home from './pages/Home/Home'
import Materia from './pages/Materia/Materia'
import Cadastro from './pages/Cadastro/Cadastro'
import Login from './pages/Login/Login'
import RotaProtegida from './components/RotaProtegida'
import Painel from './pages/Painel/Painel'
import './App.css'
import Footer from './components/Footer/Footer'

function App() {
    const [tema, setTema] = useState(() => {
    if (typeof window !== 'undefined') {
        const temaSalvo = localStorage.getItem('tema')

        if (temaSalvo === 'light' || temaSalvo === 'dark') {
            return temaSalvo
        }

        if (window.matchMedia) {
            return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
        }
    }

    return 'light'
    })
  

    function alterarTema () {
        setTema(t => (t === 'light' ? 'dark' : 'light'))
    }

    useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const atualizarTemaDoSistema = (event) => {
        setTema(event.matches ? 'dark' : 'light')
    }

    mediaQuery.addEventListener('change', atualizarTemaDoSistema)

    return () => {
        mediaQuery.removeEventListener('change', atualizarTemaDoSistema)
    }
    }, [])

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', tema)
        localStorage.setItem('tema', tema)
    }, [tema])

    return (
    <>
        <Header tema={tema} aoAlternarTema={alterarTema} />
        
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/materia/:id" element={<Materia />} />
            <Route path="/cadastro" element={<Cadastro />} />
            <Route path="/login" element={<Login />} /> 
            <Route path="/painel" element={
                <RotaProtegida>
                    <Painel />
                </RotaProtegida>
            } />
        </Routes>
        
        <Footer />
    </>
    )
}

export default App