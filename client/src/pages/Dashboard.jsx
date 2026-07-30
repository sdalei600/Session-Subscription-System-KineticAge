import { useEffect, useState } from "react";
import API from "../services/api";
import StatCard from "../components/StatCard";

export default function Dashboard() {
  const [stats, setStats] = useState({
    clients: 0,
    subscriptions: 0,
    sessions: 0,
    payments: 0,
  });

  useEffect(() => {
    async function fetchData() {
      try {
        const clients = await API.get("/clients");
        const subscriptions = await API.get("/subscriptions");
        const sessions = await API.get("/sessions");
        const payments = await API.get("/payments");

        const totalPayments = payments.data.data.reduce(
          (sum, payment) => sum + payment.amount,
          0
        );

        setStats({
          clients: clients.data.data.length,
          subscriptions: subscriptions.data.data.length,
          sessions: sessions.data.data.length,
          payments: totalPayments,
        });
      } catch (err) {
        console.log(err);
      }
    }

    fetchData();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Clients"
          value={stats.clients}
          color="bg-blue-600"
        />

        <StatCard
          title="Subscriptions"
          value={stats.subscriptions}
          color="bg-green-600"
        />

        <StatCard
          title="Sessions"
          value={stats.sessions}
          color="bg-orange-500"
        />

        <StatCard
          title="Payments"
          value={`₹${stats.payments}`}
          color="bg-purple-600"
        />
      </div>
    </div>
  );
}