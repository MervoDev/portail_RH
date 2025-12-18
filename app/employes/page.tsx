'use client';
import { useEffect, useState } from 'react';
import { getAbsences, getConges, createAbsence, createConge } from '../lib/api';
import { Calendar, CheckCircle, XCircle, Hourglass } from 'lucide-react';

type RequestType = 'ABSENCE' | 'CONGE';
type EmployeeRequest = {
  id: number;
  type: RequestType;
  dateDebut: string;
  dateFin: string;
  motif: string;
  statut: 'EN_ATTENTE' | 'VALID' | 'REFUSE';
};

export default function EmployeeRequestsPage() {
  const [requests, setRequests] = useState<EmployeeRequest[]>([]);
  const [loading, setLoading] = useState(true);

  const [type, setType] = useState<RequestType>('ABSENCE');
  const [dateDebut, setDateDebut] = useState('');
  const [dateFin, setDateFin] = useState('');
  const [motif, setMotif] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const absences = await getAbsences();
      const conges = await getConges();

      const formattedAbsences: EmployeeRequest[] = absences.map((a: any) => ({
        id: a.id,
        type: 'ABSENCE',
        dateDebut: a.dateDebut,
        dateFin: a.dateFin,
        motif: a.motif,
        statut: a.statut,
      }));

      const formattedConges: EmployeeRequest[] = conges.map((c: any) => ({
        id: c.id,
        type: 'CONGE',
        dateDebut: c.dateDebut,
        dateFin: c.dateFin,
        motif: c.motif,
        statut: c.statut,
      }));

      setRequests([...formattedAbsences, ...formattedConges]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dateDebut || !dateFin || !motif) return alert('Veuillez remplir tous les champs');

    setSubmitting(true);
    try {
      if (type === 'ABSENCE') {
        await createAbsence({ userId: 1, dateDebut, dateFin, motif });
      } else {
        await createConge({ userId: 1, dateDebut, dateFin, motif });
      }
      setDateDebut('');
      setDateFin('');
      setMotif('');
      fetchRequests();
    } catch (err) {
      console.error(err);
      alert('Erreur lors de la création de la demande');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-4xl font-bold mb-8 text-gray-800 flex items-center gap-3">
        <Calendar className="text-blue-500" /> Mes demandes
      </h1>

      {/* FORMULAIRE */}
      <div className="max-w-2xl mx-auto mb-12">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-xl p-8 border border-gray-200 space-y-6 transition hover:scale-[1.01]"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Créer une demande</h2>

          <div className="flex flex-col md:flex-row gap-4 items-center">
            <label className="font-medium text-gray-700 w-28">Type :</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as RequestType)}
              className="flex-1 border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
            >
              <option value="ABSENCE">Absence</option>
              <option value="CONGE">Congé</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="font-medium mb-1 text-gray-700">Date Début</label>
              <input
                type="date"
                value={dateDebut}
                onChange={(e) => setDateDebut(e.target.value)}
                className="w-full border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
              />
            </div>
            <div className="flex flex-col">
              <label className="font-medium mb-1 text-gray-700">Date Fin</label>
              <input
                type="date"
                value={dateFin}
                onChange={(e) => setDateFin(e.target.value)}
                className="w-full border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <label className="font-medium mb-1 text-gray-700">Motif</label>
            <input
              type="text"
              value={motif}
              onChange={(e) => setMotif(e.target.value)}
              placeholder="Raison de votre demande"
              className="w-full border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 focus:outline-none placeholder-gray-400 transition"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-2xl shadow-lg transition hover:shadow-xl"
          >
            {submitting ? 'Envoi...' : 'Envoyer la demande'}
          </button>
        </form>
      </div>

      {/* HISTORIQUE */}
      <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">Historique de mes demandes</h2>

      {loading ? (
        <p className="text-center text-gray-500">Chargement...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {requests.map((r) => (
            <div
              key={`${r.type}-${r.id}`}
              className="bg-white rounded-3xl shadow-xl p-6 flex flex-col justify-between transition hover:scale-105 hover:shadow-2xl border border-gray-200"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-semibold text-xl text-gray-800">{r.type}</span>
                  {r.statut === 'VALID' ? (
                    <CheckCircle className="text-green-500 w-6 h-6" />
                  ) : r.statut === 'REFUSE' ? (
                    <XCircle className="text-red-500 w-6 h-6" />
                  ) : (
                    <Hourglass className="text-gray-400 w-6 h-6" />
                  )}
                </div>
                <p className="text-gray-700 mb-2 font-medium">{r.motif}</p>
                <p className="text-gray-500 text-sm">
                  {new Date(r.dateDebut).toLocaleDateString()} →{' '}
                  {new Date(r.dateFin).toLocaleDateString()}
                </p>
              </div>

              <span
                className={`mt-4 inline-block px-4 py-1 text-sm rounded-2xl font-medium text-center ${
                  r.statut === 'VALID'
                    ? 'bg-green-100 text-green-700'
                    : r.statut === 'REFUSE'
                    ? 'bg-red-100 text-red-700'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                {r.statut === 'VALID'
                  ? 'Validé'
                  : r.statut === 'REFUSE'
                  ? 'Refusé'
                  : 'En attente'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
