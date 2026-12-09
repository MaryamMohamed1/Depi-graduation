import { makeItinerary } from './llm.js'

export const filterPlaces = (places, prefCity, prefsMaxPriceLevel) => {
    return places.filter(place => place.city === prefCity && place.priceLevel <= prefsMaxPriceLevel)
}

export const scorePlace = (place, prefsTags) => {
    const matches = place.tags.filter(tag => prefsTags.includes(tag)).length
    return {...place, score: matches * 2 + place.popularity}
}

const generateDays = (sortedPlaces, numDays, hoursPerDay) => {
    const days = []
    let placesLeft = [...sortedPlaces]
    
    for (let i = 0; i < numDays; i++) {
        const day = []
        let hoursUsed = 0;

        for (const place of placesLeft) {
            if (hoursUsed + place.visitHours <= hoursPerDay) {
                day.push(place)
                hoursUsed += place.visitHours
            }
        }

        days.push(day)
        placesLeft = placesLeft.filter(p => !day.includes(p))
    }
    
    return days
}

export async function planTrip(places, prefs) {
    const plan = []
    let dayNum = 1;
    for (const stop of prefs.stops) {
        const filteredPlaces = filterPlaces(places, stop.city, prefs.maxPriceLevel)
        
        const sortedPlaces = filteredPlaces
        .map(place => scorePlace(place, prefs.tags))
        .sort((a, b) => b.score - a.score)
        
        const days = generateDays(sortedPlaces, stop.days, prefs.hoursPerDay)
        for (const day of days) {
            plan.push({day: dayNum++, city: stop.city, places: day})
        }
    }
    
    const itinerary = await makeItinerary(plan, prefs.tags)
    return itinerary
}
