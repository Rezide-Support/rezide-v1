import {
  GoogleMap,
  Marker,
  InfoWindow,
  useLoadScript,
} from "@react-google-maps/api";
import { useState, useRef, useEffect } from "react";

interface Landmark {
  _id: string;
  projectId: string;
  category: string[];
  latitude: number;
  longitude: number;
  distance: number;
  icon: string;
  icon_background_color: string;
  placeName: string;
  placeId: string;
}

const mapContainerStyle = {
  width: "100%",
  height: "300px",
};
const FALLBACK_CENTER = { lat: 19.076, lng: 72.8777 };

const IframeSection = ({
  projectCoordinates,
  landmarks,
  isMobile,
  className,
}: {
  projectCoordinates: { latitude: string; longitude: string };
  landmarks: Landmark[] | undefined;
  isMobile: boolean;
  className: string;
}) => {
  const [selected, setSelected] = useState<Landmark | null>(null);
  const mapRef = useRef<google.maps.Map | null>(null);

  const projectLat = parseFloat(projectCoordinates?.latitude ?? "0");
  const projectLng = parseFloat(projectCoordinates?.longitude ?? "0");
  const hasProjectCoords = Number.isFinite(projectLat) && Number.isFinite(projectLng);
  const center = hasProjectCoords
    ? { lat: projectLat, lng: projectLng }
    : FALLBACK_CENTER;

  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: "AIzaSyBUixwmyGczRlc8xBi0FWFp5OTkD1ZDryI",
  });

  // Auto-fit to show all landmarks
  useEffect(() => {
    if (mapRef.current && landmarks?.length) {
      const bounds = new window.google.maps.LatLngBounds();

      // Include all landmarks
      landmarks.forEach((lm) =>
        bounds.extend({ lat: lm.latitude, lng: lm.longitude })
      );

      mapRef.current.fitBounds(bounds);
    }
  }, [landmarks]);

  if (loadError) return <div>Error loading maps</div>;
  if (!isLoaded) return <div>Loading Map...</div>;
  console.log("first");
  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      mapContainerClassName={className}
      center={center}
      zoom={14}
      onLoad={(map) => {
        mapRef.current = map; // ✅ Assign without returning
      }}
      options={{
        disableDefaultUI: false,
        clickableIcons: false,
      }}
    >
      {/* Landmark Markers */}
      {landmarks?.map((lm) => (
        <Marker
          key={lm._id}
          position={{ lat: lm.latitude, lng: lm.longitude }}
          icon={{
            url: "http://maps.google.com/mapfiles/ms/icons/red-dot.png",
          }}
          onClick={() => setSelected(lm)}
        />
      ))}

      {/* InfoWindow on selected landmark */}
      {selected && (
        <InfoWindow
          position={{ lat: selected.latitude, lng: selected.longitude }}
          onCloseClick={() => setSelected(null)}
        >
          <div style={{ fontSize: "14px", fontWeight: 600 }}>
            <p style={{ margin: 0 }}>{selected.placeName}</p>
            <p style={{ margin: 0, fontSize: "12px" }}>
              Distance: {selected.distance.toFixed(2)} km
            </p>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
};

export default IframeSection;
