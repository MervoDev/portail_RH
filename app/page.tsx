'use client';
import { useEffect, useState } from 'react';
import { User, Absence, Conge } from './type';
import { getUsers, getAbsences, getConges, validateAbsence, rejectAbsence, validateConge, rejectConge } from './lib/api';

type CurrentUser = {
  id: number;
  role: 'ADMIN' | 'EMPLOYEE';
};


const currentUser: CurrentUser = { id: 1, role: 'ADMIN' };
const isAdmin = currentUser.role === 'ADMIN';

export default function DashboardAdmin() {
  const [users, setUsers] = useState<User[]>([]);
  const [absences, setAbsences] = useState<Absence[]>([]);
  const [conges, setConges] = useState<Conge[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAdmin) return; // Rediriger ou ne pas charger si pas admin
    Promise.all([getUsers(), getAbsences(), getConges()])
      .then(([usersData, absencesData, congesData]) => {
        setUsers(usersData);
        setAbsences(absencesData);
        setConges(congesData);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (!isAdmin) return <p className="p-6 text-gray-700">Accès réservé aux administrateurs.</p>;
  if (loading) return <p className="p-6">Chargement...</p>;

  const handleValidateAbsence = async (id: number) => {
    try {
      await validateAbsence(id);
      setAbsences(prev => prev.map(a => a.id === id ? { ...a, statut: 'VALIDE' } : a));
    } catch (err) { console.error(err); }
  };

  const handleRejectAbsence = async (id: number) => {
    try {
      await rejectAbsence(id);
      setAbsences(prev => prev.map(a => a.id === id ? { ...a, statut: 'REFUSE' } : a));
    } catch (err) { console.error(err); }
  };

  const handleValidateConge = async (id: number) => {
    try {
      await validateConge(id);
      setConges(prev => prev.map(c => c.id === id ? { ...c, statut: 'VALIDE' } : c));
    } catch (err) { console.error(err); }
  };

  const handleRejectConge = async (id: number) => {
    try {
      await rejectConge(id);
      setConges(prev => prev.map(c => c.id === id ? { ...c, statut: 'REFUSE' } : c));
    } catch (err) { console.error(err); }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard Admin RH</h1>
       
      </header>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-5">
          <h2 className="text-lg font-semibold text-gray-700">Total Utilisateurs</h2>
          <p className="text-3xl font-bold text-gray-900">{users.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-5">
          <h2 className="text-lg font-semibold text-gray-700">Total Absences</h2>
          <p className="text-3xl font-bold text-gray-900">{absences.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-5">
          <h2 className="text-lg font-semibold text-gray-700">Absences Validées</h2>
          <p className="text-3xl font-bold text-green-500">{absences.filter(a => a.statut === 'VALIDE').length}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-5">
          <h2 className="text-lg font-semibold text-gray-700">Congés Validés</h2>
          <p className="text-3xl font-bold text-green-500">{conges.filter(c => c.statut === 'VALIDE').length}</p>
        </div>
      </div>

      {/* Table Absences */}
      <section className="bg-white rounded-lg shadow p-5 mb-8">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Liste des Absences</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Employé</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Date Début</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Date Fin</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Statut</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Motif</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {absences.map(a => (
                <tr key={a.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2">{a.user.email}</td>
                  <td className="px-4 py-2">{new Date(a.dateDebut).toLocaleDateString()}</td>
                  <td className="px-4 py-2">{new Date(a.dateFin).toLocaleDateString()}</td>
                  <td className={`px-4 py-2 font-bold ${a.statut === 'VALIDE' ? 'text-green-500' : 'text-red-500'}`}>
                    {a.statut}
                  </td>
                  <td className="px-4 py-2">{a.motif}</td>
                  <td className="px-4 py-2 space-x-2">
                    {a.statut === 'EN_ATTENTE' && (
                      <>
                        <button className="px-3 py-1 bg-green-500 text-white rounded" onClick={() => handleValidateAbsence(a.id)}>Valider</button>
                        <button className="px-3 py-1 bg-red-500 text-white rounded" onClick={() => handleRejectAbsence(a.id)}>Refuser</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Table Congés */}
      <section className="bg-white rounded-lg shadow p-5">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Liste des Congés</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Employé</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Date Début</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Date Fin</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Statut</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Motif</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {conges.map(c => (
                <tr key={c.id} className="hover:bg-gray-50">
                  {/* <td className="px-4 py-2">{c.user.email}</td> */}
                  <td className="px-4 py-2">{new Date(c.dateDebut).toLocaleDateString()}</td>
                  <td className="px-4 py-2">{new Date(c.dateFin).toLocaleDateString()}</td>
                  <td className={`px-4 py-2 font-bold ${c.statut === 'VALIDE' ? 'text-green-500' : 'text-red-500'}`}>
                    {c.statut}
                  </td>
                  <td className="px-4 py-2">{c.motif}</td>
                  <td className="px-4 py-2 space-x-2">
                    {c.statut === 'EN_ATTENTE' && (
                      <>
                        <button className="px-3 py-1 bg-green-500 text-white rounded" onClick={() => handleValidateConge(c.id)}>Valider</button>
                        <button className="px-3 py-1 bg-red-500 text-white rounded" onClick={() => handleRejectConge(c.id)}>Refuser</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
