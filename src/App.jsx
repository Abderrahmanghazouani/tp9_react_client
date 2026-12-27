import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import API_BASE_URL from './config';
import CompteList from './components/CompteList';
import CompteForm from './components/CompteForm';

function App() {
  const [comptes, setComptes] = useState([]);

  // GET /banque/comptes (en JSON) -> etat "comptes"
  const loadComptes = useCallback(() => {
    axios.get(`${API_BASE_URL}/comptes`, { headers: { Accept: 'application/json' } })
      .then(response => setComptes(response.data))
      .catch(error => console.error(error));
  }, []);

  useEffect(() => { loadComptes(); }, [loadComptes]);   // au montage du composant

  const deleteCompte = (id) => {
    axios.delete(`${API_BASE_URL}/comptes/${id}`).then(loadComptes);
  };

  return (
    <div>
      <nav className="navbar navbar-dark bg-primary">
        <div className="container"><span className="navbar-brand">Banque – Client React (TP9)</span></div>
      </nav>
      <CompteForm onAdded={loadComptes} />
      <CompteList comptes={comptes} onDelete={deleteCompte} />
    </div>
  );
}

export default App;
