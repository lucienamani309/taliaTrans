import { useEffect, useMemo, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import type { LatLng } from '../../types/trip';

interface Props {
  pickup: LatLng;
  destination: LatLng;
  route: LatLng[];
}

function toLngLat(p: LatLng): [number, number] {
  return [p.lng, p.lat];
}

export const RouteMap = ({ pickup, destination, route }: Props) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const token = import.meta.env.VITE_MAPBOX_TOKEN as string | undefined;

  const geojson = useMemo(() => {
    return {
      type: 'FeatureCollection' as const,
      features: [
        {
          type: 'Feature' as const,
          properties: { kind: 'route' },
          geometry: {
            type: 'LineString' as const,
            coordinates: route.map(toLngLat)
          }
        }
      ]
    };
  }, [route]);

  useEffect(() => {
    if (!containerRef.current) return;
    if (!token) return;

    mapboxgl.accessToken = token;

    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: toLngLat(pickup),
      zoom: 12
    });

    map.addControl(new mapboxgl.NavigationControl({ visualizePitch: true }), 'top-right');

    map.on('load', () => {
      map.addSource('route', {
        type: 'geojson',
        data: geojson
      });

      map.addLayer({
        id: 'route-line',
        type: 'line',
        source: 'route',
        paint: {
          'line-color': '#22d3ee',
          'line-width': 4
        }
      });

      new mapboxgl.Marker({ color: '#22d3ee' }).setLngLat(toLngLat(pickup)).addTo(map);
      new mapboxgl.Marker({ color: '#a855f7' }).setLngLat(toLngLat(destination)).addTo(map);

      const bounds = new mapboxgl.LngLatBounds();
      route.forEach((p) => bounds.extend(toLngLat(p)));
      map.fitBounds(bounds, { padding: 40, duration: 0 });
    });

    return () => {
      map.remove();
    };
  }, [token, pickup, destination, geojson, route]);

  if (!token) {
    return (
      <div className="flex h-full items-center justify-center rounded-lg border border-dashed border-slate-800 bg-slate-950/40 px-4 text-center text-xs text-slate-500">
        Map disabled. Set <span className="mx-1 font-mono">VITE_MAPBOX_TOKEN</span> in your environment to enable route maps.
      </div>
    );
  }

  return <div ref={containerRef} className="h-full w-full overflow-hidden rounded-lg" />;
};

