import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Cadastro.css';
import { buscaCep } from '../../services/viacep';

function Cadastro() {
    const [formData, setFormData] = useState({
        nome: '',
        email: '',
        cep: '',
        cidade: '',
        uf: '',
        bairro: '',
        logradouro: '',
        complemento: ''
    });

    const buscarEndereco = async (cep) => {
        try {
            const endereco = await buscaCep(cep);

            setFormData((prev) => ({
                ...prev,
                cidade: endereco.localidade || '',
                uf: endereco.uf || '',
                bairro: endereco.bairro || '',
                logradouro: endereco.logradouro || '',
                complemento: endereco.complemento || ''
            }));
        } catch (error) {
            setFormData((prev) => ({
                ...prev,
                cidade: '',
                uf: '',
                bairro: '',
                logradouro: '',
                complemento: ''
            }));
            console.error(error.message);
        }
    };

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((prev) => ({ ...prev, [name]: value }));

        if (name === 'cep' && value.replace(/\D/g, '').length === 8) {
            buscarEndereco(value);
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log(formData);
    };

    return (
        <main className='container cadastro'>
            <Link to="/" className='materia__voltar'>Voltar a capa</Link>
            <h1>Cadastro</h1>
            <p>Faça seu cadastro:</p>
            <form className='cadastro-form' onSubmit={handleSubmit}>
                <div className='form-group'>
                    <label htmlFor="nome">Nome:</label>
                    <input type="text" id="nome" name="nome" value={formData.nome} onChange={handleChange} required />
                </div>
                <div className='form-group'>
                    <label htmlFor="email">E-mail:</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className='form-group'>
                    <label htmlFor="cep">CEP:</label>
                    <input type="text" id="cep" name="cep" value={formData.cep} onChange={handleChange} maxLength={9} required />
                </div>
                <div className='form-group'>
                    <label htmlFor="cidade">Cidade:</label>
                    <input type="text" id="cidade" name="cidade" value={formData.cidade} onChange={handleChange} required />
                </div>
                <div className='form-group'>
                    <label htmlFor="uf">UF:</label>
                    <input type="text" id="uf" name="uf" value={formData.uf} onChange={handleChange} required />
                </div>
                <div className='form-group'>
                    <label htmlFor="bairro">Bairro:</label>
                    <input type="text" id="bairro" name="bairro" value={formData.bairro} onChange={handleChange} required />
                </div>
                <div className='form-group'>
                    <label htmlFor="logradouro">Endereço:</label>
                    <input type="text" id="logradouro" name="logradouro" value={formData.logradouro} onChange={handleChange} required />
                </div>
                <div className='form-group'>
                    <label htmlFor="complemento">Complemento:</label>
                    <input type="text" id="complemento" name="complemento" value={formData.complemento} onChange={handleChange} required />
                </div>
                <button type="submit" className='submit-btn'>Cadastrar</button>
            </form>
        </main>
    );
}

export default Cadastro