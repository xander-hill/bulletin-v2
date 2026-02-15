import { supabase } from "@/src/utils/supabase";
import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";

export default function DiscoveryMap() {
  const [events, setEvents] = useState<any[]>([]);

  // Initial UMN Region
  const UMN_REGION = {
    latitude: 44.974,
    longitude: -93.2277,
    latitudeDelta: 0.02,
    longitudeDelta: 0.02,
  };

  useEffect(() => {
    async function fetchEvents() {
      // We use st_astext to convert the geography back into a readable string
      // Or we can use PostGIS functions to extract x and y
      const { data, error } = await supabase
        .from("event_map_view") // Query the view!
        .select("*");

      if (data) setEvents(data);
      if (error) console.error("Fetch error:", error);
    }
    fetchEvents();
  }, []);

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={UMN_REGION}
      >
        {events.map((event) => (
          <Marker
            key={event.id}
            coordinate={{ latitude: event.lat, longitude: event.long }}
            title={event.title}
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { ...StyleSheet.absoluteFillObject },
  map: { ...StyleSheet.absoluteFillObject },
});
