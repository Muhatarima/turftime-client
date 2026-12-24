# TurfTime

A website to book a sports turf by the hour in Bangladesh.

- Live site: https://turftime-muhatarima.vercel.app
- Live server: https://turftime-muhatarima-api.vercel.app
- Server code: https://github.com/Muhatarima/tufttime-server

## The problem

Most turfs take bookings by phone. Players don't know which hours are free, and sometimes two teams get the same hour. TurfTime shows the free hours, takes payment online and never sells one hour twice.

## Roles

- **Player:** finds a turf, books an hour, pays and sees all their bookings
- **Owner:** adds and edits their own turfs, approves or declines paid bookings
- **Admin:** sees all users and payments, changes roles, blocks users

## Test logins

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@test.com | admin123 |
| Owner | owner@test.com | owner123 |
| Player | player@test.com | player123 |

Payment is in sandbox mode, so no real money is used. Test card: 4111 1111 1111 1111, expiry 12/26, CVV 111, OTP 111111.

## Features

- Email and Google login
- A dashboard for each role
- Search, city filter, sort and pages, all on the server
- Free and booked hours for each date
- Online payment with SSLCommerz

## Built with

Next.js, Tailwind CSS, Express, PostgreSQL

## Where the token is saved, and why

The JWT is in an httpOnly cookie. JavaScript can't read it, so a harmful script on the page can't steal it. With localStorage, any script could read it.

The browser calls `/api` on this site, and Next.js passes the request to the Express server. So the cookie belongs to our own site, and browsers don't block it.

## A design decision: no double booking

If the code first checks that an hour is free and then saves, two players at the same second can both get "free". So the database has a unique index on turf, date and hour. It accepts the first booking and refuses the second, and that player sees "Someone else just booked this hour".

## Run it on your computer

Start the server first. Then make a `.env.local` file:

    API_URL=http://localhost:5000
    NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id

And run:

    npm install
    npm run dev

## Photo and font

The turf photo is by [Abigail Keenan on Unsplash](https://unsplash.com/photos/group-of-people-playing-soccer-on-soccer-field-8-s5QuUBtyM) (free Unsplash License). The title font is Playfair Display from Google Fonts.
