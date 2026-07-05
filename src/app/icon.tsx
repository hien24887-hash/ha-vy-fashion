import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(155deg, #1c1812 0%, #9c7a3d 100%)",
          color: "#faf8f4",
          fontSize: 30,
          fontWeight: 600,
          letterSpacing: -1,
        }}
      >
        HV
      </div>
    ),
    { ...size },
  );
}
