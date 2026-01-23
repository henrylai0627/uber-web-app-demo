"use client";

import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import "leaflet-routing-machine";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";

import { mockDrivers } from "@/lib/mock-drivers";
import DriverMarker from "./DriverMarker";
import ConfirmationModal from "./ConfirmationModal";
import io, { Socket } from "socket.io-client";

interface Location {
  lat: number;
  lng: number;
}

interface Ride {
  id: string;
  pickup: Location;
  dropoff: Location;
  status: "pending" | "accepted" | "in-progress" | "completed";
  driverPosition?: Location;
}

let socket: Socket;

const userIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/10/10921.png",
  iconSize: [40, 40],
});

const pickupIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/10/10941.png",
  iconSize: [40, 40],
});

const dropoffIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/10/10951.png",
  iconSize: [40, 40],
});

function LocationMarker({ setPickup, setDropoff, ride }) {
  const map = useMapEvents({
    click(e) {
      if (ride) return;
      if (!pickup) {
        setPickup(e.latlng);
      } else if (!dropoff) {
        setDropoff(e.latlng);
      }
    },
  });

  return null;
}

function Routing({ pickup, dropoff }) {
  const map = useMapEvents({});

  useEffect(() => {
    if (!pickup || !dropoff) return;

    const routingControl = L.Routing.control({
      waypoints: [
        L.latLng(pickup.lat, pickup.lng),
        L.latLng(dropoff.lat, dropoff.lng),
      ],
      routeWhileDragging: true,
      show: false,
    }).addTo(map);

    return () => map.removeControl(routingControl);
  }, [map, pickup, dropoff]);

  return null;
}

const MapComponent = () => {
  const [center, setCenter] = useState<Location>({
    lat: 37.7749,
    lng: -122.4194,
  });
  const [userLocation, setUserLocation] = useState<Location | null>(null);
  const [pickup, setPickup] = useState<Location | null>(null);
  const [dropoff, setDropoff] = useState<Location | null>(null);
  const [drivers, setDrivers] = useState(mockDrivers);
  const [showModal, setShowModal] = useState(false);
  const [ride, setRide] = useState<Ride | null>(null);

  useEffect(() => {
    socket = io("http://localhost:3000");

    socket.on("connect", () => {
      console.log("connected to socket server");
    });

    socket.on("ride-update", (updatedRide: Ride) => {
      setRide(updatedRide);
      if (updatedRide.status === "in-progress" && updatedRide.driverPosition) {
        setDrivers((prevDrivers) =>
          prevDrivers.map((driver) =>
            driver.id === 1
              ? { ...driver, position: updatedRide.driverPosition }
              : driver,
          ),
        );
      }
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const userPos = { lat: latitude, lng: longitude };
          setUserLocation(userPos);
          setCenter(userPos);
          setPickup(userPos);
        },
        (error) => {
          console.error("Error getting user location:", error);
        },
      );
    }
  }, []);

  const handleConfirmRide = () => {
    setShowModal(true);
  };

  const handleModalConfirm = () => {
    if (pickup && dropoff) {
      socket.emit("request-ride", { pickup, dropoff });
      setShowModal(false);
    }
  };

  const handleModalCancel = () => {
    setShowModal(false);
  };

  return (
    <div>
      <MapContainer
        center={center}
        zoom={13}
        style={{ height: "100vh", width: "100vw" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <LocationMarker
          setPickup={setPickup}
          setDropoff={setDropoff}
          ride={ride}
        />
        {userLocation && <Marker position={userLocation} icon={userIcon} />}
        {pickup && !ride && (
          <Marker position={pickup} icon={pickupIcon} draggable={true} />
        )}
        {dropoff && !ride && (
          <Marker position={dropoff} icon={dropoffIcon} draggable={true} />
        )}
        {pickup && dropoff && <Routing pickup={pickup} dropoff={dropoff} />}
        {drivers.map((driver) => (
          <DriverMarker key={driver.id} position={driver.position} />
        ))}
      </MapContainer>
      <div className="absolute top-4 left-4 bg-white p-4 rounded-md shadow-md z-[1000]">
        {ride ? (
          <div>
            <h2 className="text-xl font-bold">Ride Status: {ride.status}</h2>
            {ride.status === "pending" && <p>Finding a driver...</p>}
            {ride.status === "accepted" && <p>Driver is on the way!</p>}
            {ride.status === "in-progress" && <p>Enjoy your ride!</p>}
            {ride.status === "completed" && <p>Ride completed!</p>}
          </div>
        ) : pickup && dropoff ? (
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded-md"
            onClick={handleConfirmRide}
          >
            Confirm Ride
          </button>
        ) : (
          <p>Click on the map to set pickup and dropoff locations.</p>
        )}
      </div>
      {showModal && pickup && dropoff && (
        <ConfirmationModal
          pickup={pickup}
          dropoff={dropoff}
          onConfirm={handleModalConfirm}
          onCancel={handleModalCancel}
        />
      )}
    </div>
  );
};

export default MapComponent;
