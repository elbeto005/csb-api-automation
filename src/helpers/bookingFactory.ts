export function createValidBooking() {
  return {
    firstname: 'Alberto',
    lastname: 'Perez',
    totalprice: 150,
    depositpaid: true,
    bookingdates: {
      checkin: '2026-08-01',
      checkout: '2026-08-05',
    },
    additionalneeds: 'Breakfast',
  };
}

export function createBookingWithoutFirstname() {
  return {
    lastname: 'Perez',
    totalprice: 150,
    depositpaid: true,
    bookingdates: {
      checkin: '2026-08-01',
      checkout: '2026-08-05',
    },
  };
}