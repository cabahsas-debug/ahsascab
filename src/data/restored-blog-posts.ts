/**
 * Six older static posts brought back on their original URLs. Each one now covers a narrow topic of its
 * own and links to the full guide for the broad keyword, so the two pages do not compete in search.
 */
import { BUSINESS_PHONE } from '@/lib/contact';
import { rateFare } from './help-content';
import { BLOG_PATHS } from './blog-guides';

const UPDATED = new Date('2026-12-31');
const a = (href: string, text: string) => `<a href="${href}">${text}</a>`;
const camry = (route: string) => rateFare(route, 'camry');

export const restoredBlogPosts = [
    {
        _id: 'static-taxi-vs-train-comparison',
        slug: 'private-taxi-vs-haramain-train-umrah',
        title: 'Makkah Haramain Station to Your Hotel by Taxi',
        excerpt: `Taking the Haramain train to Makkah? The station is in Al Rusaifah, not at the Haram. The last ride to your hotel, how long it takes and what it costs.`,
        content: `
            <p>The Haramain train is fast, but it runs from station to station, not to your hotel. Makkah station is in Al Rusaifah, a few km from the Haram, so every train trip to Makkah needs one more ride to your hotel. This post covers only that last ride in Makkah. To decide between the train and a car in the first place, see ${a(BLOG_PATHS.trainBusTaxi, 'Jeddah Airport to Makkah: train, bus or taxi')} and ${a(BLOG_PATHS.makkahMadinahTrain, 'Makkah to Madinah: train, taxi or bus')}.</p>

            <h2>Station to Hotel at a Glance</h2>
            <table>
                <thead><tr><th>Station</th><th>Where it is</th><th>Ride to the hotel</th><th>Ahsas Cab, Camry</th></tr></thead>
                <tbody>
                    <tr><td>Makkah station</td><td>Al Rusaifah, a few km from the Haram</td><td>About 10 to 15 minutes</td><td>SAR ${camry('mak-train')}</td></tr>
                    <tr><td>Jeddah Airport station</td><td>Inside the Terminal 1 complex</td><td>From Terminal 4 or the Hajj and Umrah Terminal, first get to Terminal 1</td><td>Ask us</td></tr>
                </tbody>
            </table>

            <h2>Arriving at Makkah Station</h2>
            <p>Taxis, ride apps and buses wait outside the station. If you are in Ihram and want to go straight to Umrah, ask for a drop near the Haram rather than the hotel door. Hotels in the pedestrian zone around the Haram are reached on foot from the nearest drop point, so keep your bags light or plan a porter.</p>

            <h3>Booking the Ride Ahead</h3>
            <p>Send us your train number and arrival time on WhatsApp. The driver meets you at the station exit and helps with bags. You pay after the ride.</p>

            <h2>Arriving in Madinah by Train Instead?</h2>
            <p>Madinah station is in Al Hadra, about 9 to 13 km from Masjid an Nabawi. For that ride and its fares, see ${a('/blog/medina-railway-station-to-masjid-nabawi-taxi-fare', 'Madinah railway station to Masjid Nabawi taxi fare')}.</p>

            <h2>Luggage on the Train</h2>
            <p>Each passenger may take one bag up to 25 kg and about 65 by 55 by 35 cm, plus one hand item. If your group has more than one big suitcase each, the train gets harder, and a car for the whole trip is often simpler.</p>

            <h2>When the Train Plus a Taxi Makes Sense</h2>
            <ul>
                <li>You are one or two people with one bag each.</li>
                <li>Your train time fits your flight or hotel check in.</li>
                <li>You are happy to change from train to car with your bags.</li>
            </ul>
            <p>For families with many bags, elders or a late flight, one car from door to door is usually easier. Message us on WhatsApp at ${BUSINESS_PHONE.display} with your train or flight details.</p>
        `,
        category: 'Travel Guide',
        date: new Date('2024-12-30'),
        readTime: '4 min read',
        image: '/images/blog/spiritual_journey_taxi_vs_train.png',
        alt: 'Haramain train and a taxi for the ride from Makkah station to the hotel',
        author: 'Ahsas Team',
        tags: ['Haramain Train', 'Makkah Station', 'Station Transfer', 'Makkah Hotel'],
        isPublished: true,
        metaTitle: 'Makkah Haramain Station to Your Hotel by Taxi',
        metaDescription: `Taking the Haramain train to Makkah? The station is in Al Rusaifah, not at the Haram. The last ride to your hotel, how long it takes and what it costs.`,
        createdAt: new Date('2024-12-30'),
        updatedAt: UPDATED,
    },
    {
        _id: 'static-4',
        slug: 'jeddah-airport-makkah-transport-guide',
        title: 'Jeddah Airport Terminals for Umrah Pilgrims',
        excerpt: 'Know your terminal before you land: which airlines use Terminal 1 and Terminal 4, what the Hajj and Umrah Terminal is, and why it matters for your ride.',
        content: `
            <p>Jeddah Airport has more than one terminal, and the one you land at changes where your driver waits and whether the train is easy to reach. This post explains the terminals only. For the full arrival walk through, from the plane to your hotel, see ${a(BLOG_PATHS.landingJeddah, 'landing at Jeddah Airport for Umrah')}.</p>

            <h2>The Terminals at a Glance</h2>
            <table>
                <thead><tr><th>Terminal</th><th>Who uses it</th><th>Good to know</th></tr></thead>
                <tbody>
                    <tr><td>Terminal 1</td><td>Saudia and many international airlines</td><td>The Haramain airport station is in the Terminal 1 complex</td></tr>
                    <tr><td>Terminal 4</td><td>Airlines such as Wizz Air, AJet, SalamAir, Pegasus and Akasa Air</td><td>North Terminal flights moved here from 17 October 2026</td></tr>
                    <tr><td>Hajj and Umrah Terminal</td><td>Seasonal Umrah and Hajj flights</td><td>To take the train, you first need to get to Terminal 1</td></tr>
                </tbody>
            </table>

            <h2>How to Find Your Terminal</h2>
            <ul>
                <li>Check your e ticket or the airline app; the terminal is usually shown with the flight.</li>
                <li>If you are on an Umrah package or charter flight, ask your agent whether it uses the Hajj and Umrah Terminal.</li>
                <li>Check again a day before you fly, because terminal moves do happen.</li>
            </ul>

            <h2>Why the Terminal Matters for Your Ride</h2>
            <h3>For a Booked Car</h3>
            <p>Send us the terminal with your flight number. The driver goes to the right arrivals area and calls you after you land, so you do not wait at the wrong building.</p>
            <h3>For the Train</h3>
            <p>The airport station is at Terminal 1. If you land at Terminal 4 or the Hajj and Umrah Terminal, you first need to get to Terminal 1 before you can board. For the full comparison, see ${a(BLOG_PATHS.trainBusTaxi, 'Jeddah Airport to Makkah: train, bus or taxi')}.</p>

            <h2>Flying Home</h2>
            <p>Your departure terminal can differ from your arrival terminal. Check it before you leave your hotel, and plan to reach the airport about 4 hours before an international flight. See ${a(BLOG_PATHS.leaveMakkahJeddah, 'when to leave Makkah for Jeddah Airport')}.</p>

            <p>To book the ride from any terminal to Makkah, send your flight and terminal on WhatsApp at ${BUSINESS_PHONE.display}, or see ${a('/services/jeddah-airport-transfer', 'Jeddah Airport to Makkah')}.</p>
        `,
        category: 'Guide',
        date: new Date('2025-11-10'),
        readTime: '4 min read',
        image: '/images/blog/jeddah-airport-terminal.png',
        alt: 'Jeddah Airport terminal entrance',
        author: 'Sarah Khan',
        tags: ['Jeddah Airport', 'Terminal 1', 'Terminal 4', 'Hajj and Umrah Terminal'],
        isPublished: true,
        metaTitle: 'Jeddah Airport Terminals for Umrah Pilgrims',
        metaDescription: 'Know your terminal before you land: which airlines use Terminal 1 and Terminal 4, what the Hajj and Umrah Terminal is, and why it matters for your ride.',
        createdAt: new Date('2025-11-10'),
        updatedAt: UPDATED,
    },
    {
        _id: 'static-6',
        slug: 'tips-for-umrah-with-elderly-parents',
        title: 'Pacing Umrah With Elderly Parents',
        excerpt: 'How to space out Umrah, prayers and travel days for older parents, with the quieter times of day and rest days that make the trip easier.',
        content: `
            <p>With older parents, the hardest part of Umrah is often not one ritual but too much in one day. This post is about pacing: when to rest, when to go to the Haram, and how to spread the travel days. For the airport ride, wheelchairs and carts, see ${a(BLOG_PATHS.elderlyWheelchair, 'Jeddah Airport to Makkah with elderly parents or a wheelchair')}.</p>

            <h2>Rest Before Umrah</h2>
            <p>After a long flight, many families let their parents sleep at the hotel before going to the Haram. If you land in Ihram, there is no need to rush: rest first, eat, then go when your parents are ready.</p>

            <h2>Pick the Quieter Hours</h2>
            <p>In our experience, the period from morning to mid afternoon is usually the quietest part of the day for car pickups and drops. At the Haram, the upper floors and the roof are longer routes but much less crowded for wheelchairs and carts. Avoid the half hour just before and after each prayer for any ride.</p>

            <h2>A Sample Pace for the First Days</h2>
            <table>
                <thead><tr><th>Day</th><th>Plan</th></tr></thead>
                <tbody>
                    <tr><td>Day 1</td><td>Land, ride to the hotel, rest. Umrah when rested, by wheelchair or cart if needed.</td></tr>
                    <tr><td>Day 2</td><td>A full rest day; pray at the Haram only if your parents feel well.</td></tr>
                    <tr><td>Day 3 onward</td><td>One main outing a day, such as a prayer at the Haram or a short ziyarat by car.</td></tr>
                </tbody>
            </table>

            <h2>Spread Out the Travel Days</h2>
            <ul>
                <li>Do not plan the Makkah to Madinah ride, about 4.5 to 5 hours, on the morning after a late night Umrah.</li>
                <li>Ask the driver for a rest stop on long rides; prayer and rest stops are part of our normal trip.</li>
                <li>Keep the last day for the airport only, and leave Makkah about 5.5 to 6 hours before a Jeddah flight.</li>
            </ul>

            <h2>Small Things That Help</h2>
            <ul>
                <li>Keep water with you and drink often, especially in the warmer months.</li>
                <li>Carry a list of your parents' medicines and doctor's contact, in English and Arabic if you can.</li>
                <li>Tell us about a wheelchair or walker when you book, so the right car comes.</li>
            </ul>

            <p>For how many days to plan in each city, see ${a(BLOG_PATHS.daysItinerary, 'how many days in Makkah and Madinah')}. To book rides at your parents' pace, message us on WhatsApp at ${BUSINESS_PHONE.display}.</p>
        `,
        category: 'Travel Tips',
        date: new Date('2025-12-05'),
        readTime: '4 min read',
        image: '/images/blog/elderly-umrah-care-final.png',
        alt: 'Senior pilgrim receiving assistance during Umrah',
        author: 'Hassan Al-Amri',
        tags: ['Elderly', 'Parents', 'Umrah Tips', 'Planning'],
        isPublished: true,
        metaTitle: 'Pacing Umrah With Elderly Parents',
        metaDescription: 'How to space out Umrah, prayers and travel days for older parents, with the quieter times of day and rest days that make the trip easier.',
        createdAt: new Date('2025-12-05'),
        updatedAt: UPDATED,
    },
    {
        _id: 'static-care-3',
        slug: 'accessible-umrah-elderly-transport',
        title: 'Elderly Parents in Madinah: A Gentle Plan',
        excerpt: 'Making Madinah easier for older parents: choosing a hotel close to the mosque, timing prayers and rides, and a gentle Ziyarat by car.',
        content: `
            <p>Madinah is calmer than Makkah, but the walks around Masjid an Nabawi are long, and the courtyards get busy at every prayer. This post covers Madinah only. For arriving at Jeddah Airport and the ride to Makkah with elders, see ${a(BLOG_PATHS.elderlyWheelchair, 'Jeddah Airport to Makkah with elderly parents or a wheelchair')}.</p>

            <h2>Choose a Hotel Close to the Mosque</h2>
            <p>For older parents, a hotel in the Markaziyah, the central area around the mosque, saves the most walking. Ask the hotel which mosque gate is nearest and how far it is on foot. For the hotel areas and gates, see ${a(BLOG_PATHS.whereToStayMadinah, 'where to stay in Madinah')}.</p>

            <h2>Time Prayers and Rides Around the Crowds</h2>
            <ul>
                <li>Leave the hotel early for each prayer, so your parents can walk slowly and find a place.</li>
                <li>Wait inside or in the courtyard for the crowd to thin before walking back.</li>
                <li>Plan car rides between prayers, when the roads around the mosque are easier.</li>
            </ul>

            <h2>The Rawdah</h2>
            <p>A visit to the Rawdah needs a reservation in the Nusuk app. Book the slot for a time that fits your parents' rest, and allow time for the queue.</p>

            <h2>A Gentle Madinah Ziyarat by Car</h2>
            <p>The Madinah Ziyarat covers places such as Masjid Quba, Masjid al Qiblatain and Mount Uhud in about 3 hours. With elders, you can stay in the car at some stops and take your time at others. It is SAR ${camry('mad-ziyarat')} for a Camry, or SAR ${rateFare('mad-ziyarat', 'staria')} for a Staria if you need room for a folded wheelchair. See ${a('/routes/madinah-ziyarat-taxi', 'Madinah Ziyarat taxi')}.</p>

            <h2>Arriving and Leaving</h2>
            <p>Madinah Airport is about 20 to 30 minutes from the mosque. For the arrival, see ${a(BLOG_PATHS.landingMadinah, 'landing at Madinah Airport')}; for the way home, see ${a(BLOG_PATHS.leavingMadinah, 'Madinah hotel to airport')}.</p>

            <p>Tell us about any wheelchair or walker when you book on WhatsApp at ${BUSINESS_PHONE.display}, and we send a car with room for it.</p>
        `,
        category: 'Accessibility',
        date: new Date('2025-12-25'),
        readTime: '4 min read',
        image: '/images/blog/elderly-accessible-transport.png',
        alt: 'Helping an elderly pilgrim',
        author: 'Dr. Bilal',
        tags: ['Elderly', 'Parents', 'Madinah', 'Ziyarat'],
        isPublished: true,
        metaTitle: 'Elderly Parents in Madinah: A Gentle Plan',
        metaDescription: 'Making Madinah easier for older parents: choosing a hotel close to the mosque, timing prayers and rides, and a gentle Ziyarat by car.',
        createdAt: new Date('2025-12-25'),
        updatedAt: UPDATED,
    },
    {
        _id: 'static-route-guide-1',
        slug: 'makkah-to-madinah-road-trip-guide-2025',
        title: 'Makkah to Madinah by Car With Children',
        excerpt: 'Doing the 4.5 to 5 hour drive with children? Seats, stops, snacks, the best time to leave and what to keep within reach.',
        content: `
            <p>The drive from Makkah to Madinah is about 435 to 450 km and takes about 4.5 to 5 hours with stops. With children, the trip goes better with a little planning. This post is only about the family side of the drive. To compare the car with the Haramain train and the bus, see ${a(BLOG_PATHS.makkahMadinahTrain, 'Makkah to Madinah: train, taxi or bus')}.</p>

            <h2>Pick a Car With Room</h2>
            <table>
                <thead><tr><th>Family</th><th>Car</th><th>Fare, Makkah to Madinah</th></tr></thead>
                <tbody>
                    <tr><td>Up to 4 people, normal bags</td><td>Toyota Camry</td><td>SAR ${camry('mak-mad')}</td></tr>
                    <tr><td>Up to 7 people, or a pram and more bags</td><td>Hyundai Staria or H1 Starex</td><td>SAR ${rateFare('mak-mad', 'staria')}</td></tr>
                    <tr><td>Up to 11 people</td><td>Toyota Hiace</td><td>SAR ${rateFare('mak-mad', 'hiace')}</td></tr>
                </tbody>
            </table>
            <p>Tell us the ages of your children when you book. If you need a child seat, ask when you book.</p>

            <h2>When to Leave</h2>
            <ul>
                <li>Leave after a good night's sleep, not the morning after a late night Umrah.</li>
                <li>A morning start means you reach Madinah in daylight and can check in calmly.</li>
                <li>Plan the ride between prayers, so you are not leaving in the prayer crowd.</li>
            </ul>

            <h2>Stops on the Way</h2>
            <p>The highway has rest areas with mosques, washrooms, fuel and food. Tell your driver when the children need a break; prayer and rest stops are part of our normal trip.</p>

            <h2>What to Keep Within Reach</h2>
            <ul>
                <li>Water and simple snacks</li>
                <li>A change of clothes for small children</li>
                <li>Wet wipes, tissues and a small bag for rubbish</li>
                <li>Phone chargers and something quiet to keep children busy</li>
                <li>Any medicines your family needs</li>
            </ul>

            <h2>Going the Other Way, Madinah to Makkah</h2>
            <p>If you are going to Makkah for Umrah, adults enter Ihram at Abyar Ali, about 14 km from Masjid an Nabawi. A stop there can be arranged; mention it when you book. See ${a(BLOG_PATHS.abyarAliMiqat, 'Ihram at Abyar Ali')}.</p>

            <p>To book the drive, see ${a('/services/makkah-madinah-taxi', 'Makkah to Madinah taxi')} or send your dates and family size on WhatsApp at ${BUSINESS_PHONE.display}.</p>
        `,
        category: 'Guide',
        date: new Date('2025-12-22'),
        readTime: '4 min read',
        image: '/images/blog/makkah-madinah-highway.png',
        alt: 'Highway road leading to Madinah',
        author: 'Senior Guide',
        tags: ['Makkah to Madinah', 'Family Travel', 'Children', 'Road Trip'],
        isPublished: true,
        metaTitle: 'Makkah to Madinah by Car With Children',
        metaDescription: 'Doing the 4.5 to 5 hour drive with children? Seats, stops, snacks, the best time to leave and what to keep within reach.',
        createdAt: new Date('2025-12-22'),
        updatedAt: UPDATED,
    },
    {
        _id: 'static-new-itinerary-15',
        slug: 'best-3-city-umrah-itinerary-jeddah-makkah-madinah',
        title: 'Ending Umrah With a Night in Jeddah',
        excerpt: 'Ending your Umrah with a night or two in Jeddah before the flight home: when it makes sense, and how to plan the rides around it.',
        content: `
            <p>Some pilgrims end the trip with a night or two in Jeddah instead of riding straight from Makkah or Madinah to the airport. This post covers only that choice. For how many days to spend in Makkah and Madinah, see ${a(BLOG_PATHS.daysItinerary, 'how many days in Makkah and Madinah')}; for which city to visit first, see ${a(BLOG_PATHS.madinahOrMakkahFirst, 'Madinah first or Makkah first')}.</p>

            <h2>When a Jeddah Night Helps</h2>
            <ul>
                <li>Your flight leaves very early in the morning, and you would rather not ride through the night.</li>
                <li>You are coming from Madinah, about 4 to 5 hours by road, and want to rest before the flight.</li>
                <li>You want time to see the old town or the sea before flying home.</li>
            </ul>

            <h2>When to Skip It</h2>
            <ul>
                <li>Your flight leaves in the afternoon or evening; from Makkah, the airport is only about 1 to 1.5 hours away.</li>
                <li>You want every last prayer at the Haram before you leave.</li>
            </ul>

            <h2>Planning the Rides</h2>
            <table>
                <thead><tr><th>Ride</th><th>Time by car</th><th>Good to know</th></tr></thead>
                <tbody>
                    <tr><td>Makkah hotel to a Jeddah hotel</td><td>About 1 to 1.5 hours</td><td>Ask us for the fare to your Jeddah hotel</td></tr>
                    <tr><td>Madinah hotel to a Jeddah hotel</td><td>About 4 to 5 hours</td><td>Ask us for the fare to your Jeddah hotel</td></tr>
                    <tr><td>Jeddah hotel to Jeddah Airport</td><td>About 30 minutes</td><td>Reach the airport about 4 hours before an international flight</td></tr>
                </tbody>
            </table>

            <h2>Only a Few Hours to Spare?</h2>
            <p>If you have a few hours, not a night, you can still see Al Balad or the Corniche on the way to the airport. See ${a(BLOG_PATHS.jeddahStopover, 'a few hours in Jeddah before your flight')}.</p>

            <h2>Before You Fly</h2>
            <p>Check your terminal and the Zamzam rules for your airline. See ${a(BLOG_PATHS.jeddahZamzamLuggage, 'Jeddah Airport Zamzam and luggage rules')}.</p>

            <p>Send your hotels and flight time on WhatsApp at ${BUSINESS_PHONE.display}, and we plan each ride with a fixed fare.</p>
        `,
        category: 'Guide',
        date: new Date('2026-01-18'),
        readTime: '4 min read',
        image: '/images/blog/3-city-map.png',
        alt: 'Map showing the route between Jeddah, Makkah and Madinah',
        author: 'Travel Planner',
        tags: ['Jeddah', 'Itinerary', 'Flight Home', 'Planning'],
        isPublished: true,
        metaTitle: 'Ending Umrah With a Night in Jeddah',
        metaDescription: 'Ending your Umrah with a night or two in Jeddah before the flight home: when it makes sense, and how to plan the rides around it.',
        createdAt: new Date('2026-01-18'),
        updatedAt: UPDATED,
    },
];
