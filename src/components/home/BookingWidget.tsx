// src/components/home/BookingWidget.tsx
export default function BookingWidget() {
  return (
    <div className="relative z-20 -mt-24 px-6">
      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-2xl p-6">
        <h3 className="text-2xl font-semibold text-[#2B1D16] mb-6">
          Check Availability
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div>
            <label className="block text-sm mb-2">Check In</label>

            <input type="date" className="w-full border rounded-xl px-4 py-3" />
          </div>

          <div>
            <label className="block text-sm mb-2">Check Out</label>

            <input type="date" className="w-full border rounded-xl px-4 py-3" />
          </div>

          <div>
            <label className="block text-sm mb-2">Guests</label>

            <select className="w-full border rounded-xl px-4 py-3">
              <option>1 Guest</option>
              <option>2 Guests</option>
              <option>3 Guests</option>
              <option>4 Guests</option>
            </select>
          </div>

          <div>
            <label className="block text-sm mb-2">Room Type</label>

            <select className="w-full border rounded-xl px-4 py-3">
              <option>Standard</option>
              <option>Executive</option>
              <option>Deluxe</option>
              <option>Suite</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              className="
              w-full
              bg-yellow-600
              hover:bg-yellow-700
              text-white
              py-3
              rounded-xl
              font-medium
              transition
              "
            >
              Search Rooms
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
