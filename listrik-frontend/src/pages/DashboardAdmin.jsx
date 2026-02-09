import React from 'react';
import { useNavigate } from 'react-router-dom';
import LogoutButton from '../components/LogoutButton';

function DashboardAdmin() {
  const navigate = useNavigate();

  const cards = [
    { title: 'Kelola Tarif Listrik', color: 'primary', route: '/admin/tarif' },
    { title: 'Kelola Pelanggan', color: 'success', route: '/admin/pelanggan' },
    { title: 'Tagihan Pelanggan', color: 'warning', route: '/admin/tagihan' },
  ];

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Dashboard Admin</h2>
      <div className="row justify-content-center">
			<LogoutButton />
        {cards.map((card, index) => (
          <div className="col-md-4 my-4" key={index}>
            <div
              className={`card border-${card.color} text-${card.color} shadow-sm cursor-pointer`}
              style={{ cursor: 'pointer' }}
              onClick={() => navigate(card.route)}
            >
              <div className="card-body text-center">
                <h5 className="card-title">{card.title}</h5>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashboardAdmin;
