import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import "./VehicleList.css";

const FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=700",
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=700",
  "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=700",
  "https://images.unsplash.com/photo-1542362567-b07e54358753?w=700",
  "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=700",
  "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=700"
];

// Extra spec metadata keyed by model (fallback by type)
const SPECS_BY_MODEL = {
  "Swift Desire": { speed: "165 km/h", engine: "1.2L Petrol", seats: 5, fuel: "Petrol", transmission: "Manual", mileage: "22 km/l", ac: "Yes", luggage: "2 Bags" },
  "Xylo":         { speed: "150 km/h", engine: "2.2L Diesel", seats: 7, fuel: "Diesel", transmission: "Manual", mileage: "15 km/l", ac: "Yes", luggage: "3 Bags" },
  "Ciaz":         { speed: "170 km/h", engine: "1.4L Petrol", seats: 5, fuel: "Petrol", transmission: "Automatic", mileage: "20 km/l", ac: "Yes", luggage: "2 Bags" },
  "Camry":        { speed: "210 km/h", engine: "2.5L Hybrid", seats: 5, fuel: "Hybrid", transmission: "Automatic", mileage: "23 km/l", ac: "Yes", luggage: "3 Bags" },
  "5 Series":     { speed: "250 km/h", engine: "2.0L Turbo", seats: 5, fuel: "Petrol", transmission: "Automatic", mileage: "14 km/l", ac: "Yes", luggage: "3 Bags" },
  "Model 3":      { speed: "225 km/h", engine: "Electric", seats: 5, fuel: "Electric", transmission: "Automatic", mileage: "500 km range", ac: "Yes", luggage: "2 Bags" },
  "Creta":        { speed: "190 km/h", engine: "1.5L Petrol", seats: 5, fuel: "Petrol", transmission: "Automatic", mileage: "17 km/l", ac: "Yes", luggage: "3 Bags" },
  "Nexon":        { speed: "180 km/h", engine: "1.2L Turbo", seats: 5, fuel: "Petrol", transmission: "Manual", mileage: "18 km/l", ac: "Yes", luggage: "2 Bags" },
  "Thar":         { speed: "155 km/h", engine: "2.2L Diesel", seats: 4, fuel: "Diesel", transmission: "Manual", mileage: "13 km/l", ac: "Yes", luggage: "2 Bags" },
  "Classic 350":  { speed: "130 km/h", engine: "349cc", seats: 2, fuel: "Petrol", transmission: "Manual", mileage: "35 km/l", ac: "No", luggage: "1 Bag" }
};

const DEFAULT_SPECS_BY_TYPE = {
  CAR:  { speed: "180 km/h", engine: "1.5L Petrol", seats: 5, fuel: "Petrol", transmission: "Manual", mileage: "18 km/l", ac: "Yes", luggage: "2 Bags" },
  SUV:  { speed: "170 km/h", engine: "2.0L Diesel", seats: 7, fuel: "Diesel", transmission: "Manual", mileage: "15 km/l", ac: "Yes", luggage: "3 Bags" },
  BIKE: { speed: "140 km/h", engine: "350cc", seats: 2, fuel: "Petrol", transmission: "Manual", mileage: "35 km/l", ac: "No", luggage: "1 Bag" }
};

