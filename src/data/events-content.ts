// Seasonal event guides (/events). Slugs have no year so the same URL is updated every season.
// These pages carry no structured data by request.

export const EVENT_PATHS = {
    ramadan: '/events/ramadan-umrah-transport',
    lastTenNights: '/events/last-10-nights-ramadan-makkah',
    eid: '/events/eid-ul-fitr-makkah-madinah-transport',
} as const;

export const EVENT_POSTS = [
    {
        href: EVENT_PATHS.ramadan,
        title: 'Ramadan Umrah Transport 2027: Taxi Guide for Makkah and Madinah',
        summary: 'Expected Ramadan 1448 dates, the best travel hours, Haram road closures and sample transport plans for a family.',
    },
    {
        href: EVENT_PATHS.lastTenNights,
        title: 'Last 10 Nights of Ramadan in Makkah: Transport and Pickup Guide 2027',
        summary: 'Odd night dates, when to travel by car day by day, where your driver can meet you and how to leave for Eid.',
    },
    {
        href: EVENT_PATHS.eid,
        title: 'Eid ul Fitr 2027 in Makkah and Madinah: Transport and Airport Guide',
        summary: 'Expected Eid date, Eid prayer crowds, when to leave for the airport and how to move between the cities after Eid.',
    },
];

/** Expected Umm al Qura dates for Ramadan 1448. Update every season. */
export const RAMADAN_1448 = {
    firstTaraweeh: 'Evening of Sunday 7 February 2027',
    firstDay: 'Monday 8 February 2027',
    lastTenStart: 'Evening of Saturday 27 February 2027',
    night27: 'Friday 5 March 2027',
    lastDay: 'Monday 8 March 2027',
    eid: 'Tuesday 9 March 2027',
};
