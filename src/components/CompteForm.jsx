import React, { useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';

// Formulaire d'ajout d'un compte (POST /banque/comptes)
function CompteForm({ onAdded }) {
  const [compte, setCompte] = useState({ solde: '', dateCreation: '', type: 'COURANT' });
  const [message, setMessage] = useState(null);   // message de confirmation (au lieu d'un alert bloquant)

  const handleChange = (e) => {
    setCompte({ ...compte, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();                      // pas de rechargement de la page
    axios.post(`${API_BASE_URL}/comptes`, { ...compte, solde: parseFloat(compte.solde) })
      .then(response => {
        setMessage('Compte ajouté avec succès (id ' + response.data.id + ', HTTP ' + response.status + ')');
        setCompte({ solde: '', dateCreation: '', type: 'COURANT' });
        onAdded();                           // recharge la liste
      })
      .catch(error => { console.error(error); setMessage('Erreur : ' + error.message); });
  };

  return (
    <div className="container mt-4">
      <h2>Ajouter un Compte</h2>
      {message && <div className="alert alert-success py-2">{message}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Solde</label>
          <input type="number" step="0.01" name="solde" className="form-control"
                 value={compte.solde} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Date de Création</label>
          <input type="date" name="dateCreation" className="form-control"
                 value={compte.dateCreation} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Type</label>
          <select name="type" className="form-select" value={compte.type} onChange={handleChange}>
            <option value="COURANT">Courant</option>
            <option value="EPARGNE">Épargne</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary">Ajouter</button>
      </form>
    </div>
  );
}

export default CompteForm;
