import { useState, useEffect } from 'react';
import API from './utils/api';
import './SalesReport.css';

const SalesReport = () => {
  const [report, setReport] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {
      setLoading(true);
      const response = await API.get('/api/sales/report');
      setReport(response.data);
      setError(null);
    } catch (err) {
      console.error('Error al obtener reporte:', err);
      setError('Error al cargar el reporte. Por favor, intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const formatAmount = (amount) => {
    return `$${parseFloat(amount).toFixed(2)}`;
  };

  if (loading) {
    return <div className="loading">Cargando reporte...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="sales-report-container">
      <h2>Reporte de Ventas por Cliente</h2>
      <table className="report-table">
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Total Ventas</th>
          </tr>
        </thead>
        <tbody>
          {report.length === 0 ? (
            <tr>
              <td colSpan="2" className="no-data">No hay datos disponibles</td>
            </tr>
          ) : (
            report.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{formatAmount(item.total_sales)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default SalesReport;
