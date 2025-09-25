import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { HotelResult } from '@/services/hotelApi';
import { getHotelRoom } from '@/services/hotelApi';
import Loader from '@/components/ui/Loader';

interface RoomSelectionProps {
  hotel: HotelResult;
  onRoomSelect: (bookingCode: string, roomDetails: any) => void;
  bookingCode?: string;
}

const RoomSelection: React.FC<RoomSelectionProps> = ({ hotel, onRoomSelect, bookingCode }) => {
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [rooms, setRooms] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const fetchRooms = async () => {
    if (!bookingCode) return;
    
    setLoading(true);
    setError(null);
    try {
      const response = await getHotelRoom(bookingCode);
      if (response && response.HotelResult && response.HotelResult.Rooms) {
        setRooms(response.HotelResult.Rooms);
      } else {
        setError('No room details found');
      }
    } catch (err) {
      console.error('Error fetching rooms:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch rooms');
    } finally {
      setLoading(false);
    }
  };

  const handleRoomSelect = (bookingCode: string, roomDetails: any) => {
    setSelectedRoom(bookingCode);
    onRoomSelect(bookingCode, roomDetails);
    setIsDialogOpen(false); // Close dialog after selection
  };

  const handleViewRooms = () => {
    if (rooms.length === 0) {
      fetchRooms();
    }
    setIsDialogOpen(true);
  };

  return (
    <div className="flex justify-center">
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger asChild>
          <Button 
            onClick={handleViewRooms}
            size="lg" 
            className="w-full max-w-md"
            disabled={!bookingCode}
          >
            {loading ? (
              <>
                <Loader />
                <span className="ml-2">Loading Rooms...</span>
              </>
            ) : (
              <>
                🏨 View Available Rooms
              </>
            )}
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Available Rooms - {hotel.HotelName}</DialogTitle>
          </DialogHeader>
          
          {loading && (
            <div className="flex items-center justify-center p-8">
              <Loader />
              <span className="ml-2">Loading room options...</span>
            </div>
          )}

          {error && (
            <div className="text-center p-6">
              <p className="text-red-500 mb-4">{error}</p>
              <Button onClick={fetchRooms} variant="outline">
                Try Again
              </Button>
            </div>
          )}

          {!loading && !error && rooms.length === 0 && (
            <div className="text-center p-6">
              <p className="text-muted-foreground">No room details found</p>
            </div>
          )}

          {!loading && !error && rooms.length > 0 && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground mb-4">
                Found {rooms.length} room options with different meal plans and pricing
              </p>
              <div className="grid gap-4">
                {rooms.map((room, index) => (
                  <Card 
                    key={index} 
                    className={`cursor-pointer transition-all ${
                      selectedRoom === room.BookingCode 
                        ? 'ring-2 ring-blue-500 bg-blue-50' 
                        : 'hover:shadow-md'
                    }`}
                    onClick={() => handleRoomSelect(room.BookingCode || `room-${index}`, room)}
                  >
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">
                            {room.Name || `Room ${index + 1}`}
                          </h3>
                          <p className="text-sm text-gray-600 mb-2">
                            {room.MealType || 'Meal type not specified'}
                          </p>
                          <div className="flex flex-wrap gap-2 mb-2">
                            {room.IsRefundable === "true" && (
                              <Badge variant="secondary">Refundable</Badge>
                            )}
                            {room.WithTransfers === "true" && (
                              <Badge variant="outline">With Transfers</Badge>
                            )}
                          </div>
                          {room.Inclusion && (
                            <p className="text-xs text-gray-500">
                              {room.Inclusion}
                            </p>
                          )}
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-green-600">
                            USD {room.TotalFare || 'N/A'}
                          </div>
                          <div className="text-sm text-gray-500">per night</div>
                          {room.TotalTax !== "0" && (
                            <div className="text-xs text-gray-500">
                              Tax: USD {room.TotalTax}
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default RoomSelection;
