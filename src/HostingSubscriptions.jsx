import React, { useState, useMemo, useEffect } from 'react';
import { 
  ArrowUpDown, ArrowUp, ArrowDown, Info, 
  AlertCircle, CheckCircle2, Trash2, CreditCard,
  Search, ChevronLeft, ChevronRight
} from 'lucide-react';
import './HostingSubscriptions.css';

const HostingSubscriptions = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [subscriptions, setSubscriptions] = useState([
    {
      id: 1,
      name: 'Business Web',
      validityPeriod: '-',
      autoRenewal: '-',
      renewalPrice: '-',
      status: 'awaiting_payment',
    },
    {
      id: 2,
      name: 'Premium Cloud',
      validityPeriod: '365 днів',
      autoRenewal: 'Увімкнено',
      renewalPrice: '2999 ₴/рік',
      status: 'active',
    },
  ]);

  const handleSort = (key) => {
    setSortConfig(prev => {
      const direction = prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc';
      return { key, direction };
    });
  };

  const handleDelete = (id) => {
    if (window.confirm('Ви впевнені, що хочете видалити цю підписку?')) {
      setSubscriptions(prev => prev.filter(sub => sub.id !== id));
    }
  };

  const handlePayment = (id) => {
    alert(`Перехід до оплати підписки #${id}`);
  };

  const filteredAndSortedSubscriptions = useMemo(() => {
    let result = subscriptions.filter(sub =>
      sub.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (sortConfig.key) {
      result = [...result].sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];
        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return result;
  }, [subscriptions, searchTerm, sortConfig]);

  const totalPages = Math.ceil(filteredAndSortedSubscriptions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredAndSortedSubscriptions.slice(startIndex, startIndex + itemsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, itemsPerPage]);

  // Іконка сортування
  const SortIcon = ({ columnKey }) => {
    if (sortConfig.key !== columnKey) {
      return <ArrowUpDown className="sort-icon" size={14} />;
    }
    return sortConfig.direction === 'asc' ? 
      <ArrowUp className="sort-icon" size={14} /> : 
      <ArrowDown className="sort-icon" size={14} />;
  };

  // Компонент статусу
  const StatusBadge = ({ status }) => {
    if (status === 'awaiting_payment') {
      return (
        <span className="status-badge awaiting-payment">
          <AlertCircle className="status-icon" size={14} />
          Очікує на оплату
        </span>
      );
    }
    if (status === 'active') {
      return (
        <span className="status-badge active">
          <CheckCircle2 className="status-icon" size={14} />
          Активна
        </span>
      );
    }
    return <span>-</span>;
  };

  return (
    <div className="hosting-container">
      {/* Пошук */}
      <div className="search-bar">
        <div className="search-wrapper">
          <Search className="search-icon" size={16} />
          <input
            type="text"
            placeholder="Пошук підписок..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {/* Таблиця */}
      <div className="table-container">
        <table className="subscriptions-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('name')} className="sortable">
                Підписка <SortIcon columnKey="name" />
              </th>
              <th onClick={() => handleSort('validityPeriod')} className="sortable">
                Термін придатності <SortIcon columnKey="validityPeriod" />
              </th>
              <th onClick={() => handleSort('autoRenewal')} className="sortable">
                Автопродовження <SortIcon columnKey="autoRenewal" />
              </th>
              <th onClick={() => handleSort('renewalPrice')} className="sortable">
                Ціна продовження 
                <Info className="info-icon" size={14} />
                <SortIcon columnKey="renewalPrice" />
              </th>
              <th>Статус</th>
              <th>Дії</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.length > 0 ? (
              currentItems.map((sub) => (
                <tr key={sub.id}>
                  <td>
                    <div className="subscription-name">{sub.name}</div>
                    <div className="subscription-id">ID: #{sub.id}</div>
                  </td>
                  <td>{sub.validityPeriod}</td>
                  <td>{sub.autoRenewal}</td>
                  <td>{sub.renewalPrice}</td>
                  <td>
                    <StatusBadge status={sub.status} />
                  </td>
                  <td>
                    <div className="action-buttons">
                      {sub.status === 'awaiting_payment' && (
                        <button 
                          className="btn btn-pay"
                          onClick={() => handlePayment(sub.id)}
                        >
                          <CreditCard size={14} />
                          Оплатити
                        </button>
                      )}
                      <button 
                        className="btn btn-delete"
                        onClick={() => handleDelete(sub.id)}
                        title="Видалити"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="no-results">
                  Підписки не знайдено
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Пагінація */}
      <div className="pagination-container">
        <div className="page-size">
          <span>Розмір сторінки:</span>
          <select 
            value={itemsPerPage} 
            onChange={(e) => {
              setItemsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="page-size-select"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
        
        <div className="page-info">
          {filteredAndSortedSubscriptions.length > 0 
            ? `${startIndex + 1}–${Math.min(startIndex + itemsPerPage, filteredAndSortedSubscriptions.length)} з ${filteredAndSortedSubscriptions.length}`
            : '0 з 0'
          }
        </div>

        <div className="page-navigation">
          <button 
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="nav-btn"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="page-number">
            {currentPage} з {totalPages || 1}
          </span>
          <button 
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages || totalPages === 0}
            className="nav-btn"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HostingSubscriptions;
