import React from "react";
import LocalIcon from "../../assets/index";

interface MapModalProps {
  location: {
    lat: number;
    lng: number;
  };
  onClose: () => void;
}

const MapModal: React.FC<MapModalProps> = ({ location, onClose }) => {
  const defaultCenter = location ?? { lat: 16.8, lng: 96.15 };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]">
      <div className="relative h-[90vh] w-[70vw] rounded-lg bg-white p-2 shadow-lg">
        <img
          src={LocalIcon.BlackClose}
          alt=""
          onClick={onClose}
          className="absolute top-4 right-4 z-10 cursor-pointer"
        />
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          allowFullScreen
          src={`https://maps.google.com/maps?q=${defaultCenter?.lat},${defaultCenter?.lng}&hl=es&z=14&output=embed`}
          className="rounded-lg"
        ></iframe>
      </div>
    </div>
  );
};

export default MapModal;
