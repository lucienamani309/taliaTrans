import { useEffect, useMemo, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import type { LiveDriver, LiveTrip } from '../../types/liveMap';

interface Props {
  drivers: LiveDriver[];
  trips: LiveTrip[];
  focusCity?: LiveDriver['city'] | 'all';
}

function toLngLat(p: { lat: number; lng: number }): [number, number] {
  return [p.lng, p.lat];
}

function markerColor(status: LiveDriver['status']) {
  switch (status) {
    case 'busy':
      return '#a855f7';
    case 'online':
      return '#22c55e';
    case 'offline':
    default:
      return '#64748b';
  }
}

export const LiveMap = ({ drivers, trips, focusCity = 'all' }: Props) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<mapboxgl.Marker[]>([]);
  const token = import.meta.env.VITE_MAPBOX_TOKEN as string | undefined;

  const center = useMemo(() => {
    if (drivers.length === 0) return [29.2218, -1.6788] as [number, number]; // Goma-ish
    if (focusCity === 'all') {
      return toLngLat(drivers[0].location);
    }
    const cityDriver = drivers.find((d) => d.city === focusCity) ?? drivers[0];
    return toLngLat(cityDriver.location);
  }, [drivers, focusCity]);

  const tripGeoJson = useMemo(() => {
    return {
      type: 'FeatureCollection' as const,
      features: trips.map((t) => ({
        type: 'Feature' as const,
        properties: {
          id: t.id,
          driverName: t.driverName,
          riderName: t.riderName
        },
        geometry: {
          type: 'LineString' as const,
          coordinates: [toLngLat(t.driverLocation), toLngLat(t.destination)]
        }
      }))
    };
  }, [trips]);

  useEffect(() => {
    if (!containerRef.current) return;
    if (!token) return;

    mapboxgl.accessToken = token;

    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center,
      zoom: 11
    });

    map.addControl(new mapboxgl.NavigationControl({ visualizePitch: true }), 'top-right');

    map.on('load', () => {
      map.addSource('live-trips', {
        type: 'geojson',
        data: tripGeoJson
      });

      map.addLayer({
        id: 'live-trips-line',
        type: 'line',
        source: 'live-trips',
        paint: {
          'line-color': '#22d3ee',
          'line-width': 3,
          'line-opacity': 0.7
        }
      });
    });

    mapRef.current = map;

    return () => {
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  // Update trip lines
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const src = map.getSource('live-trips') as mapboxgl.GeoJSONSource | undefined;
    if (src) {
      src.setData(tripGeoJson);
    }
  }, [tripGeoJson]);

  // Update driver markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Remove old markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    const filteredDrivers =
      focusCity === 'all' ? drivers : drivers.filter((d) => d.city === focusCity);

    filteredDrivers.forEach((d) => {
      const popup = new mapboxgl.Popup({ offset: 12 }).setHTML(
        `<div style="font-size:12px">
          <div style="font-weight:600;color:#e2e8f0">${d.name}</div>
          <div style="color:#94a3b8">${d.vehicleType}</div>
          <div style="color:#94a3b8">Status: <span style="color:#e2e8f0">${d.status}</span></div>
        </div>`
      );

      const marker = new mapboxgl.Marker({ color: markerColor(d.status) })
        .setLngLat(toLngLat(d.location))
        .setPopup(popup)
        .addTo(map);

      markersRef.current.push(marker);
    });
  }, [drivers, focusCity]);

  // Recenter on focus city
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.easeTo({ center, duration: 400 });
  }, [center]);

  if (!token) {
    return (
      <div className="flex h-full items-center justify-center rounded-lg border border-dashed border-slate-800 bg-slate-950/40 px-4 text-center text-xs text-slate-500">
        Map disabled. Set <span className="mx-1 font-mono">VITE_MAPBOX_TOKEN</span> in your environment to enable live maps.
      </div>
    );
  }

  return <div ref={containerRef} className="h-full w-full overflow-hidden rounded-2xl border border-slate-800" />;
};

