import { useState, useEffect } from 'react';
import API from './utils/api';
import './CustomerList.css';

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Estados para búsqueda por código
  const [searchCode, setSearchCode] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [searchError, setSearchError] = useState('');
  
  // Estados para el formulario de ventas
  const [saleAmount, setSaleAmount] = useState('');
  const [customerId, setCustomerId] = useState('');
  const [saleMessage, setSaleMessage] = useState('');
  const [saleError, setSaleError] = useState('');

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const response = await API.get('/api/customers');
      setCustomers(response.data);
      setError(null);
    } catch (err) {
      console.error('Error al obtener clientes:', err);
      setError('Error al cargar los clientes. Por favor, intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setSearchError('');
    setSearchResult(null);

    if (!searchCode.trim()) {
      setSearchError('Por favor ingresa un código');
      return;
    }

    try {
      const response = await API.get(`/api/customers/search?code=${searchCode}`);
      setSearchResult(response.data);
      setSearchError('');
    } catch (err) {
      console.error('Error al buscar cliente:', err);
      setSearchError(err.response?.data?.message || 'Cliente no encontrado');
      setSearchResult(null);
    }
  };

  const clearSearch = () => {
    setSearchCode('');
    setSearchResult(null);
    setSearchError('');
  };

  const handleSaleSubmit = async (e) => {
    e.preventDefault();
    setSaleMessage('');
    setSaleError('');

    if (!saleAmount || !customerId) {
      setSaleError('Por favor completa todos los campos');
      return;
    }

    try {
      const response = await API.post('/api/sales', {
        amount: parseFloat(saleAmount),
        id_customer: parseInt(customerId)
      });
      
      setSaleMessage(response.data.message || '¡Venta registrada exitosamente!');
      setSaleAmount('');
      setCustomerId('');
    } catch (err) {
      console.error('Error al registrar venta:', err);
      setSaleError(err.response?.data?.message || 'Error al registrar la venta');
    }
  };

  if (loading) {
    return <div className="loading">Cargando clientes...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="customer-list-container">
      <h2>Lista de Clientes</h2>
      
      {/* Tabla de todos los clientes */}
      <table className="customer-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Dirección</th>
            <th>Teléfono</th>
            <th>Código</th>
          </tr>
        </thead>
        <tbody>
          {customers.length === 0 ? (
            <tr>
              <td colSpan="5" className="no-data">No hay clientes registrados</td>
            </tr>
          ) : (
            customers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.id}</td>
                <td>{customer.name}</td>
                <td>{customer.address}</td>
                <td>{customer.phone}</td>
                <td>{customer.code}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Formulario de registro de ventas */}
      <div className="sales-form-container">
        <h3>Registrar Nueva Venta</h3>
        <form onSubmit={handleSaleSubmit} className="sales-form">
          <div className="form-group">
            <label htmlFor="amount">Monto:</label>
            <input
              type="number"
              id="amount"
              step="0.01"
              min="0"
              value={saleAmount}
              onChange={(e) => setSaleAmount(e.target.value)}
              placeholder="$ 0.00"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="customer">ID del Cliente:</label>
            <input
              type="number"
              id="customer"
              min="1"
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              placeholder="Ingrese el ID del cliente"
              required
            />
          </div>

          <button type="submit" className="submit-btn">Registrar Venta</button>

          {saleMessage && <div className="success-message">{saleMessage}</div>}
          {saleError && <div className="error-message">{saleError}</div>}
        </form>
      </div>

      {/* Formulario de búsqueda por código */}
      <div className="search-container">
        <h3>Buscar Cliente por Código</h3>
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            value={searchCode}
            onChange={(e) => setSearchCode(e.target.value)}
            placeholder="Buscar por código (ej: CUST001)"
            className="search-input"
          />
          <button type="submit" className="search-btn">Buscar</button>
          {searchResult && (
            <button type="button" onClick={clearSearch} className="clear-btn">
              Limpiar
            </button>
          )}
        </form>
        {searchError && <div className="search-error">{searchError}</div>}
        
        {/* Resultado de búsqueda */}
        {searchResult && (
          <div className="search-result">
            <h4>Resultado:</h4>
            <table className="customer-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Dirección</th>
                  <th>Teléfono</th>
                  <th>Código</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{searchResult.id}</td>
                  <td>{searchResult.name}</td>
                  <td>{searchResult.address}</td>
                  <td>{searchResult.phone}</td>
                  <td>{searchResult.code}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerList;