export default function VehicleList() {
  const [vehicles, setVehicles] = useState([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [maxPrice, setMaxPrice] = useState(10000);
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [selected, setSelected] = useState(null); // car details modal
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/api/vehicles")
      .then(res => setVehicles(res.data))
      .catch(() => setVehicles([]))
      .finally(() => setLoading(false));
  }, []);

  const toggleFav = (id) =>
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);

  const filtered = vehicles.filter(v => {
    const matchText = (v.brand + " " + v.model + " " + v.type)
      .toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "ALL" || v.type === typeFilter;
    const matchPrice = Number(v.pricePerDay) <= maxPrice;
    const matchAvail = !onlyAvailable || v.available;
    return matchText && matchType && matchPrice && matchAvail;
  });

  const handleBook = (v) => {
    if (!user) { navigate("/login"); return; }
    navigate(`/book/${v.id}`);
  };

  const getSpecs = (v) =>
    SPECS_BY_MODEL[v.model] || DEFAULT_SPECS_BY_TYPE[v.type] || DEFAULT_SPECS_BY_TYPE.CAR;

  if (loading) return <div className="vl-loading">Loading cars...</div>;

  return (
    <div className="vl-page">
      <div className="vl-top">
        <div>
          <h1>Find your perfect ride</h1>
          <p>{filtered.length} cars available to rent</p>
        </div>
        <input
          className="vl-search"
          placeholder="Search brand, model..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="vl-layout">
        <aside className="vl-sidebar">
          <h3>Filters</h3>
          <div className="vl-filter-group">
            <label>Car Type</label>
            <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
              <option value="ALL">All Types</option>
              <option value="CAR">Car</option>
              <option value="SUV">SUV</option>
              <option value="BIKE">Bike</option>
            </select>
          </div>
          <div className="vl-filter-group">
            <label>Max Price / day (₹{maxPrice})</label>
            <input type="range" min="500" max="10000" step="500"
              value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} />
          </div>
          <div className="vl-filter-group vl-check">
            <input type="checkbox" id="availOnly" checked={onlyAvailable}
              onChange={e => setOnlyAvailable(e.target.checked)} />
            <label htmlFor="availOnly">Available only</label>
          </div>
        </aside>

        <main className="vl-grid-wrap">
          {filtered.length === 0 ? (
            <div className="vl-empty">
              <h3>No cars match your filter</h3>
              <p>Try adjusting filters or search.</p>
            </div>
          ) : (
            <div className="vl-grid">
              {filtered.map((v, idx) => {
                const img = v.imageUrl || FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length];
                const isFav = favorites.includes(v.id);
                const specs = getSpecs(v);
                return (
                  <div className="vl-car-card" key={v.id}>
                    <div className="vl-car-img">
                      <img src={img} alt={v.model} />
                      <span className={`vl-badge ${v.available ? "vl-avail" : "vl-booked"}`}>
                        {v.available ? "Available" : "Booked"}
                      </span>
                      <button className={`vl-heart ${isFav ? "vl-heart-on" : ""}`}
                        onClick={() => toggleFav(v.id)}>
                        {isFav ? "❤️" : "🤍"}
                      </button>
                    </div>
                    <div className="vl-car-body">
                      <div className="vl-car-title">
                        <h3>{v.brand} {v.model}</h3>
                        <span className="vl-type">{v.type}</span>
                      </div>
                      <p className="vl-plate">#{v.vehicleNumber} • ⏱ Pickup 10:00 • Drop 18:00</p>

                      <div className="vl-spec-chips">
                        <span>⚡ {specs.speed}</span>
                        <span>⛽ {specs.fuel}</span>
                        <span>🪑 {specs.seats}</span>
                        <span>⚙️ {specs.transmission}</span>
                      </div>

                      <div className="vl-car-footer">
                        <div className="vl-price">
                          ₹{v.pricePerDay}<span>/day</span>
                        </div>
                        <div className="vl-actions">
                          <button className="vl-details-btn" onClick={() => setSelected(v)}>
                            Details
                          </button>
                          <button className="vl-book-btn" disabled={!v.available}
                            onClick={() => handleBook(v)}>
                            {v.available ? "Rent Now" : "Unavailable"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* Details Modal */}
      {selected && (
        <div className="vl-modal-backdrop" onClick={() => setSelected(null)}>
          <div className="vl-modal" onClick={e => e.stopPropagation()}>
            <div className="vl-modal-header">
              <div>
                <h2>{selected.brand} {selected.model}</h2>
                <p>#{selected.vehicleNumber} • {selected.type}</p>
              </div>
              <button className="vl-modal-close" onClick={() => setSelected(null)}>✕</button>
            </div>

            <img className="vl-modal-img"
              src={selected.imageUrl || FALLBACK_IMAGES[0]}
              alt={selected.model} />

            <div className="vl-modal-grid">
              {Object.entries(getSpecs(selected)).map(([k, val]) => (
                <div className="vl-modal-spec" key={k}>
                  <span>{k.toUpperCase()}</span>
                  <strong>{val}</strong>
                </div>
              ))}
              <div className="vl-modal-spec">
                <span>PICKUP TIME</span>
                <strong>10:00 AM</strong>
              </div>
              <div className="vl-modal-spec">
                <span>DROP TIME</span>
                <strong>06:00 PM</strong>
              </div>
              <div className="vl-modal-spec">
                <span>RENT / DAY</span>
                <strong>₹{selected.pricePerDay}</strong>
              </div>
              <div className="vl-modal-spec">
                <span>STATUS</span>
                <strong>{selected.available ? "Available" : "Booked"}</strong>
              </div>
            </div>

            <div className="vl-modal-footer">
              <button className="vl-modal-cancel" onClick={() => setSelected(null)}>
                Close
              </button>
              <button className="vl-modal-book" disabled={!selected.available}
                onClick={() => handleBook(selected)}>
                {selected.available ? "Rent This Car" : "Currently Unavailable"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
