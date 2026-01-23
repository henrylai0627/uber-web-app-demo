'use client';

interface Location {
  lat: number;
  lng: number;
}

interface ConfirmationModalProps {
  pickup: Location;
  dropoff: Location;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  pickup,
  dropoff,
  onConfirm,
  onCancel,
}) => {
  const estimatedPrice = Math.random() * 20 + 10; // Dummy price

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-8 rounded-md shadow-md z-10">
      <h2 className="text-2xl font-bold mb-4">Confirm Your Ride</h2>
      <div className="mb-4">
        <p>
          <strong>Pickup:</strong> {pickup.lat.toFixed(4)}, {pickup.lng.toFixed(4)}
        </p>
        <p>
          <strong>Dropoff:</strong> {dropoff.lat.toFixed(4)}, {dropoff.lng.toFixed(4)}
        </p>
      </div>
      <p className="text-lg font-semibold mb-4">
        Estimated Price: ${estimatedPrice.toFixed(2)}
      </p>
      <div className="flex justify-end gap-4">
        <button
          className="bg-gray-300 text-black px-4 py-2 rounded-md"
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded-md"
          onClick={onConfirm}
        >
          Confirm
        </button>
      </div>
    </div>
  );
};

export default ConfirmationModal;
