import { useState } from 'react';
import toast from 'react-hot-toast';
import Input from '@/components/Input';
import Select from '@/components/Select';
import Button from '@/components/Button';
import { getPlacesForCity } from '@/constants/places';
import { useCity } from '@/context/CityContext';
import { emptyPlace, geocodeLabel, isValidCoord, placeFromPreset } from '@/utils/geo';
import { getErrorMessage } from '@/utils/cn';

export default function PlaceField({ id, label, value, onChange, error, helperText }) {
  const { city } = useCity();
  const [lookingUp, setLookingUp] = useState(false);
  const place = value || emptyPlace();
  const mapped = isValidCoord(place.lat, place.lng);

  const cityPlaces = getPlacesForCity(city.id);

  function applyPreset(event) {
    const selected = cityPlaces.find((item) => item.label === event.target.value);
    if (selected) onChange(placeFromPreset(selected));
  }

  async function lookup() {
    if (!place.label.trim()) {
      toast.error('Enter a place name first');
      return;
    }
    setLookingUp(true);
    try {
      const result = await geocodeLabel(`${place.label}, ${city.name}`);
      if (!result) {
        toast.error(`Could not map that place in ${city.name}. Pick a landmark instead.`);
        return;
      }
      onChange(result);
    } catch (error) {
      toast.error(getErrorMessage(error, 'Place lookup failed'));
    } finally {
      setLookingUp(false);
    }
  }

  return (
    <div className="space-y-3">
      <Input
        id={id}
        label={label}
        value={place.label}
        error={error}
        helperText={
          helperText ||
          (mapped
            ? `Pinned at ${Number(place.lat).toFixed(4)}, ${Number(place.lng).toFixed(4)}`
            : `Pick a ${city.name} landmark or look up the name`)
        }
        placeholder={`e.g. ${city.defaultOrigin}, ${city.name}`}
        onChange={(event) => onChange({ ...place, label: event.target.value, lat: null, lng: null })}
      />
      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <Select id={`${id}-landmark`} label="Landmark" value="" onChange={applyPreset}>
          <option value="">Choose a {city.name} landmark</option>
          {cityPlaces.map((item) => (
            <option key={item.label} value={item.label}>
              {item.label}
            </option>
          ))}
        </Select>
        <div className="flex items-end">
          <Button type="button" variant="outline" className="w-full sm:w-auto" loading={lookingUp} onClick={lookup}>
            Look up
          </Button>
        </div>
      </div>
    </div>
  );
}
