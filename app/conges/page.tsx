'use client';

import { useEffect, useState } from 'react';
import { Calendar } from 'lucide-react';
import { getConges } from '../lib/api';

type Conge = {
  id: number;
  dateDebut: string;
  dateFin: string;
  motif: string;
  statut: 'EN_ATTENTE' | 'VALID' | 'REFUSE';
};

export default function CongesPage() {
  const [conges, setConges] = useState<Conge[]>([]);
  const [loading, setLoading] = useState(true); // ✅ OBLIGATOIRE

  useEffect(() => {
    getConges()
      .then(setConges)
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="p-8">Chargement...</p>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <Calendar />
        Gestion des congés
      </h1>

      <div className="space-y-3">
        {conges.map((conge) => (
          <div key={conge.id} className="border rounded p-4 flex justify-between">
            <div>
              <p className="font-semibold">{conge.motif}</p>
              <p className="text-sm">
                {conge.dateDebut} → {conge.dateFin}
              </p>
            </div>

            <span className="px-3 py-1 bg-gray-200 rounded">
              {conge.statut}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
