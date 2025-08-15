import React from 'react';
import { Customer, Booking } from '../types';

interface CustomerProfileProps {
  customer: Customer;
}

const mockBookings: Booking[] = [
    { id: 'b1', workerId: 'w1', workerName: 'Jane Smith', service: 'Leaky Faucet Repair', date: '2023-10-15', status: 'Completed' },
    { id: 'b2', workerId: 'w2', workerName: 'Mike Johnson', service: 'New Light Fixture Installation', date: '2023-11-02', status: 'Completed' },
    { id: 'b3', workerId: 'w3', workerName: 'Sarah Chen', service: 'General Carpentry', date: '2023-11-20', status: 'Upcoming' },
];

const CustomerProfile: React.FC<CustomerProfileProps> = ({ customer }) => {
  const customerWithMockData = { ...customer, bookingHistory: mockBookings };

  return (
    <div className="bg-surface p-6 rounded-lg shadow-md border border-gray-200 space-y-8">
      <div>
        <h3 className="text-lg font-semibold border-b pb-2 mb-3">Saved Addresses</h3>
        {customer.savedAddresses.length > 0 ? (
          <ul className="list-disc list-inside space-y-1">
            {customer.savedAddresses.map((address, index) => <li key={index}>{address}</li>)}
          </ul>
        ) : (
          <p className="text-subtle">No saved addresses yet.</p>
        )}
      </div>
      <div>
        <h3 className="text-lg font-semibold border-b pb-2 mb-3">Booking History</h3>
        {customerWithMockData.bookingHistory.length > 0 ? (
          <div className="space-y-4">
            {customerWithMockData.bookingHistory.map(booking => (
              <div key={booking.id} className="p-4 border rounded-md flex justify-between items-center">
                <div>
                  <p className="font-semibold">{booking.service}</p>
                  <p className="text-sm text-subtle">with {booking.workerName} on {booking.date}</p>
                </div>
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                  booking.status === 'Completed' ? 'bg-green-100 text-green-800' :
                  booking.status === 'Upcoming' ? 'bg-orange-100 text-orange-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {booking.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-subtle">You have no past or upcoming bookings.</p>
        )}
      </div>
    </div>
  );
};

export default CustomerProfile;