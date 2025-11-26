import { useEffect, useState } from "react";
import { apiGet, apiPost } from "../../infrastructure/api/client";

export default function RoutesTab() {
  const [routes, setRoutes] = useState<any[]>([]);
  const [filters, setFilters] = useState({ vesselType: "", fuelType: "", year: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRoutes = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await apiGet("/routes", filters);
      setRoutes(data);
    } catch (err: any) {
      setError(err.message || "Failed to load routes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoutes();
  }, [filters]);

  async function setBaseline(routeId: string) {
    try {
      setLoading(true);
      await apiPost(`/routes/${routeId}/baseline`);
      fetchRoutes();
    } catch (err: any) {
      setError(err.message || "Failed to set baseline");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Routes</h2>

      <div className="flex flex-wrap gap-4 mb-4">
        <input
          className="bg-gray-800 p-2 rounded"
          placeholder="Vessel Type"
          onChange={(e) => setFilters({ ...filters, vesselType: e.target.value })}
        />
        <input
          className="bg-gray-800 p-2 rounded"
          placeholder="Fuel Type"
          onChange={(e) => setFilters({ ...filters, fuelType: e.target.value })}
        />
        <input
          className="bg-gray-800 p-2 rounded"
          placeholder="Year"
          type="number"
          onChange={(e) => setFilters({ ...filters, year: e.target.value })}
        />
      </div>

      {loading && <p className="text-blue-400 mb-2">Loading routes…</p>}
      {error && <p className="text-red-400 mb-2">{error}</p>}

      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse border border-gray-700 text-sm">
          <thead className="bg-gray-800">
            <tr>
              <th className="p-2 border border-gray-700">Route ID</th>
              <th>Vessel</th>
              <th>Fuel</th>
              <th>Year</th>
              <th>GHG</th>
              <th>Fuel (t)</th>
              <th>Distance (km)</th>
              <th>Baseline</th>
            </tr>
          </thead>
          <tbody>
            {routes.map((r) => (
              <tr key={r.routeId} className="text-center border border-gray-800">
                <td>{r.routeId}</td>
                <td>{r.vesselType}</td>
                <td>{r.fuelType}</td>
                <td>{r.year}</td>
                <td>{r.ghgIntensity}</td>
                <td>{r.fuelConsumption}</td>
                <td>{r.distance}</td>
                <td>
                  {r.isBaseline ? (
                    <span className="text-green-400 font-bold">✔</span>
                  ) : (
                    <button
                      onClick={() => setBaseline(r.routeId)}
                      disabled={loading}
                      className={`px-3 py-1 rounded ${
                        loading
                          ? "bg-gray-600 cursor-not-allowed"
                          : "bg-blue-500 hover:bg-blue-600"
                      }`}
                    >
                      {loading ? "Processing..." : "Set Baseline"}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
