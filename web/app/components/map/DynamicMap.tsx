// Map Client Wrapper Component
'use client';

import dynamic from "next/dynamic"

// Disable Server Side Rendering For Map Component
const MapComponent = dynamic(
    () => import('./MapComponent'),
    { ssr: false }
);

export default function Page(){
    return <MapComponent/>
}
