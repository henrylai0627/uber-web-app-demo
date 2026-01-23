interface Location {
  lat: number;
  lng: number;
}

export const mockDrivers: { id: number; position: Location }[] = [
  { id: 1, position: { lat: 37.7749, lng: -122.4194 } },
  { id: 2, position: { lat: 37.7759, lng: -122.4294 } },
  { id: 3, position: { lat: 37.7769, lng: -122.4394 } },
  { id: 4, position: { lat: 37.7779, lng: -122.4494 } },
  { id: 5, position: { lat: 37.7789, lng: -122.4594 } },
];
